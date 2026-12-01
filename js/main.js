/**
 * main.js - khung ứng dụng (app shell), theme, toast, trạng thái, form.
 * Mỗi trang chỉ cần <body data-role="..." data-page="..."> và 2 vùng data-shell.
 */

const SESSION_KEY = 'econplay.session';
const THEME_KEY = 'econplay.theme';

/* ------------------------------------------------------------------ icons */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h9v18H6a2 2 0 0 1-2-2z"/><path d="M15 3v18"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16V9"/><path d="M13 16V6"/><path d="M18 16v-4"/>',
  sliders: '<path d="M4 7h9"/><path d="M17 7h3"/><path d="M4 17h3"/><path d="M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  checklist: '<path d="M9 4h6v3H9z"/><path d="M7 5H5v16h14V5h-2"/><path d="M9 12l2 2 4-4"/>',
  award: '<path d="M8 3h8v6a4 4 0 0 1-8 0z"/><path d="M12 13v4"/><path d="M8 21h8"/><path d="M9 21l1-4"/><path d="M15 21l-1-4"/>',
  users: '<path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3"/><path d="M22 20v-2a4 4 0 0 0-3-3.87"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/><path d="M4.9 4.9 7 7"/><path d="M17 17l2.1 2.1"/><path d="M19.1 4.9 17 7"/><path d="M7 17l-2.1 2.1"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 4.9 6.3 6.3"/><path d="M17.7 17.7l1.4 1.4"/><path d="M19.1 4.9 17.7 6.3"/><path d="M6.3 17.7 4.9 19.1"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
};

const icon = (name) =>
  `<svg class="nav-link__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

const iconButton = (name, label, extra = '') =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}${extra}</svg><span class="visually-hidden">${label}</span>`;

/* -------------------------------------------------------------- cấu hình nav */
const ACCOUNT_GROUP = {
  group: 'Tài khoản',
  items: [
    { href: 'notifications.html', label: 'Thông báo', icon: 'bell' },
    { href: 'profile.html', label: 'Hồ sơ', icon: 'user' },
    { href: 'settings.html', label: 'Cài đặt', icon: 'settings' },
  ],
};

export const NAV = {
  visitor: {
    title: 'Khách',
    home: 'index.html',
    groups: [
      {
        group: 'Khám phá',
        items: [
          { href: 'index.html', label: 'Trang chủ', icon: 'home' },
          { href: 'visitor-preview.html', label: 'Bài học mẫu', icon: 'eye' },
        ],
      },
      {
        group: 'Tài khoản',
        items: [
          { href: 'login.html', label: 'Đăng nhập', icon: 'user' },
          { href: 'register.html', label: 'Đăng ký', icon: 'user' },
        ],
      },
    ],
  },
  student: {
    title: 'Sinh viên',
    home: 'student-dashboard.html',
    groups: [
      {
        group: 'Học tập',
        items: [
          { href: 'student-dashboard.html', label: 'Dashboard', icon: 'home' },
          { href: 'student-graph.html', label: 'Đồ thị cung - cầu', icon: 'chart' },
          { href: 'student-market-sim.html', label: 'Mô phỏng thị trường', icon: 'sliders' },
        ],
      },
      {
        group: 'Luyện tập',
        items: [
          { href: 'student-exercise.html', label: 'Làm bài tập', icon: 'checklist' },
          { href: 'student-submission.html', label: 'Kết quả & phản hồi', icon: 'award' },
        ],
      },
      ACCOUNT_GROUP,
    ],
  },
  teacher: {
    title: 'Giảng viên',
    home: 'teacher-dashboard.html',
    groups: [
      {
        group: 'Lớp học',
        items: [
          { href: 'teacher-dashboard.html', label: 'Tổng quan lớp', icon: 'home' },
          { href: 'teacher-grading.html', label: 'Chấm bài', icon: 'award' },
        ],
      },
      {
        group: 'Học liệu',
        items: [
          { href: 'teacher-concept-manage.html', label: 'Quản lý khái niệm', icon: 'book' },
          { href: 'teacher-sim-build.html', label: 'Dựng đồ thị / mô phỏng', icon: 'chart' },
          { href: 'teacher-exercise-build.html', label: 'Tạo bài tập / đề', icon: 'checklist' },
        ],
      },
      ACCOUNT_GROUP,
    ],
  },
  admin: {
    title: 'Quản trị viên',
    home: 'admin-dashboard.html',
    groups: [
      {
        group: 'Hệ thống',
        items: [
          { href: 'admin-dashboard.html', label: 'Dashboard Admin', icon: 'shield' },
          { href: 'admin-user-management.html', label: 'Quản lý tài khoản', icon: 'users' },
          { href: 'admin-config.html', label: 'Cấu hình', icon: 'settings' },
        ],
      },
      ACCOUNT_GROUP,
    ],
  },
};

