import api from './api';

export const companyService = {
  getAll: async (filters) => {
    // const response = await api.get('/companies', { params: filters });
    // return response.data;
    return [
      { id: 1, name: 'Google', package: '45 LPA', location: 'Bangalore', type: 'Product' },
      { id: 2, name: 'Microsoft', package: '50 LPA', location: 'Hyderabad', type: 'Product' }
    ];
  },
  getById: async (id) => {
    return { id, name: 'Google', package: '45 LPA', location: 'Bangalore', type: 'Product' };
  }
};
export default companyService;
