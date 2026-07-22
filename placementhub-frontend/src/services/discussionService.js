import api from './api';

export const discussionService = {
  getDiscussions: async () => {
    const data = localStorage.getItem('questions');
    return data ? JSON.parse(data) : [];
  },
  saveDiscussions: async (questions) => {
    localStorage.setItem('questions', JSON.stringify(questions));
    return questions;
  }
};
export default discussionService;
