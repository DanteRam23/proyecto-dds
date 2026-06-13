export const ESTADOS = ['pendiente', 'en_progreso', 'bloqueada', 'finalizada', 'cancelada'];
export const PRIORIDADES = ['baja', 'media', 'alta', 'critica'];
export const ROLES_ADMIN = ['admin', 'lider'];

export function isAdmin(rol) {
  return ROLES_ADMIN.includes(rol);
}

export function formatDate(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('es-AR');
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleString('es-AR');
}