/* ---------------------------------------------------------------- session */
export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
  } catch {
    return null;
  }
}

export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function getRole() {
  return document.body.dataset.role || getSession()?.role || 'visitor';
}

const ROLE_META = {
  visitor: { name: 'Khách truy cập', meta: 'Chế độ công khai' },
  student: { name: 'Trần Văn Khoa', meta: 'Sinh viên · KT01' },
  teacher: { name: 'Lê Minh Anh', meta: 'Giảng viên · KT01' },
  admin: { name: 'Phạm Quản Trị', meta: 'Quản trị viên' },
};

function currentFile() {
  const file = location.pathname.split('/').pop();
  return file || 'index.html';
}

/** data-page có thể là 'student-graph' hoặc 'student-graph.html'; chuẩn hoá về bỏ đuôi. */
function pageId(value) {
  return String(value || '').replace(/\.html?$/i, '');
}

/* ------------------------------------------------------------------ theme */
export function getTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.querySelector('[data-theme-toggle]');
  if (button) {
    const isDark = theme === 'dark';
    button.innerHTML = iconButton(isDark ? 'sun' : 'moon', isDark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối');
    button.setAttribute('aria-pressed', String(isDark));
  }
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

/* ------------------------------------------------------------- app shell */
export function mountShell() {
  const role = getRole();
  const config = NAV[role] || NAV.visitor;
  const page = pageId(document.body.dataset.page || currentFile());
  const session = getSession();
  const user = { ...ROLE_META[role], ...(session || {}) };

  const allItems = config.groups.flatMap((group) => group.items);
  const isActive = (item) => pageId(item.href) === page;
  const activeItem = allItems.find(isActive) || allItems.find((item) => pageId(item.href) === pageId(config.home));
  const pageTitle = activeItem?.label || document.title;

  const sidebar = document.querySelector('[data-shell="sidebar"]');
  if (sidebar) {
    sidebar.innerHTML = `
      <a class="brand" href="${config.home}">
        <span class="brand__mark" aria-hidden="true">EP</span>
        <span class="brand__text">
          <span class="brand__name">EconPlay</span>
          <span class="brand__role">${config.title}</span>
        </span>
      </a>
      <nav class="stack--sm" aria-label="Điều hướng chính">
        ${config.groups
          .map(
            (group) => `
          <div class="nav-group">
            <p class="nav-group__title">${group.group}</p>
            ${group.items
              .map(
                (item) => `
              <a class="nav-link" href="${item.href}"${isActive(item) ? ' aria-current="page"' : ''}>
                ${icon(item.icon)}<span>${item.label}</span>
              </a>`,
              )
              .join('')}
          </div>`,
          )
          .join('')}
      </nav>
      <div class="sidebar__footer">
        <label class="field">
          <span class="field__label text-sm muted">Chế độ demo: xem vai trò</span>
          <select data-role-switch>
            ${Object.entries(NAV)
              .map(([key, value]) => `<option value="${key}"${key === role ? ' selected' : ''}>${value.title}</option>`)
              .join('')}
          </select>
        </label>
        <p class="text-sm muted">Dữ liệu lấy từ mock API JSON Server.</p>
      </div>`;
  }

  const topbar = document.querySelector('[data-shell="topbar"]');
  if (topbar) {
    topbar.innerHTML = `
      <button class="icon-btn nav-toggle" type="button" data-nav-toggle aria-label="Mở menu điều hướng" aria-expanded="false">
        ${iconButton('menu', 'Mở menu')}
      </button>
      <p class="topbar__title">${pageTitle}</p>
      <div class="topbar__spacer"></div>
      <a class="icon-btn" href="notifications.html" aria-label="Thông báo">
        ${iconButton('bell', 'Thông báo')}
      </a>
      <button class="icon-btn" type="button" data-theme-toggle aria-label="Đổi giao diện sáng tối"></button>
      <a class="user-chip" href="profile.html">
        <span class="user-chip__avatar" aria-hidden="true">${(user.name || '?').trim().charAt(0)}</span>
        <span class="user-chip__name">${escapeHtml(user.name || '')}</span>
        <span class="user-chip__meta">${escapeHtml(user.meta || '')}</span>
      </a>`;
  }

  applyTheme(getTheme());
  bindShellEvents(role);
  document.title = `${pageTitle} · EconPlay`;
  notifyApiStatus();
}

function bindShellEvents(role) {
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', toggleTheme);
  });

  const toggle = document.querySelector('[data-nav-toggle]');
  const closeNav = () => {
    document.body.dataset.navOpen = 'false';
    toggle?.setAttribute('aria-expanded', 'false');
  };

  toggle?.addEventListener('click', () => {
    const isOpen = document.body.dataset.navOpen === 'true';
    document.body.dataset.navOpen = String(!isOpen);
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav();
  });

  document.addEventListener('click', (event) => {
    if (document.body.dataset.navOpen !== 'true') return;
    const sidebar = document.querySelector('[data-shell="sidebar"]');
    const topbar = document.querySelector('[data-shell="topbar"]');
    if (sidebar?.contains(event.target) || topbar?.contains(event.target)) return;
    closeNav();
  });

  document.querySelectorAll('[data-role-switch]').forEach((select) => {
    select.addEventListener('change', (event) => {
      const nextRole = event.target.value;
      setSession({ role: nextRole });
      location.href = (NAV[nextRole] || NAV.visitor).home;
    });
  });

  if (role === 'visitor') closeNav();
}

