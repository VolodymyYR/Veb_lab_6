import axios from 'axios';

const API_URL = 'http://localhost:3001'; // ЗАМІНИТИ НА РЕАЛЬНИЙ

const api = axios.create({
  baseURL: API_URL,
});

export const inventoryApi = {
  // Отримати все
  getAll: () => api.get('/inventory'),
  
  // Отримати один за ID
  getById: (id) => api.get(`/inventory/${id}`),
  
  // ВИПРАВЛЕНО: Створення (тепер відправляємо на /inventory як звичайний JSON)
  create: (data) => api.post('/inventory', data),
  
  // Оновлення тексту (JSON)
  updateText: (id, data) => api.put(`/inventory/${id}`, data),
  
  // ВИПРАВЛЕНО для лаби: Оновлення фото
  // Оскільки json-server не вміє приймати файли, ми просто 
  // оновлюємо поле з посиланням на картинку
  updatePhoto: (id) => {
    return api.patch(`/inventory/${id}`, { 
      image_url: "https://loremflickr.com/320/240/tool" 
    });
  },
  
  // Видалення
  delete: (id) => api.delete(`/inventory/${id}`),
};