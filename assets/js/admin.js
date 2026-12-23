const login = document.querySelector('#login');
const editor = document.querySelector('#editor');
const logout = document.querySelector('#logout');
const statusLine = document.querySelector('#admin-status');
const saveStatus = document.querySelector('#save-status');
const projectFields = document.querySelector('#project-fields');
let resumeEditor = false;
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
    throw Object.assign(new Error(body.error || 'Yêu cầu thất bại.'), {
      status: response.status,
      field: body.field,
    });
  }
  return body;
}

function showLogin() {
  editor.hidden = true;
  logout.hidden = true;
  login.hidden = false;
}

function showEditorForm() {
  login.reset();
  login.hidden = true;
  editor.hidden = false;
  logout.hidden = false;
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
      if (key === 'repo' || key === 'demo') {
        input.inputMode = 'url';
        input.placeholder = key === 'repo' ? 'github.com/ten-tai-khoan/du-an' : 'du-an.onrender.com';
        input.setAttribute('aria-describedby', 'project-url-hint');
      }
      input.name = index + '-' + key;
      input.maxLength = limit;
      input.required = key !== 'demo';
      input.value = project[key];
      label.append(title, input);
      group.append(label);
    });
    return group;
  }));
  showEditorForm();
}

async function run(control, action, message = statusLine) {
  if (control) control.disabled = true;
  message.textContent = '';
  try {
    await action();
  } catch (error) {
    if (message === saveStatus && error.status === 401) {
      resumeEditor = true;
      showLogin();
      statusLine.textContent = 'Phiên đã hết hạn. Đăng nhập lại để lưu phần đang chỉnh sửa.';
      login.elements.username.focus();
    } else {
      message.textContent = error.message;
      const input = message === saveStatus && editor.elements.namedItem(error.field || '');
      if (input) {
        input.setCustomValidity(error.message);
        input.reportValidity();
      }
    }
  } finally {
    if (control) control.disabled = false;
  }
}

login.addEventListener('submit', (event) => {
  event.preventDefault();
  run(event.submitter, async () => {
    await request('api/login', 'POST', Object.fromEntries(new FormData(login)));
    if (resumeEditor) {
      resumeEditor = false;
      showEditorForm();
      saveStatus.textContent = 'Đã đăng nhập lại. Nhấn Lưu thay đổi để lưu nội dung đang sửa.';
    } else {
      await showEditor();
    }
  });
});
editor.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  saveStatus.textContent = '';
});
editor.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(editor);
  run(event.submitter, async () => {
    const saved = await request('api/portfolio', 'PUT', {
      name: form.get('name'),
      bio: form.get('bio'),
      projects: Array.from(projectFields.children, (_, index) =>
        Object.fromEntries(fields.map(([key]) => [key, form.get(index + '-' + key)]))
      ),
    });
    saved.projects.forEach((project, index) => {
      for (const key of ['repo', 'demo']) {
        const field = index + '-' + key;
        const input = editor.elements.namedItem(field);
        if (input.value === form.get(field)) input.value = project[key];
      }
    });
    saveStatus.textContent = 'Đã lưu thay đổi. Tải lại trang chủ để xem URL mới.';
  }, saveStatus);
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
