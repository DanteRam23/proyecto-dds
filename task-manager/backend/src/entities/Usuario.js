export default class Usuario {
  constructor({
    id = '',
    nombre = '',
    email = '',
    passwordHash = '',
    rol = 'colaborador',
    activo = true,
  } = {}) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.passwordHash = passwordHash;
    this.rol = rol;
    this.activo = activo;
  }

  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      email: this.email,
      passwordHash: this.passwordHash,
      rol: this.rol,
      activo: this.activo,
    };
  }

  toPublicJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      email: this.email,
      rol: this.rol,
      activo: this.activo,
    };
  }

  static fromJSON(data) {
    return new Usuario(data);
  }
}
