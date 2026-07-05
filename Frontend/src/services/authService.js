import api from './api';

export const authService = {
  async register(name, email, password) {
    const { data } = await api.post('/auth/register', { name, email, password });
    return data; // { success, token, user }
  },

  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password });
    return data; // { success, token, user }
  },

  async getProfile() {
    const { data } = await api.get('/auth/profile');
    return data; // { success, user }
  },
};
