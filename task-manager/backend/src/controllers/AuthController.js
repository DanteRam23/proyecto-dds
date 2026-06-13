import { ValidationError } from '../errors/index.js';

export default class AuthController {
  constructor(authService) {
    this.authService = authService;
    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
  }

  async register(req, res) {
    try {
      const result = await this.authService.register(req.body);
      return res.status(201).json(result);
    } catch (err) {
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async login(req, res) {
    try {
      const result = await this.authService.login(req.body);
      return res.status(200).json(result);
    } catch (err) {
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}
