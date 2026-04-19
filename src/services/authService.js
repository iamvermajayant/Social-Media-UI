import axios from '../utils/axios';

export const authService = {
  signup: async (data) => {
    const response = await axios.post('/api/auth/signup', data);
    return response.data;
  },

  signin: async (data) => {
    const response = await axios.post('/api/auth/signin', data);
    return response.data;
  },

  signout: async () => {
    const response = await axios.post('/api/auth/signout');
    return response.data;
  },

  getMe: async () => {
    const response = await axios.get('/api/auth/me');
    return response.data;
  },
};
