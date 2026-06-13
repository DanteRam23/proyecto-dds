export default class Tarea {
  constructor({
    id = '',
    proyectoId = '',
    titulo = '',
    descripcion = '',
    responsableId = '',
    prioridad = 'media',
    estado = 'pendiente',
    fechaLimite = null,
    createdAt = new Date().toISOString(),
  } = {}) {
    this.id = id;
    this.proyectoId = proyectoId;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.responsableId = responsableId;
    this.prioridad = prioridad;
    this.estado = estado;
    this.fechaLimite = fechaLimite;
    this.createdAt = createdAt;
  }

  toJSON() {
    return {
      id: this.id,
      proyectoId: this.proyectoId,
      titulo: this.titulo,
      descripcion: this.descripcion,
      responsableId: this.responsableId,
      prioridad: this.prioridad,
      estado: this.estado,
      fechaLimite: this.fechaLimite,
      createdAt: this.createdAt,
    };
  }

  static fromJSON(data) {
    return new Tarea(data);
  }
}
