import axios from 'axios';

// Create pre-configured Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds timeout
});

// Request Interceptor: Inject JWT token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('srmist_research_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Standardize responses and capture errors
api.interceptors.response.use(
  (response) => {
    // Return direct data payload
    return response.data;
  },
  (error) => {
    // Global error handler hooks can be connected here (e.g. redirect on 401 Unauthorized)
    const status = error.response ? error.response.status : null;
    
    if (status === 401) {
      // Clear expired credentials
      localStorage.removeItem('srmist_research_token');
      // Option: window.location.href = '/login';
    }
    
    return Promise.reject({
      message: error.response?.data?.message || 'Something went wrong with the connection.',
      status,
      originalError: error
    });
  }
);

export default api;
