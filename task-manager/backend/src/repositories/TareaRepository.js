import TareaModel from '../models/Tarea.js';
import Tarea from '../entities/Tarea.js';

export default class TareaRepository {
  async getAll() {
    const models = await TareaModel.findAll();
    return models.map((m) => Tarea.fromJSON(m.toJSON()));
  }

  async getById(id) {
    const model = await TareaModel.findByPk(id);
    return model ? Tarea.fromJSON(model.toJSON()) : null;
  }

  async getByProyectoId(proyectoId) {
    const models = await TareaModel.findAll({ where: { proyectoId } });
    return models.map((m) => Tarea.fromJSON(m.toJSON()));
  }

  async getByResponsableId(responsableId) {
    const models = await TareaModel.findAll({ where: { responsableId } });
    return models.map((m) => Tarea.fromJSON(m.toJSON()));
  }

  async save(tarea) {
    await TareaModel.create(tarea.toJSON());
    return tarea;
  }

  async update(tarea) {
    const [affected] = await TareaModel.update(tarea.toJSON(), {
      where: { id: tarea.id },
    });
    return affected > 0 ? tarea : null;
  }

  async delete(id) {
    const affected = await TareaModel.destroy({ where: { id } });
    return affected > 0;
  }
}
