import { NotFoundError, ValidationError, ForbiddenError } from '../errors/index.js';

export default class TaskController {
  constructor(taskService, historialService) {
    this.taskService = taskService;
    this.historialService = historialService;
    this.create = this.create.bind(this);
    this.getAll = this.getAll.bind(this);
    this.getResumen = this.getResumen.bind(this);
    this.getById = this.getById.bind(this);
    this.update = this.update.bind(this);
    this.iniciar = this.iniciar.bind(this);
    this.bloquear = this.bloquear.bind(this);
    this.cancel = this.cancel.bind(this);
    this.finalize = this.finalize.bind(this);
    this.getHistory = this.getHistory.bind(this);
  }

  async create(req, res) {
    try {
      const tarea = await this.taskService.createTask(req.body, req.user);
      return res.status(201).json(tarea);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async getAll(req, res) {
    try {
      const result = await this.taskService.getTasks(req.query, req.user);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async getResumen(req, res) {
    try {
      const resumen = await this.taskService.getResumen(req.user);
      return res.status(200).json(resumen);
    } catch (err) {
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async getById(req, res) {
    try {
      const tarea = await this.taskService.getTaskById(req.params.id, req.user);
      return res.status(200).json(tarea);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async update(req, res) {
    try {
      const tarea = await this.taskService.updateTask(req.params.id, req.body, req.user);
      return res.status(200).json(tarea);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async iniciar(req, res) {
    try {
      const tarea = await this.taskService.iniciar(req.params.id, req.user);
      return res.status(200).json(tarea);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async bloquear(req, res) {
    try {
      const tarea = await this.taskService.bloquear(req.params.id, req.user);
      return res.status(200).json(tarea);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async cancel(req, res) {
    try {
      const tarea = await this.taskService.cancelTask(req.params.id, req.user);
      return res.status(200).json(tarea);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async finalize(req, res) {
    try {
      const tarea = await this.taskService.finalizar(req.params.id, req.user);
      return res.status(200).json(tarea);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async getHistory(req, res) {
    try {
      await this.taskService.getTaskById(req.params.id, req.user);
      const historial = await this.historialService.getByTareaId(req.params.id);
      return res.status(200).json(historial);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ForbiddenError) return res.status(403).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}
