import axios from 'axios';

const API_URL = 'https://securecue.onrender.com';

const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to add the token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const breachService = {
  checkBreaches: (email) => api.post('/breaches/check', { email }),
  publicCheck: (email) => api.post('/breaches/public-check', { email }),
  getDashboardData: () => api.get('/breaches/dashboard'),
};

export default api;
