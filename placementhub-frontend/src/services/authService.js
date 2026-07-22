import api from './api';

export const authService = {
  login: async (credentials) => {
    // const response = await api.post('/auth/login', credentials);
    // return response.data;
    return { token: 'dummy-token', user: { name: 'Demo Student' } };
  },
  register: async (data) => {
    return { success: true };
  },
  logout: async () => {
    return true;
  }
};
export default authService;
