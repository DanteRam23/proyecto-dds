import { randomUUID } from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Usuario from '../entities/Usuario.js';
import { NotFoundError, ValidationError } from '../errors/index.js';

const ROLES_VALIDOS = ['admin', 'lider', 'colaborador'];

export default class AuthService {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async register({ nombre, email, password, rol = 'colaborador' }) {
    if (!nombre || !email || !password) {
      throw new ValidationError('nombre, email y password son requeridos');
    }

    if (!ROLES_VALIDOS.includes(rol)) {
      throw new ValidationError(`Rol no válido: ${rol}. Roles aceptados: ${ROLES_VALIDOS.join(', ')}`);
    }

    const existente = await this.usuarioRepository.getByEmail(email);
    if (existente) {
      throw new ValidationError(`Ya existe un usuario registrado con el email: ${email}`);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const usuario = new Usuario({
      id: randomUUID(),
      nombre,
      email,
      passwordHash,
      rol,
      activo: true,
    });

    const saved = await this.usuarioRepository.save(usuario);
    const token = this._generateToken(saved);

    return { token, user: saved.toPublicJSON() };
  }

  async login({ email, password }) {
    if (!email || !password) {
      throw new ValidationError('email y password son requeridos');
    }

    const usuario = await this.usuarioRepository.getByEmail(email);
    if (!usuario) {
      throw new ValidationError('Credenciales inválidas');
    }

    if (!usuario.activo) {
      throw new ValidationError('El usuario está inactivo');
    }

    const valid = await bcrypt.compare(password, usuario.passwordHash);
    if (!valid) {
      throw new ValidationError('Credenciales inválidas');
    }

    const token = this._generateToken(usuario);
    return { token, user: usuario.toPublicJSON() };
  }

  _generateToken(usuario) {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET no configurado');
    }

    return jwt.sign(
      { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
      secret,
      { expiresIn: '8h' },
    );
  }
}

export { ROLES_VALIDOS };
