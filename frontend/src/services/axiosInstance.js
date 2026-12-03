import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('lg_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Format error messages & handle 401
axiosInstance.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear expired session
      sessionStorage.removeItem('lg_token');
      sessionStorage.removeItem('lg_user');
      localStorage.removeItem('lg_token');
      localStorage.removeItem('lg_user');
      if (
        window.location.pathname.startsWith('/app') ||
        window.location.pathname.startsWith('/advocate/dashboard') ||
        window.location.pathname.startsWith('/lawyer') ||
        window.location.pathname.startsWith('/admin')
      ) {
        window.location.href = '/login?expired=true';
      }
    }

    const message =
      error.response?.data?.message ||
      error.response?.data?.errors?.[0]?.message ||
      error.message ||
      'An unexpected error occurred. Please try again.';

    return Promise.reject({
      message,
      status: error.response?.status,
      errors: error.response?.data?.errors,
      original: error,
    });
  }
);

export default axiosInstance;
