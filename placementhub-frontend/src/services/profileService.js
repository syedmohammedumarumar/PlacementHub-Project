import api from './api';

export const profileService = {
  getProfile: async () => {
    return {
      name: 'Demo Student',
      email: 'student@college.edu',
      skills: ['React', 'JavaScript', 'HTML', 'CSS']
    };
  },
  updateProfile: async (profileData) => {
    return profileData;
  }
};
export default profileService;
