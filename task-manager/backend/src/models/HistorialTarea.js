import { DataTypes } from 'sequelize';
import sequelize from '../database/sequelize.js';

const HistorialTarea = sequelize.define('HistorialTarea', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  tareaId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  usuarioId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  accion: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  fechaHora: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  valorAnterior: {
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      const raw = this.getDataValue('valorAnterior');
      if (!raw) return null;
      try {
        return JSON.parse(raw);
      } catch {
        return raw;
      }
    },
    set(value) {
      this.setDataValue('valorAnterior', value ? JSON.stringify(value) : null);
    },
  },
  valorNuevo: {
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      const raw = this.getDataValue('valorNuevo');
      if (!raw) return null;
      try {
        return JSON.parse(raw);
      } catch {
        return raw;
      }
    },
    set(value) {
      this.setDataValue('valorNuevo', value ? JSON.stringify(value) : null);
    },
  },
});

export default HistorialTarea;
