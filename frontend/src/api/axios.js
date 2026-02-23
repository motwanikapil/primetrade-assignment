import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:4000/api/v1',
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

export const notesApi = {
  getAll: async (page = 1, pageSize = 10) => {
    const response = await api.get('/notes', { params: { page, pageSize } });
    return response.data;
  },

  create: async (title, description) => {
    const response = await api.post('/notes', { title, description });
    return response.data;
  },

  update: async (id, title, description) => {
    const response = await api.put(`/notes/${id}`, { title, description });
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/notes/${id}`);
    return response.data;
  },
};

export default api;
