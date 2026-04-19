import axios from '../utils/axios';

export const likeService = {
  getLikes: async (postId) => {
    const response = await axios.get(`/api/likes/${postId}`);
    return response.data;
  },

  likePost: async (postId) => {
    const response = await axios.post(`/api/likes/${postId}`);
    return response.data;
  },

  unlikePost: async (postId) => {
    const response = await axios.delete(`/api/likes/${postId}`);
    return response.data;
  },
};
