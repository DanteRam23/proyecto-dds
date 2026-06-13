import { NotFoundError, ValidationError } from '../errors/index.js';

export default class UserController {
  constructor(userService) {
    this.userService = userService;
    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
  }

  async getAll(req, res) {
    try {
      const usuarios = await this.userService.getAllUsers();
      return res.status(200).json(usuarios);
    } catch (err) {
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async getById(req, res) {
    try {
      const usuario = await this.userService.getUserById(req.params.id);
      return res.status(200).json(usuario);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}
