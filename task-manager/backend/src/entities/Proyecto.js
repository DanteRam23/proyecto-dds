export default class Proyecto {
  constructor({
    id = '',
    codigo = '',
    nombre = '',
    descripcion = '',
    estado = 'activo',
    integrantes = [],
  } = {}) {
    this.id = id;
    this.codigo = codigo;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.estado = estado;
    this.integrantes = integrantes;
  }

  toJSON() {
    return {
      id: this.id,
      codigo: this.codigo,
      nombre: this.nombre,
      descripcion: this.descripcion,
      estado: this.estado,
      integrantes: this.integrantes,
    };
  }

  static fromJSON(data) {
    return new Proyecto(data);
  }
}
