import axios from 'axios';
import toast from 'react-hot-toast';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Don't override Content-Type if it's already set (for FormData)
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong';
    
    // Only show toast for non-401 errors or if it's not an auth endpoint
    if (error.response?.status !== 401 || error.config?.url?.includes('/auth/')) {
      toast.error(message);
    }
    
    // Don't automatically redirect on 401 - let the AuthContext handle it
    // The AuthContext will handle token removal and redirect properly
    
    return Promise.reject(error);
  }
);

export default axiosInstance;
