import { DataTypes } from 'sequelize';
import sequelize from '../database/sequelize.js';

const Tarea = sequelize.define('Tarea', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  proyectoId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '',
  },
  responsableId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  prioridad: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'media',
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'pendiente',
  },
  fechaLimite: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default Tarea;
