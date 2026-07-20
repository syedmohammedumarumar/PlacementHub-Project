import api from './api';

export const dashboardService = {
  getStats: async () => {
    // const response = await api.get('/dashboard/stats');
    // return response.data;
    return { readinessScore: 75, recentActivity: [], notifications: [] };
  }
};
export default dashboardService;
