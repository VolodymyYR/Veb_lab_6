import axios from 'axios';

const API = axios.create({
  baseURL: 'https://your-api-url.com/api', // Замініть на реальний URL
});

export const inventoryApi = {
  getAll: () => API.get('/inventory'),
  getById: (id) => API.get(`/inventory/${id}`),
  create: (formData) => API.post('/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateText: (id, data) => API.put(`/inventory/${id}`, data),
  updatePhoto: (id, formData) => API.put(`/inventory/${id}/photo`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => API.delete(`/inventory/${id}`)
};