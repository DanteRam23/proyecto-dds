import sequelize from './src/database/sequelize.js';
import './src/models/index.js';
import UsuarioModel from './src/models/Usuario.js';
import ProyectoModel from './src/models/Proyecto.js';
import TareaModel from './src/models/Tarea.js';
import HistorialTareaModel from './src/models/HistorialTarea.js';

const usuarios = [
  { id: 'usr-admin', nombre: 'Admin DDS', email: 'admin@dds.com', passwordHash: '$2b$10$0.FeB.RI/fsGcWABiL6d8u7HQXRqtjxRe6kwNCcMcCQlxuk/nD/QW', rol: 'admin', activo: true },
  { id: 'usr-lider', nombre: 'Líder Proyecto', email: 'lider@dds.com', passwordHash: '$2b$10$0.FeB.RI/fsGcWABiL6d8u7HQXRqtjxRe6kwNCcMcCQlxuk/nD/QW', rol: 'lider', activo: true },
  { id: 'usr-001', nombre: 'Mica Torres', email: 'mica@dds.com', passwordHash: '$2b$10$vwiKrBJGSTLGU2RxNTMBO.2v.bTXRAoSX481WXE29KXuEzyEzaCiG', rol: 'colaborador', activo: true },
  { id: 'usr-002', nombre: 'Juan Pérez', email: 'juan@dds.com', passwordHash: '$2b$10$vwiKrBJGSTLGU2RxNTMBO.2v.bTXRAoSX481WXE29KXuEzyEzaCiG', rol: 'colaborador', activo: true },
  { id: 'usr-003', nombre: 'Ana García', email: 'ana@dds.com', passwordHash: '$2b$10$vwiKrBJGSTLGU2RxNTMBO.2v.bTXRAoSX481WXE29KXuEzyEzaCiG', rol: 'colaborador', activo: true },
];
const proyectos = [
  { id: 'proy-001', codigo: 'DDS-API', nombre: 'Portal de alumnos', descripcion: 'Sistema interno de seguimiento académico', estado: 'activo', integrantes: ['usr-admin', 'usr-lider', 'usr-001', 'usr-002'] },
  { id: 'proy-002', codigo: 'DDS-WEB', nombre: 'Frontend Task Manager', descripcion: 'Interfaz React para gestión de tareas', estado: 'activo', integrantes: ['usr-lider', 'usr-001', 'usr-003'] },
  { id: 'proy-003', codigo: 'DDS-MOB', nombre: 'App móvil DDS', descripcion: 'Cliente móvil para consulta de tareas', estado: 'pausado', integrantes: ['usr-admin', 'usr-002', 'usr-003'] },
  { id: 'proy-004', codigo: 'DDS-LEG', nombre: 'Migración legacy', descripcion: 'Proyecto finalizado de migración de datos', estado: 'finalizado', integrantes: ['usr-admin', 'usr-lider'] },
];

const tareas = [
  { id: 'tar-1001', proyectoId: 'proy-001', titulo: 'Implementar login', descripcion: 'Crear endpoint y pantalla de login con JWT', responsableId: 'usr-001', prioridad: 'alta', estado: 'en_progreso', fechaLimite: '2026-06-21', createdAt: '2026-06-01T10:30:00.000Z' },
  { id: 'tar-1002', proyectoId: 'proy-001', titulo: 'Diseñar modelo de datos', descripcion: 'Definir entidades y relaciones del dominio', responsableId: 'usr-002', prioridad: 'media', estado: 'finalizada', fechaLimite: '2026-05-15', createdAt: '2026-05-01T09:00:00.000Z' },
  { id: 'tar-1003', proyectoId: 'proy-001', titulo: 'Configurar CORS', descripcion: 'Habilitar comunicación frontend-backend', responsableId: 'usr-lider', prioridad: 'baja', estado: 'pendiente', fechaLimite: '2026-06-30', createdAt: '2026-06-05T14:00:00.000Z' },
  { id: 'tar-1004', proyectoId: 'proy-001', titulo: 'Pruebas de integración', descripcion: 'Tests con Jest y Supertest', responsableId: 'usr-001', prioridad: 'critica', estado: 'finalizada', fechaLimite: '2026-06-10', createdAt: '2026-06-03T11:00:00.000Z' },
  { id: 'tar-1005', proyectoId: 'proy-002', titulo: 'Listado de tareas con filtros', descripcion: 'Tabla paginada con filtros combinables', responsableId: 'usr-001', prioridad: 'alta', estado: 'en_progreso', fechaLimite: '2026-06-25', createdAt: '2026-06-06T08:00:00.000Z' },
  { id: 'tar-1006', proyectoId: 'proy-002', titulo: 'Formulario alta/edición', descripcion: 'Pantalla transaccional de tareas', responsableId: 'usr-003', prioridad: 'media', estado: 'pendiente', fechaLimite: '2026-06-28', createdAt: '2026-06-07T10:00:00.000Z' },
  { id: 'tar-1007', proyectoId: 'proy-002', titulo: 'Panel resumen admin', descripcion: 'Dashboard con métricas agregadas', responsableId: 'usr-lider', prioridad: 'critica', estado: 'pendiente', fechaLimite: '2026-06-20', createdAt: '2026-06-08T09:30:00.000Z' },
  { id: 'tar-1008', proyectoId: 'proy-002', titulo: 'Rutas protegidas', descripcion: 'Implementar guards por rol en React Router', responsableId: 'usr-003', prioridad: 'alta', estado: 'cancelada', fechaLimite: '2026-06-15', createdAt: '2026-05-20T16:00:00.000Z' },
  { id: 'tar-1009', proyectoId: 'proy-003', titulo: 'Prototipo navegación', descripcion: 'Wireframes de pantallas principales', responsableId: 'usr-002', prioridad: 'baja', estado: 'en_progreso', fechaLimite: '2026-05-01', createdAt: '2026-04-10T12:00:00.000Z' },
  { id: 'tar-1010', proyectoId: 'proy-003', titulo: 'Integración API REST', descripcion: 'Consumir endpoints con Axios', responsableId: 'usr-003', prioridad: 'media', estado: 'pendiente', fechaLimite: '2026-07-01', createdAt: '2026-06-01T15:00:00.000Z' },
  { id: 'tar-1011', proyectoId: 'proy-003', titulo: 'Persistencia offline', descripcion: 'Cache local de tareas', responsableId: 'usr-002', prioridad: 'baja', estado: 'bloqueada', fechaLimite: '2026-06-05', createdAt: '2026-05-25T11:00:00.000Z' },
  { id: 'tar-1012', proyectoId: 'proy-004', titulo: 'Exportar datos históricos', descripcion: 'Migración completada del sistema anterior', responsableId: 'usr-admin', prioridad: 'media', estado: 'finalizada', fechaLimite: '2026-03-01', createdAt: '2026-02-01T10:00:00.000Z' },
  { id: 'tar-1013', proyectoId: 'proy-001', titulo: 'Documentar README', descripcion: 'Instrucciones de ejecución y endpoints', responsableId: 'usr-002', prioridad: 'media', estado: 'pendiente', fechaLimite: '2026-06-01', createdAt: '2026-05-28T13:00:00.000Z' },
  { id: 'tar-1014', proyectoId: 'proy-002', titulo: 'Historial de cambios UI', descripcion: 'Mostrar auditoría en detalle de tarea', responsableId: 'usr-001', prioridad: 'alta', estado: 'pendiente', fechaLimite: '2026-06-18', createdAt: '2026-06-09T07:00:00.000Z' },
  { id: 'tar-1015', proyectoId: 'proy-001', titulo: 'Validaciones de negocio', descripcion: 'Reglas de responsable, estado y prioridad en servicios', responsableId: 'usr-lider', prioridad: 'critica', estado: 'finalizada', fechaLimite: '2026-06-12', createdAt: '2026-06-02T08:30:00.000Z' },
];

