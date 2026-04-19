import axios from '../utils/axios';

export const followService = {
  followUser: async (userId) => {
    const response = await axios.post(`/api/follow/${userId}`);
    return response.data;
  },

  unfollowUser: async (userId) => {
    const response = await axios.delete(`/api/follow/${userId}`);
    return response.data;
  },

  getFollowers: async (userId) => {
    const response = await axios.get(`/api/follow/${userId}/followers`);
    return response.data;
  },

  getFollowing: async (userId) => {
    const response = await axios.get(`/api/follow/${userId}/following`);
    return response.data;
  },
};
