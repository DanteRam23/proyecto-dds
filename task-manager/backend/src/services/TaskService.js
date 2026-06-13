import { randomUUID } from 'crypto';
import Tarea from '../entities/Tarea.js';
import { NotFoundError, ValidationError, ForbiddenError } from '../errors/index.js';

const PRIORIDADES_VALIDAS = ['baja', 'media', 'alta', 'critica'];
const ESTADOS_FINALES = ['finalizada', 'cancelada'];
const ROLES_ADMIN = ['admin', 'lider'];

const TRANSICIONES_VALIDAS = {
  pendiente: ['en_progreso'],
  en_progreso: ['bloqueada', 'finalizada'],
  bloqueada: ['en_progreso'],
};

function isVencida(tarea) {
  if (!tarea.fechaLimite || ESTADOS_FINALES.includes(tarea.estado)) return false;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const limite = new Date(tarea.fechaLimite);
  limite.setHours(0, 0, 0, 0);
  return limite < hoy;
}

export default class TaskService {
  constructor(tareaRepository, proyectoRepository, usuarioRepository, historialService) {
    this.tareaRepository = tareaRepository;
    this.proyectoRepository = proyectoRepository;
    this.usuarioRepository = usuarioRepository;
    this.historialService = historialService;
  }

  _isAdmin(user) {
    return ROLES_ADMIN.includes(user.rol);
  }

  _assertCanViewTask(tarea, user) {
    if (this._isAdmin(user)) return;
    if (tarea.responsableId !== user.id) {
      throw new ForbiddenError('No tiene permiso para acceder a esta tarea');
    }
  }

  async _loadProyecto(proyectoId) {
    return await this.proyectoRepository.getById(proyectoId);
  }

  async _loadUsuario(usuarioId) {
    return await this.usuarioRepository.getById(usuarioId);
  }

  _assertCanCreate(user) {
    if (!this._isAdmin(user)) {
      throw new ForbiddenError('Solo admin o líder pueden crear tareas');
    }
  }

  async _assertCanEdit(tarea, user, fields = []) {
    if (ESTADOS_FINALES.includes(tarea.estado)) {
      throw new ValidationError(`No se puede modificar una tarea en estado: ${tarea.estado}`);
    }

    const proyecto = await this._loadProyecto(tarea.proyectoId);
    if (proyecto?.estado === 'finalizado') {
      throw new ValidationError('No se pueden modificar tareas de un proyecto finalizado');
    }

    if (this._isAdmin(user)) return;

    if (tarea.responsableId !== user.id) {
      throw new ForbiddenError('No tiene permiso para modificar esta tarea');
    }

    const adminOnlyFields = ['prioridad', 'responsableId', 'estado'];
    const hasAdminField = fields.some((f) => adminOnlyFields.includes(f));
    if (hasAdminField) {
      throw new ForbiddenError('No tiene permiso para realizar esta acción');
    }
  }

  async createTask(data, currentUser) {
    this._assertCanCreate(currentUser);

    const {
      proyectoId,
      titulo,
      descripcion = '',
      responsableId,
      prioridad = 'media',
      fechaLimite = null,
    } = data;

    if (!proyectoId || !titulo || !responsableId) {
      throw new ValidationError('proyectoId, titulo y responsableId son requeridos');
    }

    if (!PRIORIDADES_VALIDAS.includes(prioridad)) {
      throw new ValidationError(`Prioridad no válida: ${prioridad}. Valores aceptados: ${PRIORIDADES_VALIDAS.join(', ')}`);
    }

    const proyecto = await this._loadProyecto(proyectoId);
    if (!proyecto) {
      throw new NotFoundError(`Proyecto no encontrado: ${proyectoId}`);
    }

    if (proyecto.estado === 'finalizado') {
      throw new ValidationError('No se pueden crear tareas en un proyecto finalizado');
    }

    if (proyecto.estado === 'pausado') {
      throw new ValidationError('No se pueden crear tareas en un proyecto pausado');
    }

    const responsable = await this._loadUsuario(responsableId);
    if (!responsable) {
      throw new NotFoundError(`Responsable no encontrado: ${responsableId}`);
    }

    if (!responsable.activo) {
      throw new ValidationError(`El responsable ${responsableId} está inactivo y no puede ser asignado`);
    }

    if (!proyecto.integrantes.includes(responsableId)) {
      throw new ValidationError(`El responsable no pertenece al proyecto`);
    }

    const tarea = new Tarea({
      id: randomUUID(),
      proyectoId,
      titulo,
      descripcion,
      responsableId,
      prioridad,
      estado: 'pendiente',
      fechaLimite,
      createdAt: new Date().toISOString(),
    });

    const saved = await this.tareaRepository.save(tarea);

    await this.historialService.registrar({
      tareaId: saved.id,
      usuarioId: currentUser.id,
      accion: 'Creación',
      valorAnterior: null,
      valorNuevo: saved.toJSON(),
    });

    return saved;
  }

