import ProyectoModel from '../models/Proyecto.js';
import Proyecto from '../entities/Proyecto.js';

export default class ProyectoRepository {
  async getAll() {
    const models = await ProyectoModel.findAll();
    return models.map((m) => Proyecto.fromJSON(m.toJSON()));
  }

  async getById(id) {
    const model = await ProyectoModel.findByPk(id);
    return model ? Proyecto.fromJSON(model.toJSON()) : null;
  }

  async getByCodigo(codigo) {
    const model = await ProyectoModel.findOne({ where: { codigo } });
    return model ? Proyecto.fromJSON(model.toJSON()) : null;
  }

  async save(proyecto) {
    await ProyectoModel.create(proyecto.toJSON());
    return proyecto;
  }

  async update(proyecto) {
    const [affected] = await ProyectoModel.update(proyecto.toJSON(), {
      where: { id: proyecto.id },
    });
    return affected > 0 ? proyecto : null;
  }

  async delete(id) {
    const affected = await ProyectoModel.destroy({ where: { id } });
    return affected > 0;
  }
}
