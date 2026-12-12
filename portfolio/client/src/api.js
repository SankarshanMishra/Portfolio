const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'adminToken';

export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
};
export const setToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch { /* storage unavailable */ }
};

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError('Could not reach the server. Please try again later.', 0);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      data?.error ||
      data?.errors?.map((e) => e.msg).join(', ') ||
      (typeof data === 'string' ? data : `Request failed (${res.status})`);
    throw new ApiError(message, res.status, data?.errors);
  }
  return data;
}

export const api = {
  getProjects: () => request('/projects'),
  getProject: (id) => request(`/projects/${id}`),
  createProject: (p) => request('/projects', { method: 'POST', body: p, auth: true }),
  updateProject: (id, p) => request(`/projects/${id}`, { method: 'PUT', body: p, auth: true }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE', auth: true }),
  sendMessage: (m) => request('/contact', { method: 'POST', body: m }),
  getMessages: () => request('/contact', { auth: true }),
  login: (password) => request('/auth/login', { method: 'POST', body: { email: 'admin@example.com', password } })
};

// Links in the DB may be stored without a scheme (e.g. "github.com/x")
export const toHref = (url) => (!url ? '' : /^https?:\/\//i.test(url) ? url : `https://${url}`);
