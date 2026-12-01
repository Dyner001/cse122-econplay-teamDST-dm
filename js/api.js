/**
 * api.js - lớp truy cập mock API (JSON Server) dùng chung cho mọi trang.
 * Mọi trang chỉ import từ đây, không gọi fetch trực tiếp.
 */

const BASE_KEY = 'econplay.apiBase';
const DEFAULT_BASE = 'http://localhost:3000';

export function getApiBase() {
  return localStorage.getItem(BASE_KEY) || DEFAULT_BASE;
}

export function setApiBase(url) {
  if (!url) localStorage.removeItem(BASE_KEY);
  else localStorage.setItem(BASE_KEY, url.replace(/\/+$/, ''));
}

export class ApiError extends Error {
  constructor(message, { status = 0, url = '', cause = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.url = url;
    this.cause = cause;
  }

  /** true khi không kết nối được server (json-server chưa chạy). */
  get isOffline() {
    return this.status === 0;
  }

  /** Câu thông báo thân thiện để đưa thẳng vào giao diện trạng thái lỗi. */
  get hint() {
    if (this.isOffline) {
      return 'Chưa kết nối được mock API. Mở terminal tại thư mục dự án và chạy: npx json-server --watch db.json --port 3000';
    }
    if (this.status === 404) return 'Không tìm thấy bản ghi. Bản ghi có thể đã bị xóa hoặc sai id.';
    if (this.status === 400) return 'Dữ liệu gửi lên không hợp lệ. Kiểm tra lại các trường bắt buộc.';
    if (this.status >= 500) return 'Máy chủ giả lập trả về lỗi. Thử lại sau ít giây.';
    return this.message;
  }
}

const MESSAGES = {
  offline: 'Không thể kết nối mock API',
  notFound: 'Không tìm thấy dữ liệu',
  badRequest: 'Yêu cầu không hợp lệ',
  server: 'Lỗi máy chủ giả lập',
};

async function request(path, { method = 'GET', body, query, timeout = 8000, signal } = {}) {
  const url = new URL(getApiBase() + path);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === '') continue;
      url.searchParams.set(key, value);
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  if (signal) signal.addEventListener('abort', () => controller.abort(), { once: true });

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (error) {
    throw new ApiError(MESSAGES.offline, { status: 0, url: url.pathname, cause: error });
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const message =
      response.status === 404 ? MESSAGES.notFound
      : response.status === 400 ? MESSAGES.badRequest
      : response.status >= 500 ? MESSAGES.server
      : `Lỗi ${response.status}`;
    throw new ApiError(message, { status: response.status, url: url.pathname });
  }

  if (response.status === 204) return null;
  return response.json();
}

function nowIso() {
  return new Date().toISOString();
}

/**
 * Tạo bộ thao tác CRUD cho một collection của db.json.
 * @param {string} name tên collection, ví dụ 'exercises'
 */
export function resource(name) {
  const path = `/${name}`;

  return {
    name,

    /**
     * @param {{ q?: string, sort?: string, order?: 'asc'|'desc', page?: number, perPage?: number, [key: string]: unknown }} options
     */
    async list(options = {}) {
      const { q, sort, order, page, perPage, ...filters } = options;
      const query = { ...filters };
      if (q) query.q = q;
      if (sort) {
        query._sort = sort;
        query._order = order || 'asc';
      }
      if (page && perPage) {
        query._page = page;
        query._limit = perPage;
      }
      return request(path, { query });
    },

    get(id, options = {}) {
      return request(`${path}/${encodeURIComponent(id)}`, options);
    },

    create(data) {
      const payload = { ...data, createdAt: data.createdAt || nowIso(), updatedAt: nowIso() };
      return request(path, { method: 'POST', body: payload });
    },

    update(id, data) {
      return request(`${path}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: { ...data, updatedAt: nowIso() },
      });
    },

    patch(id, data) {
      return request(`${path}/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: { ...data, updatedAt: nowIso() },
      });
    },

    remove(id) {
      return request(`${path}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    },
  };
}

/** Mọi collection của EconPlay. Thêm collection mới thì khai báo ở đây. */
export const api = {
  users: resource('users'),
  topics: resource('topics'),
  concepts: resource('concepts'),
  graphs: resource('graphs'),
  simulations: resource('simulations'),
  exercises: resource('exercises'),
  examSets: resource('examSets'),
  submissions: resource('submissions'),
  progressLogs: resource('progressLogs'),
};

/** Kiểm tra nhanh server có sống không, dùng để hiện banner offline. */
export async function ping() {
  try {
    await request('/users', { query: { _limit: 1 }, timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}
