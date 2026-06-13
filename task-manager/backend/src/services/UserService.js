import { NotFoundError, ValidationError } from '../errors/index.js';

const ROLES_VALIDOS = ['admin', 'lider', 'colaborador'];

export default class UserService {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async getAllUsers() {
    const usuarios = await this.usuarioRepository.getAll();
    return usuarios.map((u) => u.toPublicJSON());
  }

  async getUserById(id) {
    const usuario = await this.usuarioRepository.getById(id);
    if (!usuario) {
      throw new NotFoundError(`Usuario no encontrado: ${id}`);
    }
    return usuario.toPublicJSON();
  }

  async getUserByEmail(email) {
    const usuario = await this.usuarioRepository.getByEmail(email);
    if (!usuario) {
      throw new NotFoundError(`No existe un usuario con el email: ${email}`);
    }
    return usuario;
  }

  async updateUser(id, data) {
    const usuario = await this.usuarioRepository.getById(id);
    if (!usuario) {
      throw new NotFoundError(`Usuario no encontrado: ${id}`);
    }

    if (data.email && data.email !== usuario.email) {
      const existente = await this.usuarioRepository.getByEmail(data.email);
      if (existente) {
        throw new ValidationError(`El email ${data.email} ya está en uso por otro usuario`);
      }
      usuario.email = data.email;
    }

    if (data.nombre !== undefined) usuario.nombre = data.nombre;

    if (data.rol !== undefined) {
      if (!ROLES_VALIDOS.includes(data.rol)) {
        throw new ValidationError(`Rol no válido: ${data.rol}`);
      }
      usuario.rol = data.rol;
    }

    const updated = await this.usuarioRepository.update(usuario);
    return updated.toPublicJSON();
  }
}
