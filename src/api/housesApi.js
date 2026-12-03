import axios from 'axios';

/**
 * Configured Axios client communicating with json-server via Vite's /api proxy.
 * Falls back gracefully if VITE_API_URL is explicitly provided.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED'
        ? 'Request timed out. Please check if JSON server is running.'
        : 'Unable to reach the HouseHunt JSON backend (port 3001).');
    return Promise.reject(new Error(message));
  }
);

export const housesApi = {
  /** Fetch all houses, optionally passing query params supported by json-server */
  async getAll(params = {}) {
    const { data } = await api.get('/houses', { params });
    return data;
  },

  /** Add a new rental listing to db.json */
  async create(housePayload) {
    const { data } = await api.post('/houses', housePayload);
    return data;
  },

  /** Toggle favorite/shortlisted state in db.json */
  async updateFavorite(id, isFavorite) {
    const { data } = await api.patch(`/houses/${id}`, { isFavorite });
    return data;
  },

  /** Remove a listing from db.json */
  async remove(id) {
    await api.delete(`/houses/${id}`);
    return id;
  },

  /** Fetch all booked visits / inquiries */
  async getInquiries() {
    const { data } = await api.get('/inquiries');
    return data;
  },

  /** Submit a visit booking / inquiry to db.json */
  async createInquiry(inquiryPayload) {
    const { data } = await api.post('/inquiries', inquiryPayload);
    return data;
  },
};

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
};

export const authApi = {
  /** Authenticate a user against /users in db.json */
  async login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const { data } = await api.get('/users', {
      params: { email: normalizedEmail },
    });

    const matched = data.find(
      (u) =>
        u.email?.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!matched) {
      throw new Error('Invalid email or password. Please try again.');
    }

    return sanitizeUser(matched);
  },

  /** Register a new user in /users in db.json */
  async register({ name, email, phone, role, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const { data: existing } = await api.get('/users', {
      params: { email: normalizedEmail },
    });

    if (existing.length > 0) {
      throw new Error('An account with this email already exists.');
    }

    const { data: created } = await api.post('/users', {
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      role: role || 'Tenant',
      password,
      createdAt: new Date().toISOString(),
    });

    return sanitizeUser(created);
  },
};

export default api;
