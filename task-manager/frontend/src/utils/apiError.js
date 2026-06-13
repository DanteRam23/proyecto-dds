export function getApiErrorMessage(error) {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.response?.status === 401) {
    return 'Sesión expirada o no autenticado';
  }
  if (error.response?.status === 403) {
    return 'No tiene permisos para esta acción';
  }
  if (error.response?.status === 404) {
    return 'Recurso no encontrado';
  }
  if (error.response?.status >= 500) {
    return 'Error del servidor. Intente más tarde';
  }
  return error.message || 'Ocurrió un error inesperado';
}
