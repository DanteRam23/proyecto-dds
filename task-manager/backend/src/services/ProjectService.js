import { randomUUID } from 'crypto';
import Proyecto from '../entities/Proyecto.js';
import { NotFoundError, ValidationError } from '../errors/index.js';

const ESTADOS_VALIDOS = ['activo', 'pausado', 'finalizado'];

export default class ProjectService {
  constructor(proyectoRepository, usuarioRepository) {
    this.proyectoRepository = proyectoRepository;
    this.usuarioRepository = usuarioRepository;
  }

  async createProject(data) {
    const { codigo, nombre, descripcion = '', integrantes = [] } = data;

    if (!codigo || !nombre) {
      throw new ValidationError('codigo y nombre son requeridos para crear un proyecto');
    }

    const existente = await this.proyectoRepository.getByCodigo(codigo);
    if (existente) {
      throw new ValidationError(`Ya existe un proyecto con el código: ${codigo}`);
    }

    await this._validarIntegrantes(integrantes);

    const proyecto = new Proyecto({
      id: randomUUID(),
      codigo,
      nombre,
      descripcion,
      estado: 'activo',
      integrantes,
    });

    return await this.proyectoRepository.save(proyecto);
  }

  async getAllProjects() {
    return await this.proyectoRepository.getAll();
  }

  async getProjectById(id) {
    const proyecto = await this.proyectoRepository.getById(id);
    if (!proyecto) {
      throw new NotFoundError(`Proyecto no encontrado: ${id}`);
    }
    return proyecto;
  }

  async updateProject(id, data) {
    const proyecto = await this.getProjectById(id);

    if (proyecto.estado === 'finalizado') {
      throw new ValidationError('No se puede modificar un proyecto finalizado');
    }

    if (data.codigo && data.codigo !== proyecto.codigo) {
      const existente = await this.proyectoRepository.getByCodigo(data.codigo);
      if (existente) {
        throw new ValidationError(`El código de proyecto ${data.codigo} ya está en uso`);
      }
      proyecto.codigo = data.codigo;
    }

    if (data.nombre !== undefined) proyecto.nombre = data.nombre;
    if (data.descripcion !== undefined) proyecto.descripcion = data.descripcion;

    if (data.estado !== undefined) {
      if (!ESTADOS_VALIDOS.includes(data.estado)) {
        throw new ValidationError(`Estado no válido: ${data.estado}. Estados aceptados: ${ESTADOS_VALIDOS.join(', ')}`);
      }
      proyecto.estado = data.estado;
    }

    return await this.proyectoRepository.update(proyecto);
  }

  async addIntegrante(proyectoId, usuarioId) {
    const proyecto = await this.getProjectById(proyectoId);

    if (proyecto.estado === 'finalizado') {
      throw new ValidationError('No se pueden agregar integrantes a un proyecto finalizado');
    }

    const usuario = await this.usuarioRepository.getById(usuarioId);
    if (!usuario) {
      throw new NotFoundError(`Usuario no encontrado: ${usuarioId}`);
    }

    if (!usuario.activo) {
      throw new ValidationError(`El usuario ${usuarioId} está inactivo y no puede ser integrante del proyecto`);
    }

    if (proyecto.integrantes.includes(usuarioId)) {
      throw new ValidationError(`El usuario ${usuarioId} ya es integrante del proyecto`);
    }

    proyecto.integrantes.push(usuarioId);
    return await this.proyectoRepository.update(proyecto);
  }

  async removeIntegrante(proyectoId, usuarioId) {
    const proyecto = await this.getProjectById(proyectoId);

    if (proyecto.estado === 'finalizado') {
      throw new ValidationError('No se pueden modificar los integrantes de un proyecto finalizado');
    }

    if (!proyecto.integrantes.includes(usuarioId)) {
      throw new ValidationError(`El usuario ${usuarioId} no es integrante del proyecto`);
    }

    proyecto.integrantes = proyecto.integrantes.filter((id) => id !== usuarioId);
    return await this.proyectoRepository.update(proyecto);
  }

  async _validarIntegrantes(integrantes) {
    for (const usuarioId of integrantes) {
      const usuario = await this.usuarioRepository.getById(usuarioId);
      if (!usuario) {
        throw new NotFoundError(`Integrante no encontrado: ${usuarioId}`);
      }
      if (!usuario.activo) {
        throw new ValidationError(`El usuario ${usuarioId} está inactivo y no puede ser integrante`);
      }
    }
  }
}
