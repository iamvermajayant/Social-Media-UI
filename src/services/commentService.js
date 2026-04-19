import axios from '../utils/axios';

export const commentService = {
  getComments: async (postId) => {
    const response = await axios.get(`/api/comments/${postId}`);
    return response.data;
  },

  createComment: async (postId, data) => {
    const response = await axios.post(`/api/comments/${postId}`, data);
    return response.data;
  },

  updateComment: async (id, data) => {
    const response = await axios.put(`/api/comments/${id}`, data);
    return response.data;
  },

  deleteComment: async (id) => {
    const response = await axios.delete(`/api/comments/${id}`);
    return response.data;
  },
};