/** Hiện banner khi chưa chạy mock API. Không chặn phần còn lại của trang. */
async function notifyApiStatus() {
  const holder = document.querySelector('.main');
  if (!holder || sessionStorage.getItem('econplay.apiWarning') === 'hidden') return;
  try {
    const { ping } = await import('./api.js');
    if (await ping()) return;
  } catch {
    return;
  }
  const banner = document.createElement('div');
  banner.className = 'banner';
  banner.setAttribute('role', 'status');
  banner.innerHTML = `
    <strong>Chưa kết nối được mock API.</strong>
    <span>Chạy <code>npx json-server --watch db.json --port 3000</code> rồi tải lại trang.</span>
    <button class="btn btn--sm btn--secondary right" type="button" data-dismiss>Đã hiểu</button>`;
  banner.querySelector('[data-dismiss]')?.addEventListener('click', () => {
    sessionStorage.setItem('econplay.apiWarning', 'hidden');
    banner.remove();
  });
  holder.prepend(banner);
}

/* ----------------------------------------------------------------- toast */
export function toast(message, { type = 'info', timeout = 4000 } = {}) {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('role', 'status');
    stack.setAttribute('aria-live', 'polite');
    document.body.append(stack);
  }

  const item = document.createElement('div');
  item.className = `toast toast--${type}`;
  item.innerHTML = `<span>${escapeHtml(message)}</span><button class="toast__close" type="button" aria-label="Đóng thông báo">×</button>`;
  const remove = () => item.remove();
  item.querySelector('.toast__close').addEventListener('click', remove);
  stack.append(item);
  if (timeout > 0) setTimeout(remove, timeout);
}

/* --------------------------------------------------------------- trạng thái */
const STATE_TEMPLATES = {
  loading: () => `
    <div aria-busy="true" aria-live="polite">
      <span class="visually-hidden">Đang tải dữ liệu</span>
      <div class="skeleton skeleton--line" style="width: 40%"></div>
      <div class="skeleton skeleton--row"></div>
      <div class="skeleton skeleton--row"></div>
      <div class="skeleton skeleton--row"></div>
    </div>`,
  empty: (options) => `
    <div class="state state--empty">
      <span class="state__icon" aria-hidden="true">≡</span>
      <p class="state__title">${escapeHtml(options.title || 'Chưa có dữ liệu')}</p>
      <p class="state__text">${escapeHtml(options.text || 'Chưa có bản ghi nào phù hợp. Thử đổi bộ lọc hoặc thêm mới.')}</p>
      ${options.action ? `<div>${options.action}</div>` : ''}
    </div>`,
  error: (options) => `
    <div class="state state--error" role="alert">
      <span class="state__icon" aria-hidden="true">!</span>
      <p class="state__title">${escapeHtml(options.title || 'Không tải được dữ liệu')}</p>
      <p class="state__text">${escapeHtml(options.text || 'Đã xảy ra lỗi khi gọi mock API.')}</p>
      ${options.onRetry ? '<button class="btn btn--sm btn--secondary" type="button" data-retry>Thử lại</button>' : ''}
    </div>`,
};

/**
 * Render trạng thái vào một vùng chứa.
 * @param {Element} container
 * @param {'loading'|'empty'|'error'|'ready'} state
 */
export function setState(container, state, options = {}) {
  if (!container) return;
  if (state === 'ready') {
    container.innerHTML = '';
    delete container.dataset.state;
    return;
  }

  const template = STATE_TEMPLATES[state];
  if (!template) return;

  container.dataset.state = state;
  container.innerHTML = template(options);
  container.querySelector('[data-retry]')?.addEventListener('click', () => options.onRetry?.());
}

