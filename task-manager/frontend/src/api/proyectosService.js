import api from './axiosInstance.js';

export const proyectosService = {
  getAll: () => api.get('/proyectos'),
  getById: (id) => api.get(`/proyectos/${id}`),
};
