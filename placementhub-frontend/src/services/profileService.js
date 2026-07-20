import api from './api';

export const profileService = {
  getProfile: async () => {
    const saved = localStorage.getItem('user_profile');
    if (saved) {
      return JSON.parse(saved);
    }
    // Return default empty profile if none is saved
    return {
      name: 'Demo Student',
      email: 'student@college.edu',
      skills: ['React', 'JavaScript', 'HTML', 'CSS'],
      college: '',
      branch: '',
      gradYear: '',
      avatar: ''
    };
  },
  updateProfile: async (profileData) => {
    localStorage.setItem('user_profile', JSON.stringify(profileData));
    return profileData;
  }
};
export default profileService;
