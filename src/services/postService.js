import axios from '../utils/axios';

export const postService = {
  getPosts: async () => {
    const response = await axios.get('/api/posts');
    return response.data;
  },

  createPost: async (data) => {
    // Handle both FormData (for images) and regular objects
    const config = {};
    if (data instanceof FormData) {
      config.headers = {
        'Content-Type': 'multipart/form-data',
      };
    }
    
    const response = await axios.post('/api/posts', data, config);
    return response.data;
  },

  updatePost: async (id, data) => {
    // Handle both FormData (for images) and regular objects
    const config = {};
    if (data instanceof FormData) {
      config.headers = {
        'Content-Type': 'multipart/form-data',
      };
    }
    
    const response = await axios.put(`/api/posts/${id}`, data, config);
    return response.data;
  },

  deletePost: async (id) => {
    const response = await axios.delete(`/api/posts/${id}`);
    return response.data;
  },
};
