import api from './api';

export const readinessService = {
  getReadiness: async () => {
    return { score: 75 };
  }
};
export default readinessService;
