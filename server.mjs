import { createServer } from 'node:http';
import { randomBytes, randomUUID, createHash, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

const root = fileURLToPath(new URL('.', import.meta.url));
const privateFile = resolve(root, '.private');
if (process.argv[2] === '--setup') {
  if (existsSync(privateFile)) {
    console.log('Đã có .private. Mở tệp này để xem mật khẩu admin.');
  } else {
    const previousFile = resolve(root, '.env');
    const configured = existsSync(previousFile)
      ? parseEnv(readFileSync(previousFile, 'utf8')).ADMIN_PASSWORD
      : undefined;
    const password = configured?.length >= 16 ? configured : randomBytes(24).toString('base64url');
    writeFileSync(privateFile, 'ADMIN_PASSWORD=' + JSON.stringify(password) + '\n', { flag: 'wx', mode: 0o600 });
    console.log('Đã lưu mật khẩu cho tài khoản admin trong .private.');
  }
  process.exit();
}

const renderUrl = process.env.RENDER_EXTERNAL_URL;
const host = process.env.HOST || (renderUrl ? '0.0.0.0' : '127.0.0.1');
const port = Number(process.env.PORT || 8080);
const origin = new URL(process.env.PUBLIC_ORIGIN || renderUrl || 'http://127.0.0.1:' + port).origin;
const username = 'admin';
const mountedPrivateFile = '/etc/secrets/.private';
const credentialFile = renderUrl && existsSync(mountedPrivateFile) ? mountedPrivateFile : privateFile;
const password = existsSync(credentialFile)
  ? parseEnv(readFileSync(credentialFile, 'utf8')).ADMIN_PASSWORD || ''
  : '';
if (password && password.length < 16) throw new Error('ADMIN_PASSWORD phải có ít nhất 16 ký tự.');
const secure = origin.startsWith('https:') ? '; Secure' : '';
const dataDir = resolve(process.env.DATA_DIR || resolve(root, '.data'));
const dataFile = resolve(dataDir, 'portfolio.json');
const initial = readFileSync(resolve(root, 'config/portfolio.json'), 'utf8');
const databaseUrl = process.env.SUPABASE_URL;
const databaseKey = process.env.SUPABASE_SECRET_KEY;
if (Boolean(databaseUrl) !== Boolean(databaseKey)) {
  throw new Error('Cần cấu hình cả SUPABASE_URL và SUPABASE_SECRET_KEY.');
}
const portfolioTable = databaseUrl ? new URL('/rest/v1/site_portfolio', databaseUrl) : null;
if (portfolioTable && portfolioTable.protocol !== 'https:') {
  throw new Error('SUPABASE_URL phải dùng HTTPS.');
}
const sessions = new Map();
const sessionDuration = 8 * 60 * 60 * 1000;
let failedLogins = 0;
let retryAt = 0;

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf',
};
const publicPath = /^(?:\/(?:index|admin)\.html|\/(?:assets|content|config|img)\/(?:[\w-]+\/)*[\w-]+\.[a-z]+)$/;
const digest = (value) => createHash('sha256').update(value).digest();
const passwordDigest = digest(password);

function reply(res, status, body) {
  res.writeHead(status, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

async function readJSON(req) {
  if (req.headers['content-type'] !== 'application/json') return null;
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > 24 * 1024) return null;
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

class PortfolioValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.field = field;
  }
}

function cleanText(value, limit, field, label) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text || text.length > limit) {
    throw new PortfolioValidationError(label + ' cần từ 1 đến ' + limit + ' ký tự.', field);
  }
  return text;
}

