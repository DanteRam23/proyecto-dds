import UsuarioModel from '../models/Usuario.js';
import Usuario from '../entities/Usuario.js';

export default class UsuarioRepository {
  async getAll() {
    const models = await UsuarioModel.findAll();
    return models.map((m) => Usuario.fromJSON(m.toJSON()));
  }

  async getById(id) {
    const model = await UsuarioModel.findByPk(id);
    return model ? Usuario.fromJSON(model.toJSON()) : null;
  }

  async getByEmail(email) {
    const model = await UsuarioModel.findOne({ where: { email } });
    return model ? Usuario.fromJSON(model.toJSON()) : null;
  }

  async save(usuario) {
    await UsuarioModel.create(usuario.toJSON());
    return usuario;
  }

  async update(usuario) {
    const [affected] = await UsuarioModel.update(usuario.toJSON(), {
      where: { id: usuario.id },
    });
    return affected > 0 ? usuario : null;
  }

  async delete(id) {
    const affected = await UsuarioModel.destroy({ where: { id } });
    return affected > 0;
  }
}