const historial = [
  { id: '752ea00c-aa70-45dc-94af-dc1009df0506', tareaId: 'tar-1004', usuarioId: 'usr-admin', accion: 'edicion', fechaHora: '2026-06-12T21:17:21.543Z', valorAnterior: null, valorNuevo: { id: 'tar-1004', proyectoId: 'proy-001', titulo: 'Pruebas de integración', descripcion: 'Tests con Jest y Supertest', responsableId: 'usr-001', prioridad: 'critica', estado: 'bloqueada', fechaLimite: '2026-06-10', createdAt: '2026-06-03T11:00:00.000Z' } },
  { id: 'b6afd0be-eb65-4a35-9d1d-2110a4800468', tareaId: 'tar-1004', usuarioId: 'usr-admin', accion: 'cambio_estado', fechaHora: '2026-06-12T21:17:51.397Z', valorAnterior: { estado: 'bloqueada' }, valorNuevo: { estado: 'en_progreso' } },
  { id: '2e081589-b815-468b-9521-d296e7dec917', tareaId: 'tar-1004', usuarioId: 'usr-admin', accion: 'cambio_estado', fechaHora: '2026-06-12T21:18:02.693Z', valorAnterior: { estado: 'en_progreso' }, valorNuevo: { estado: 'bloqueada' } },
  { id: '864e03ea-d406-40b1-a33d-c3b6776509b8', tareaId: 'tar-1004', usuarioId: 'usr-admin', accion: 'cambio_estado', fechaHora: '2026-06-12T21:18:08.544Z', valorAnterior: { estado: 'bloqueada' }, valorNuevo: { estado: 'en_progreso' } },
  { id: '02e0e68d-f138-42f0-8d45-d1cbbd3da8ff', tareaId: 'tar-1004', usuarioId: 'usr-admin', accion: 'cambio_estado', fechaHora: '2026-06-12T21:18:09.660Z', valorAnterior: { estado: 'en_progreso' }, valorNuevo: { estado: 'finalizada' } },
  { id: '483575e5-9b1a-458f-a1f4-7b05d29efc5f', tareaId: 'tar-1015', usuarioId: 'usr-admin', accion: 'cambio_estado', fechaHora: '2026-06-12T21:18:19.590Z', valorAnterior: { estado: 'en_progreso' }, valorNuevo: { estado: 'finalizada' } },
];

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Tablas recreadas.');

    await UsuarioModel.bulkCreate(usuarios);
    console.log(`Insertados ${usuarios.length} usuarios.`);

    await ProyectoModel.bulkCreate(proyectos);
    console.log(`Insertados ${proyectos.length} proyectos.`);

    await TareaModel.bulkCreate(tareas);
    console.log(`Insertadas ${tareas.length} tareas.`);

    await HistorialTareaModel.bulkCreate(historial);
    console.log(`Insertados ${historial.length} registros de historial.`);

    console.log('Seed completado exitosamente.');
  } catch (err) {
    console.error('Error durante el seed:', err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

seed();
