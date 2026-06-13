import { DataTypes } from 'sequelize';
import sequelize from '../database/sequelize.js';

const Proyecto = sequelize.define('Proyecto', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  codigo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '',
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'activo',
  },
  integrantes: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '[]',
    get() {
      const raw = this.getDataValue('integrantes');
      if (!raw) return [];
      try {
        return JSON.parse(raw);
      } catch {
        return [];
      }
    },
    set(value) {
      this.setDataValue('integrantes', JSON.stringify(value));
    },
  },
});

export default Proyecto;
