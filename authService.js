import api from './api';

export const authService = {
  async register(userData) {
    const response = await api.post('/api/v1/auth/register', userData);
    return response.data;
  },

  async login(credentials) {
    const response = await api.post('/api/v1/auth/login', credentials);
    return response.data;
  },

  logout() {
    localStorage.removeItem('medislot_token');
    localStorage.removeItem('medislot_user');
  },

  getStoredUser() {
    const user = localStorage.getItem('medislot_user');
    return user ? JSON.parse(user) : null;
  },

  getStoredToken() {
    return localStorage.getItem('medislot_token');
  },

  storeAuth(token, user) {
    localStorage.setItem('medislot_token', token);
    localStorage.setItem('medislot_user', JSON.stringify(user));
  },
};
