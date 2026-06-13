import HistorialTareaModel from '../models/HistorialTarea.js';
import HistorialTarea from '../entities/HistorialTarea.js';

export default class HistorialTareaRepository {
  async getAll() {
    const models = await HistorialTareaModel.findAll();
    return models.map((m) => HistorialTarea.fromJSON(m.toJSON()));
  }

  async getById(id) {
    const model = await HistorialTareaModel.findByPk(id);
    return model ? HistorialTarea.fromJSON(model.toJSON()) : null;
  }

  async getByTareaId(tareaId) {
    const models = await HistorialTareaModel.findAll({
      where: { tareaId },
      order: [['fechaHora', 'ASC']],
    });
    return models.map((m) => HistorialTarea.fromJSON(m.toJSON()));
  }

  async save(historial) {
    await HistorialTareaModel.create(historial.toJSON());
    return historial;
  }
}
