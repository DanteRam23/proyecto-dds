export default class HistorialTarea {
  constructor({
    id = '',
    tareaId = '',
    usuarioId = '',
    accion = '',
    fechaHora = new Date().toISOString(),
    valorAnterior = null,
    valorNuevo = null,
  } = {}) {
    this.id = id;
    this.tareaId = tareaId;
    this.usuarioId = usuarioId;
    this.accion = accion;
    this.fechaHora = fechaHora;
    this.valorAnterior = valorAnterior;
    this.valorNuevo = valorNuevo;
  }

  toJSON() {
    return {
      id: this.id,
      tareaId: this.tareaId,
      usuarioId: this.usuarioId,
      accion: this.accion,
      fechaHora: this.fechaHora,
      valorAnterior: this.valorAnterior,
      valorNuevo: this.valorNuevo,
    };
  }

  static fromJSON(data) {
    return new HistorialTarea(data);
  }
}