/** Chuyển lỗi API thành nội dung trạng thái lỗi. */
export function stateFromError(error) {
  return {
    title: error?.name === 'ApiError' ? error.message : 'Đã xảy ra lỗi',
    text: error?.hint || 'Vui lòng thử lại.',
  };
}

/* ------------------------------------------------------------- định dạng */
const numberFormatter = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });
const dateFormatter = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium' });
const dateTimeFormatter = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeStyle: 'short' });

export const formatNumber = (value) =>
  value === null || value === undefined || Number.isNaN(Number(value)) ? '—' : numberFormatter.format(Number(value));

export function formatDate(value, { withTime = false } = {}) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return (withTime ? dateTimeFormatter : dateFormatter).format(date);
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ---------------------------------------------------------------- biểu mẫu */
export function serializeForm(form) {
  const data = {};
  new FormData(form).forEach((value, key) => {
    if (typeof value !== 'string') return; // bỏ qua file
    data[key] = value.trim();
  });
  form.querySelectorAll('input[type="number"]').forEach((input) => {
    if (data[input.name] !== undefined && data[input.name] !== '') {
      data[input.name] = Number(data[input.name]);
    }
  });
  form.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    data[input.name] = input.checked;
  });
  return data;
}

export function fillForm(form, data = {}) {
  Object.entries(data).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (!field) return;
    if (field.type === 'checkbox') field.checked = Boolean(value);
    else field.value = value ?? '';
  });
}

/**
 * Kiểm tra hợp lệ dựa trên data-rule: "required|email|number|min:0|max:100|minlength:6".
 * @returns {{valid: boolean, data: object, errors: Record<string,string>}}
 */
export function validateForm(form) {
  const errors = {};

  form.querySelectorAll('[data-rule], [required]').forEach((field) => {
    const name = field.name;
    if (!name) return;
    const rules = (field.dataset.rule || (field.required ? 'required' : '')).split('|').filter(Boolean);
    const raw = field.type === 'checkbox' ? (field.checked ? 'on' : '') : String(field.value ?? '').trim();

    for (const rule of rules) {
      const [key, arg] = rule.split(':');
      let message = '';

      if (key === 'required' && !raw) message = 'Trường này là bắt buộc.';
      else if (key === 'email' && raw && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw)) message = 'Email chưa đúng định dạng.';
      else if (key === 'number' && raw && Number.isNaN(Number(raw))) message = 'Giá trị phải là số.';
      else if (key === 'min' && raw && Number(raw) < Number(arg)) message = `Giá trị nhỏ nhất là ${arg}.`;
      else if (key === 'max' && raw && Number(raw) > Number(arg)) message = `Giá trị lớn nhất là ${arg}.`;
      else if (key === 'minlength' && raw && raw.length < Number(arg)) message = `Cần ít nhất ${arg} ký tự.`;
      else if (key === 'match') {
        const other = form.elements.namedItem(arg);
        if (other && other.value !== field.value) message = 'Giá trị nhập lại không khớp.';
      }

      if (message) {
        errors[name] = message;
        showFieldError(form, field, message);
        break;
      }
      showFieldError(form, field, '');
    }
  });

  return { valid: Object.keys(errors).length === 0, data: serializeForm(form), errors };
}

function showFieldError(form, field, message) {
  const holder =
    form.querySelector(`[data-error-for="${field.name}"]`) ||
    field.closest('.field')?.querySelector('.field__error');

  field.setAttribute('aria-invalid', message ? 'true' : 'false');

  if (holder) {
    holder.textContent = message;
    holder.hidden = !message;
    if (message && holder.id) field.setAttribute('aria-describedby', holder.id);
    else field.removeAttribute('aria-describedby');
  }
}

/** Gắn validate cho mọi form[data-validate] trong trang. */
export function enableFormValidation() {
  document.querySelectorAll('form[data-validate]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      const { valid } = validateForm(form);
      if (!valid) {
        event.preventDefault();
        form.querySelector('[aria-invalid="true"]')?.focus();
        toast('Vui lòng kiểm tra lại các trường được đánh dấu.', { type: 'warning' });
      }
    });
    form.addEventListener('reset', () => {
      form.querySelectorAll('[aria-invalid]').forEach((field) => {
        field.setAttribute('aria-invalid', 'false');
        const holder = field.closest('.field')?.querySelector('.field__error');
        if (holder) {
          holder.textContent = '';
          holder.hidden = true;
        }
      });
    });
  });
}

/* ---------------------------------------------------------------- bootstrap */
export function initPage() {
  applyTheme(getTheme());
  mountShell();
  enableFormValidation();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}
