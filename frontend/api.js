/* ════════════════════════════════════════════════════════
   api.js — DevKit Frontend API Client
   Replaces localStorage auth/favorites/checklist with
   real HTTP calls to the Node.js backend
════════════════════════════════════════════════════════ */

const API_BASE = 'http://localhost:3001/api'; // Change in production

/* ── TOKEN MANAGEMENT ─────────────────────────────────── */
const token = {
  get:    ()      => localStorage.getItem('dk_token'),
  set:    (t)     => localStorage.setItem('dk_token', t),
  clear:  ()      => localStorage.removeItem('dk_token'),
};

/* ── BASE FETCH WRAPPER ───────────────────────────────── */
async function apiFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const t = token.get();
  if (t) headers['Authorization'] = `Bearer ${t}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Propagate the server's error message
    throw new Error(data.error || data.errors?.[0]?.msg || 'Something went wrong');
  }
  return data;
}

/* ════════════════════════════════════════════════════════
   AUTH API
════════════════════════════════════════════════════════ */
const AuthAPI = {
  async register(name, email, password) {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    token.set(data.token);
    return data.user;
  },

  async login(email, password) {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    token.set(data.token);
    return data.user;
  },

  async getMe() {
    if (!token.get()) return null;
    try {
      const data = await apiFetch('/auth/me');
      return data.user;
    } catch {
      token.clear();
      return null;
    }
  },

  async updateProfile(name) {
    const data = await apiFetch('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({ name }),
    });
    token.set(data.token); // refresh token with new name
    return data.user;
  },

  logout() {
    token.clear();
  },

  isLoggedIn() {
    return !!token.get();
  },
};

/* ════════════════════════════════════════════════════════
   FAVORITES API
════════════════════════════════════════════════════════ */
const FavoritesAPI = {
  async getAll() {
    if (!AuthAPI.isLoggedIn()) return [];
    try {
      const data = await apiFetch('/favorites');
      return data.favorites; // string[]
    } catch {
      return [];
    }
  },

  async toggle(strategyId) {
    const data = await apiFetch(`/favorites/toggle/${strategyId}`, {
      method: 'POST',
    });
    return data.saved; // boolean
  },
};

/* ════════════════════════════════════════════════════════
   CHECKLIST API
════════════════════════════════════════════════════════ */
const ChecklistAPI = {
  async getAll() {
    if (!AuthAPI.isLoggedIn()) return {};
    try {
      const data = await apiFetch('/checklist');
      return data.checklist; // { item_id: boolean }
    } catch {
      return {};
    }
  },

  async toggleItem(itemId) {
    const data = await apiFetch(`/checklist/toggle/${itemId}`, {
      method: 'POST',
    });
    return data.checked; // boolean
  },

  async saveAll(state) {
    if (!AuthAPI.isLoggedIn()) return;
    await apiFetch('/checklist', {
      method: 'PUT',
      body: JSON.stringify({ state }),
    });
  },
};

/* ── Export to window (used by main.js) ─────────────── */
Object.assign(window, { AuthAPI, FavoritesAPI, ChecklistAPI });
