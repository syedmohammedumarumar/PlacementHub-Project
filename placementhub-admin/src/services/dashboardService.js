// import api from './api';

export const dashboardService = {
  getStatistics: async () => {
    return {
      studentsCount: 1240,
      companiesCount: 48,
      placementRate: 78.5,
    };
  },

  getRecentActivities: async () => {
    return [
      { id: 1, action: 'Added Google India job drive', time: '10 mins ago' },
      { id: 2, action: 'Modified student resume checklist rules', time: '1 hour ago' },
      { id: 3, action: 'Approved discussion inquiry on interview experience #3', time: '3 hours ago' },
    ];
  },
};

export default dashboardService;
