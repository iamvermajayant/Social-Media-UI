export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/api/auth/signup',
    SIGNIN: '/api/auth/signin',
    SIGNOUT: '/api/auth/signout',
    ME: '/api/auth/me',
  },
  POSTS: {
    GET_ALL: '/api/posts',
    CREATE: '/api/posts',
    UPDATE: (id) => `/api/posts/${id}`,
    DELETE: (id) => `/api/posts/${id}`,
  },
  LIKES: {
    GET: (postId) => `/api/likes/${postId}`,
    LIKE: (postId) => `/api/likes/${postId}`,
    UNLIKE: (postId) => `/api/likes/${postId}`,
  },
  COMMENTS: {
    GET: (postId) => `/api/comments/${postId}`,
    CREATE: (postId) => `/api/comments/${postId}`,
    UPDATE: (id) => `/api/comments/${id}`,
    DELETE: (id) => `/api/comments/${id}`,
  },
  FOLLOW: {
    FOLLOW: (userId) => `/api/follow/${userId}`,
    UNFOLLOW: (userId) => `/api/follow/${userId}`,
    FOLLOWERS: (userId) => `/api/follow/${userId}/followers`,
    FOLLOWING: (userId) => `/api/follow/${userId}/following`,
  },
};

export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
};

export const TOAST_MESSAGES = {
  SUCCESS: {
    LOGIN: 'Welcome back!',
    SIGNUP: 'Account created successfully!',
    LOGOUT: 'Logged out successfully',
    POST_CREATED: 'Post created successfully',
    POST_UPDATED: 'Post updated successfully',
    POST_DELETED: 'Post deleted successfully',
    COMMENT_ADDED: 'Comment added',
    COMMENT_UPDATED: 'Comment updated',
    COMMENT_DELETED: 'Comment deleted',
  },
  ERROR: {
    GENERIC: 'Something went wrong',
    NETWORK: 'Network error. Please try again.',
    UNAUTHORIZED: 'Please log in to continue',
  },
};