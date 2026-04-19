import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const data = await authService.getMe();
        // Handle different possible response structures
        const userData = data.user || data.data || data;
        setUser(userData);
      } catch (error) {
        console.error('Auth check failed:', error);
        // Only logout if it's a 401 error (invalid token)
        if (error.response?.status === 401) {
          handleLogout(false); // Don't show success message for automatic logout
        }
      }
    }
    setLoading(false);
  };

  const login = async (credentials) => {
    try {
      const data = await authService.signin(credentials);
      
      // Handle different possible response structures
      const token = data.token || data.accessToken || data.access_token;
      const userData = data.user || data.data || data;
      
      if (token) {
        localStorage.setItem('token', token);
      }
      
      if (userData) {
        setUser(userData);
        toast.success('Welcome back!');
      } else {
        throw new Error('Invalid response structure');
      }
      
      return data;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const signup = async (credentials) => {
    try {
      const data = await authService.signup(credentials);
      
      // Handle different possible response structures
      const token = data.token || data.accessToken || data.access_token;
      const userData = data.user || data.data || data;
      
      if (token) {
        localStorage.setItem('token', token);
      }
      
      if (userData) {
        setUser(userData);
        toast.success('Account created successfully!');
      } else {
        throw new Error('Invalid response structure');
      }
      
      return data;
    } catch (error) {
      console.error('Signup failed:', error);
      throw error;
    }
  };

  const handleLogout = (showMessage = true) => {
    localStorage.removeItem('token');
    setUser(null);
    if (showMessage) {
      toast.success('Logged out successfully');
    } else {
      toast.error('Session expired. Please log in again.');
    }
  };

  const logout = async () => {
    try {
      await authService.signout();
    } catch (error) {
      console.error('Logout API failed:', error);
      // Continue with logout even if API fails
    }
    handleLogout(true);
  };

  // Method to handle API errors globally
  const handleApiError = (error) => {
    if (error.response?.status === 401) {
      handleLogout(false);
      return true; // Indicates that logout was triggered
    }
    return false;
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    handleApiError,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
