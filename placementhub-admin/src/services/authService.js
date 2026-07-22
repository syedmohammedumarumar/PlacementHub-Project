// import api from './api';

export const authService = {
  login: async (email, _password) => {
    // Return mock verification for now
    return { token: 'dummy-admin-jwt-token', user: { id: 1, name: 'Admin User', email, role: 'admin' } };
  },

  getCurrentUser: async () => {
    return { id: 1, name: 'Admin User', email: 'admin@placementhub.com', role: 'admin' };
  },

  forgotPassword: async (email) => {
    return { success: true };
  },
};

export default authService;