function cleanLink(value, optional, field, label) {
  const text = typeof value === 'string' ? value.trim() : null;
  if (optional && text === '') return '';
  if (text && text.length <= 500 && !/[\\\r\n\t]/.test(text)) {
    const address = /^[^\s/:?#]+\.[^\s/:?#]+(?::\d+)?(?:[/?#]|$)/.test(text) ? 'https://' + text : text;
    const url = /^https?:\/\//i.test(address) ? URL.parse(address) : null;
    if (url && !url.username && !url.password && url.href.length <= 500) return url.href;
  }
  throw new PortfolioValidationError(label + ' cần một địa chỉ web hợp lệ, ví dụ https://example.com.', field);
}

function cleanPortfolio(form) {
  if (!Array.isArray(form?.projects) || form.projects.length !== 4) {
    throw new PortfolioValidationError('Hồ sơ cần có đủ 4 dự án.');
  }
  return {
    name: cleanText(form.name, 80, 'name', 'Tên hiển thị'),
    bio: cleanText(form.bio, 1200, 'bio', 'Giới thiệu'),
    projects: form.projects.map((project, index) => {
      const prefix = index + '-';
      const label = 'Dự án ' + (index + 1) + ' — ';
      return {
        title: cleanText(project?.title, 100, prefix + 'title', label + 'Tên dự án'),
        category: cleanText(project?.category, 50, prefix + 'category', label + 'Nhóm'),
        description: cleanText(project?.description, 600, prefix + 'description', label + 'Mô tả'),
        repo: cleanLink(project?.repo, false, prefix + 'repo', label + 'URL mã nguồn'),
        demo: cleanLink(project?.demo, true, prefix + 'demo', label + 'URL bản chạy thử'),
      };
    }),
  };
}

function setSessionCookie(res, token, maxAge) {
  res.setHeader('Set-Cookie', 'portfolio_session=' + token + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + maxAge + secure);
}

async function databaseRequest(query, method, payload) {
  const url = new URL(portfolioTable);
  url.search = query;
  const headers = { apikey: databaseKey };
  if (databaseKey.startsWith('eyJ')) headers.Authorization = 'Bearer ' + databaseKey;
  if (payload) {
    headers['Content-Type'] = 'application/json';
    headers.Prefer = 'resolution=merge-duplicates,return=minimal';
  }
  const response = await fetch(url, {
    method,
    headers,
    body: payload ? JSON.stringify(payload) : undefined,
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error('Kho dữ liệu trả về HTTP ' + response.status);
  return response;
}

async function loadPortfolio() {
  if (portfolioTable) {
    const response = await databaseRequest('id=eq.1&select=content', 'GET');
    const [row] = await response.json();
    return row ? JSON.stringify(row.content) : initial;
  }
  return existsSync(dataFile) ? readFileSync(dataFile) : initial;
}

async function savePortfolio(portfolio) {
  if (portfolioTable) {
    await databaseRequest('on_conflict=id', 'POST', { id: 1, content: portfolio });
    return;
  }
  mkdirSync(dataDir, { recursive: true });
  const temporary = resolve(dataDir, randomUUID() + '.tmp');
  writeFileSync(temporary, JSON.stringify(portfolio, null, 2) + '\n', { flag: 'wx' });
  renameSync(temporary, dataFile);
}

async function handle(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
  const path = req.url.split('?')[0];
  const method = req.method;

  if (path.startsWith('/api/')) {
    if (method !== 'GET' && req.headers.origin !== origin) return reply(res, 403, { error: 'Nguồn yêu cầu không hợp lệ.' });
    const token = (req.headers.cookie || '').match(/(?:^|;\s*)portfolio_session=([0-9a-f]{64})(?:;|$)/)?.[1];
    const now = Date.now();
    const authenticated = (sessions.get(token) || 0) > now;

    if (path === '/api/session' && method === 'GET') return reply(res, 200, { authenticated });
    if (path === '/api/login' && method === 'POST') {
      if (!password) return reply(res, 503, { error: 'Máy chủ chưa cấu hình tài khoản admin.' });
      const credentials = await readJSON(req);
      if (Date.now() >= retryAt) {
        retryAt = Date.now() + 60_000;
        failedLogins = 0;
      }
      if (failedLogins >= 5) return reply(res, 429, { error: 'Quá nhiều lần thử. Vui lòng đợi một phút.' });
      if (typeof credentials?.password !== 'string' ||
          credentials.username !== username ||
          !timingSafeEqual(digest(credentials.password), passwordDigest)) {
        failedLogins++;
        return reply(res, 401, { error: 'Tên đăng nhập hoặc mật khẩu không đúng.' });
      }
      sessions.delete(token);
      for (const [id, expiry] of sessions) {
        if (expiry <= Date.now()) sessions.delete(id);
      }
      if (sessions.size >= 32) sessions.delete(sessions.keys().next().value);
      const newToken = randomBytes(32).toString('hex');
      sessions.set(newToken, Date.now() + sessionDuration);
      setSessionCookie(res, newToken, sessionDuration / 1000);
      return reply(res, 200, { authenticated: true });
    }
    if (path === '/api/logout' && method === 'POST') {
      sessions.delete(token);
      setSessionCookie(res, '', 0);
      return reply(res, 200, { authenticated: false });
    }
    if (path === '/api/portfolio' && method === 'PUT') {
      if (!authenticated) return reply(res, 401, { error: 'Vui lòng đăng nhập lại.' });
      if (renderUrl && !portfolioTable && !process.env.DATA_DIR) {
        return reply(res, 503, { error: 'Máy chủ chưa kết nối kho lưu trữ lâu dài.' });
      }
      const form = await readJSON(req);
      let portfolio;
      try {
        portfolio = cleanPortfolio(form);
      } catch (error) {
        if (!(error instanceof PortfolioValidationError)) throw error;
        return reply(res, 400, { error: error.message, field: error.field });
      }
      try {
        await savePortfolio(portfolio);
      } catch (error) {
        console.error(error);
        return reply(res, 503, { error: 'Chưa thể lưu vào kho dữ liệu. Nội dung đang nhập vẫn còn. Vui lòng thử lại.' });
      }
      return reply(res, 200, portfolio);
    }
    return reply(res, 404, { error: 'Không tìm thấy yêu cầu.' });
  }

  if (method !== 'GET' && method !== 'HEAD') return reply(res, 405, { error: 'Phương thức không hợp lệ.' });
  if (path === '/config/portfolio.json') {
    const body = await loadPortfolio();
    res.writeHead(200, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store' });
    return res.end(method === 'HEAD' ? undefined : body);
  }
  const file = path === '/' ? '/index.html' : path;
  if (!publicPath.test(file) || !types[extname(file)]) return reply(res, 404, { error: 'Không tìm thấy trang.' });
  const absolute = resolve(root, '.' + file);
  if (!existsSync(absolute)) return reply(res, 404, { error: 'Không tìm thấy tệp.' });
  const headers = { 'Content-Type': types[extname(file)], 'Cache-Control': 'no-cache' };
  const body = method === 'HEAD' ? undefined : readFileSync(absolute);
  res.writeHead(200, headers);
  res.end(body);
}

createServer((req, res) => {
  handle(req, res).catch((error) => {
    console.error(error);
    if (res.headersSent) return res.destroy();
    reply(res, 500, { error: 'Máy chủ gặp lỗi khi xử lý yêu cầu.' });
  });
}).listen(port, host, () => console.log('NDuong · ' + origin));
