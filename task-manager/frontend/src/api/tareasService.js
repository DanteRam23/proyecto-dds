import api from './axiosInstance.js';

export const tareasService = {
  getAll: (params) => api.get('/tareas', { params }),
  getResumen: () => api.get('/tareas/resumen'),
  getById: (id) => api.get(`/tareas/${id}`),
  getHistorial: (id) => api.get(`/tareas/${id}/historial`),
  create: (data) => api.post('/tareas', data),
  update: (id, data) => api.put(`/tareas/${id}`, data),
  iniciar: (id) => api.patch(`/tareas/${id}/iniciar`),
  bloquear: (id) => api.patch(`/tareas/${id}/bloquear`),
  cancelar: (id) => api.patch(`/tareas/${id}/cancelar`),
  finalizar: (id) => api.patch(`/tareas/${id}/finalizar`),
};
