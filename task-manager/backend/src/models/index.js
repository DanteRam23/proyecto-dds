import Usuario from './Usuario.js';
import Proyecto from './Proyecto.js';
import Tarea from './Tarea.js';
import HistorialTarea from './HistorialTarea.js';

Proyecto.hasMany(Tarea, { foreignKey: 'proyectoId', sourceKey: 'id' });
Tarea.belongsTo(Proyecto, { foreignKey: 'proyectoId', targetKey: 'id' });

Usuario.hasMany(Tarea, { foreignKey: 'responsableId', sourceKey: 'id' });
Tarea.belongsTo(Usuario, { foreignKey: 'responsableId', targetKey: 'id' });

Tarea.hasMany(HistorialTarea, { foreignKey: 'tareaId', sourceKey: 'id' });
HistorialTarea.belongsTo(Tarea, { foreignKey: 'tareaId', targetKey: 'id' });

Usuario.hasMany(HistorialTarea, { foreignKey: 'usuarioId', sourceKey: 'id' });
HistorialTarea.belongsTo(Usuario, { foreignKey: 'usuarioId', targetKey: 'id' });

export { Usuario, Proyecto, Tarea, HistorialTarea };
