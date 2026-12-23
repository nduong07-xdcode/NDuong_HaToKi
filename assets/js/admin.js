const login = document.querySelector('#login');
const editor = document.querySelector('#editor');
const logout = document.querySelector('#logout');
const statusLine = document.querySelector('#admin-status');
const projectFields = document.querySelector('#project-fields');
const fields = [
  ['title', 'Tên dự án', 100],
  ['category', 'Nhóm', 50],
  ['description', 'Mô tả', 600],
  ['repo', 'URL mã nguồn', 500],
  ['demo', 'URL bản chạy thử', 500],
];

async function request(path, method = 'GET', data) {
  const response = await fetch(path, {
    method,
    headers: data ? { 'Content-Type': 'application/json' } : undefined,
    body: data ? JSON.stringify(data) : undefined,
  });
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Hãy mở trang qua máy chủ Node.js để quản trị.');
  }
  const body = await response.json();
  if (!response.ok) {
    if (response.status === 401 && path === 'api/portfolio') showLogin();
    throw new Error(body.error || 'Yêu cầu thất bại.');
  }
  return body;
}

function showLogin() {
  editor.hidden = true;
  logout.hidden = true;
  login.hidden = false;
}

async function showEditor() {
  const portfolio = await request('config/portfolio.json');
  editor.elements.name.value = portfolio.name;
  editor.elements.bio.value = portfolio.bio;
  projectFields.replaceChildren(...portfolio.projects.map((project, index) => {
    const group = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = 'Dự án ' + (index + 1);
    group.append(legend);
    fields.forEach(([key, title, limit]) => {
      const label = document.createElement('label');
      const input = document.createElement(key === 'description' ? 'textarea' : 'input');
      if (key === 'repo' || key === 'demo') input.type = 'url';
      input.name = index + '-' + key;
      input.maxLength = limit;
      input.required = key !== 'demo';
      input.value = project[key];
      label.append(title, input);
      group.append(label);
    });
    return group;
  }));
  login.reset();
  login.hidden = true;
  editor.hidden = false;
  logout.hidden = false;
}

async function run(control, action) {
  if (control) control.disabled = true;
  statusLine.textContent = '';
  try {
    await action();
  } catch (error) {
    statusLine.textContent = error.message;
  } finally {
    if (control) control.disabled = false;
  }
}

login.addEventListener('submit', (event) => {
  event.preventDefault();
  run(event.submitter, async () => {
    await request('api/login', 'POST', Object.fromEntries(new FormData(login)));
    await showEditor();
  });
});
editor.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(editor);
  run(event.submitter, async () => {
    await request('api/portfolio', 'PUT', {
      name: form.get('name'),
      bio: form.get('bio'),
      projects: Array.from(projectFields.children, (_, index) =>
        Object.fromEntries(fields.map(([key]) => [key, form.get(index + '-' + key)]))
      ),
    });
    statusLine.textContent = 'Đã lưu. Tải lại trang chủ để xem thay đổi.';
  });
});
logout.addEventListener('click', () => run(logout, async () => {
  await request('api/logout', 'POST');
  showLogin();
}));

run(null, async () => {
  if (window.location.protocol === 'file:') throw new Error('Hãy mở trang qua máy chủ Node.js để quản trị.');
  const { authenticated } = await request('api/session');
  if (authenticated) await showEditor();
  else showLogin();
});
