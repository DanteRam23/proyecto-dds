import { randomUUID } from 'crypto';
import HistorialTarea from '../entities/HistorialTarea.js';
import { ValidationError } from '../errors/index.js';

export default class HistorialService {
  constructor(historialRepository) {
    this.historialRepository = historialRepository;
  }

  async registrar({ tareaId, usuarioId, accion, valorAnterior = null, valorNuevo = null }) {
    if (!tareaId || !usuarioId || !accion) {
      throw new ValidationError('tareaId, usuarioId y accion son requeridos para registrar historial');
    }

    const registro = new HistorialTarea({
      id: randomUUID(),
      tareaId,
      usuarioId,
      accion,
      fechaHora: new Date().toISOString(),
      valorAnterior,
      valorNuevo,
    });

    return await this.historialRepository.save(registro);
  }

  async getByTareaId(tareaId) {
    return await this.historialRepository.getByTareaId(tareaId);
  }
}