  async getTasks(query = {}, currentUser) {
    let tasks = await this.tareaRepository.getAll();

    if (!this._isAdmin(currentUser)) {
      tasks = tasks.filter((t) => t.responsableId === currentUser.id);
    }

    const { proyectoId, responsableId, estado, prioridad } = query;

    if (proyectoId) tasks = tasks.filter((t) => t.proyectoId === proyectoId);
    if (responsableId) tasks = tasks.filter((t) => t.responsableId === responsableId);
    if (estado) tasks = tasks.filter((t) => t.estado === estado);
    if (prioridad) tasks = tasks.filter((t) => t.prioridad === prioridad);

    const sortBy = query.sortBy || 'createdAt';
    const order = query.order === 'asc' ? 1 : -1;

    tasks.sort((a, b) => {
      const valA = a[sortBy] ?? '';
      const valB = b[sortBy] ?? '';
      if (valA < valB) return -1 * order;
      if (valA > valB) return 1 * order;
      return 0;
    });

    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(query.limit, 10) || 10));
    const total = tasks.length;
    const start = (page - 1) * limit;
    const data = tasks.slice(start, start + limit).map((t) => ({
      ...t.toJSON(),
      vencida: isVencida(t),
    }));

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async getResumen(currentUser) {
    if (!this._isAdmin(currentUser)) {
      throw new ForbiddenError('Solo admin o líder pueden acceder al resumen');
    }

    const tasks = await this.tareaRepository.getAll();
    const porEstado = {};
    const porResponsable = {};
    let vencidas = 0;
    let criticas = 0;

    for (const tarea of tasks) {
      porEstado[tarea.estado] = (porEstado[tarea.estado] || 0) + 1;
      porResponsable[tarea.responsableId] = (porResponsable[tarea.responsableId] || 0) + 1;
      if (isVencida(tarea)) vencidas += 1;
      if (tarea.prioridad === 'critica' && !ESTADOS_FINALES.includes(tarea.estado)) criticas += 1;
    }

    return { porEstado, vencidas, porResponsable, criticas, total: tasks.length };
  }

  async getTaskById(id, currentUser) {
    const tarea = await this.tareaRepository.getById(id);
    if (!tarea) {
      throw new NotFoundError(`Tarea no encontrada: ${id}`);
    }
    this._assertCanViewTask(tarea, currentUser);
    return { ...tarea.toJSON(), vencida: isVencida(tarea) };
  }

  async updateTask(id, data, currentUser) {
    const tarea = await this.tareaRepository.getById(id);
    if (!tarea) {
      throw new NotFoundError(`Tarea no encontrada: ${id}`);
    }

    const changedFields = Object.keys(data).filter((k) => data[k] !== undefined);
    await this._assertCanEdit(tarea, currentUser, changedFields);

    let cambioPrioridad = null;
    let cambioResponsable = null;
    let hayCambioDeInfo = false;

    if (data.prioridad !== undefined && data.prioridad !== tarea.prioridad) {
      if (!PRIORIDADES_VALIDAS.includes(data.prioridad)) {
        throw new ValidationError(`Prioridad no válida: ${data.prioridad}. Valores aceptados: ${PRIORIDADES_VALIDAS.join(', ')}`);
      }
      cambioPrioridad = { anterior: tarea.prioridad, nuevo: data.prioridad };
      tarea.prioridad = data.prioridad;
    }

    if (data.responsableId !== undefined && data.responsableId !== tarea.responsableId) {
      if (!this._isAdmin(currentUser)) {
        throw new ForbiddenError('Solo admin o líder pueden reasignar tareas');
      }
      const proyecto = await this._loadProyecto(tarea.proyectoId);
      const responsable = await this._loadUsuario(data.responsableId);
      if (!responsable) {
        throw new NotFoundError(`Responsable no encontrado: ${data.responsableId}`);
      }
      if (!proyecto.integrantes.includes(data.responsableId)) {
        throw new ValidationError('El responsable no pertenece al proyecto');
      }
      cambioResponsable = { anterior: tarea.responsableId, nuevo: data.responsableId };
      tarea.responsableId = data.responsableId;
    }

    if (data.titulo !== undefined) {
      tarea.titulo = data.titulo;
      hayCambioDeInfo = true;
    }
    if (data.descripcion !== undefined) {
      tarea.descripcion = data.descripcion;
      hayCambioDeInfo = true;
    }
    if (data.fechaLimite !== undefined) {
      tarea.fechaLimite = data.fechaLimite;
      hayCambioDeInfo = true;
    }

    const updated = await this.tareaRepository.update(tarea);

    if (cambioPrioridad) {
      await this.historialService.registrar({
        tareaId: id,
        usuarioId: currentUser.id,
        accion: 'cambio_prioridad',
        valorAnterior: cambioPrioridad.anterior,
        valorNuevo: cambioPrioridad.nuevo,
      });
    }

    if (cambioResponsable) {
      await this.historialService.registrar({
        tareaId: id,
        usuarioId: currentUser.id,
        accion: 'reasignacion',
        valorAnterior: cambioResponsable.anterior,
        valorNuevo: cambioResponsable.nuevo,
      });
    }

    if (hayCambioDeInfo) {
      await this.historialService.registrar({
        tareaId: id,
        usuarioId: currentUser.id,
        accion: 'edicion',
        valorAnterior: null,
        valorNuevo: updated.toJSON(),
      });
    }

    return { ...updated.toJSON(), vencida: isVencida(updated) };
  }

  async changeStatus(id, newStatus, currentUser) {
    if (newStatus === 'cancelada') {
      return await this.cancelTask(id, currentUser);
    }

    const tarea = await this.tareaRepository.getById(id);
    if (!tarea) {
      throw new NotFoundError(`Tarea no encontrada: ${id}`);
    }


    if (ESTADOS_FINALES.includes(tarea.estado)) {
      throw new ValidationError(`No se puede cambiar el estado de una tarea en estado: ${tarea.estado}`);
    }

    if (newStatus === 'finalizada' && !this._isAdmin(currentUser)) {
      throw new ForbiddenError('Solo admin o líder pueden finalizar tareas');
    }

    if (newStatus === 'en_progreso' || newStatus === 'bloqueada') {
      if (!this._isAdmin(currentUser) && tarea.responsableId !== currentUser.id) {
        throw new ForbiddenError('Solo el responsable o admin/líder pueden cambiar el estado');
      }
    }

    const proyecto = await this._loadProyecto(tarea.proyectoId);
    if (proyecto?.estado === 'finalizado') {
      throw new ValidationError('No se pueden modificar tareas de un proyecto finalizado');
    }

    const permitidos = TRANSICIONES_VALIDAS[tarea.estado] || [];
    if (!permitidos.includes(newStatus)) {
      const listaPermitidos = permitidos.length ? permitidos.join(', ') : 'ninguno';
      throw new ValidationError(
        `Transición no permitida: ${tarea.estado} -> ${newStatus}. Desde "${tarea.estado}" se puede pasar a: ${listaPermitidos}`,
      );
    }

    const estadoAnterior = tarea.estado;
    tarea.estado = newStatus;
    const updated = await this.tareaRepository.update(tarea);

    await this.historialService.registrar({
      tareaId: id,
      usuarioId: currentUser.id,
      accion: 'cambio_estado',
      valorAnterior: { estado: estadoAnterior },
      valorNuevo: { estado: newStatus },
    });

    return { ...updated.toJSON(), vencida: isVencida(updated) };
  }

  async cancelTask(id, currentUser) {
    const tarea = await this.tareaRepository.getById(id);
    if (!tarea) {
      throw new NotFoundError(`Tarea no encontrada: ${id}`);
    }

    if (!this._isAdmin(currentUser)) {
      throw new ForbiddenError('Solo admin o líder pueden cancelar tareas');
    }

    if (tarea.estado === 'cancelada') {
      throw new ValidationError('La tarea ya se encuentra cancelada');
    }

    if (tarea.estado === 'finalizada') {
      throw new ValidationError('No se puede cancelar una tarea que ya fue finalizada');
    }

    const estadoAnterior = tarea.estado;
    tarea.estado = 'cancelada';
    const updated = await this.tareaRepository.update(tarea);

    await this.historialService.registrar({
      tareaId: id,
      usuarioId: currentUser.id,
      accion: 'cancelacion',
      valorAnterior: { estado: estadoAnterior },
      valorNuevo: { estado: 'cancelada' },
    });

    return { ...updated.toJSON(), vencida: false };
  }

  async iniciar(id, currentUser) {
    return await this.changeStatus(id, 'en_progreso', currentUser);
  }

  async bloquear(id, currentUser) {
    return await this.changeStatus(id, 'bloqueada', currentUser);
  }

  async finalizar(id, currentUser) {
    return await this.changeStatus(id, 'finalizada', currentUser);
  }
}

export { PRIORIDADES_VALIDAS, isVencida };
