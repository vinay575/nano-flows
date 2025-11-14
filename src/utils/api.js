import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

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

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  signup: (name, email, password) => api.post('/auth/signup', { name, email, password })
};

export const coursesAPI = {
  getAll: (params) => api.get('/courses', { params }),
  getById: (id) => api.get(`/courses/${id}`),
  getAllAdmin: () => api.get('/courses/admin/all'),
  create: (data) => api.post('/courses', data),
  update: (id, data) => api.put(`/courses/${id}`, data),
  delete: (id) => api.delete(`/courses/${id}`)
};

export const videosAPI = {
  add: (data) => api.post('/videos', data),
  update: (id, data) => api.put(`/videos/${id}`, data),
  delete: (id) => api.delete(`/videos/${id}`),
  addResource: (data) => api.post('/videos/resources', data),
  deleteResource: (id) => api.delete(`/videos/resources/${id}`)
};

export const purchasesAPI = {
  create: (data) => api.post('/purchases', data),
  getUserPurchases: () => api.get('/purchases/my-purchases'),
  checkPurchase: (courseId) => api.get(`/purchases/check/${courseId}`),
  getAllPurchases: () => api.get('/purchases/all')
};

export default api;
