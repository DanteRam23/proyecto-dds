import { NotFoundError, ValidationError } from '../errors/index.js';

export default class ProjectController {
  constructor(projectService) {
    this.projectService = projectService;
    this.create = this.create.bind(this);
    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.update = this.update.bind(this);
    this.addIntegrante = this.addIntegrante.bind(this);
    this.removeIntegrante = this.removeIntegrante.bind(this);
  }

  async create(req, res) {
    try {
      const proyecto = await this.projectService.createProject(req.body);
      return res.status(201).json(proyecto);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async getAll(req, res) {
    try {
      const proyectos = await this.projectService.getAllProjects();
      return res.status(200).json(proyectos);
    } catch (err) {
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async getById(req, res) {
    try {
      const proyecto = await this.projectService.getProjectById(req.params.id);
      return res.status(200).json(proyecto);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async update(req, res) {
    try {
      const proyecto = await this.projectService.updateProject(req.params.id, req.body);
      return res.status(200).json(proyecto);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async addIntegrante(req, res) {
    try {
      const proyecto = await this.projectService.addIntegrante(req.params.id, req.body.usuarioId);
      return res.status(200).json(proyecto);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async removeIntegrante(req, res) {
    try {
      const proyecto = await this.projectService.removeIntegrante(req.params.id, req.params.usuarioId);
      return res.status(200).json(proyecto);
    } catch (err) {
      if (err instanceof NotFoundError) return res.status(404).json({ error: err.message });
      if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}
