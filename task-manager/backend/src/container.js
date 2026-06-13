import './models/index.js';

import UsuarioRepository from './repositories/UsuarioRepository.js';
import ProyectoRepository from './repositories/ProyectoRepository.js';
import TareaRepository from './repositories/TareaRepository.js';
import HistorialTareaRepository from './repositories/HistorialTareaRepository.js';

import AuthService from './services/AuthService.js';
import UserService from './services/UserService.js';
import ProjectService from './services/ProjectService.js';
import TaskService from './services/TaskService.js';
import HistorialService from './services/HistorialService.js';

import AuthController from './controllers/AuthController.js';
import UserController from './controllers/UserController.js';
import ProjectController from './controllers/ProjectController.js';
import TaskController from './controllers/TaskController.js';

const usuarioRepository = new UsuarioRepository();
const proyectoRepository = new ProyectoRepository();
const tareaRepository = new TareaRepository();
const historialTareaRepository = new HistorialTareaRepository();

const historialService = new HistorialService(historialTareaRepository);
const authService = new AuthService(usuarioRepository);
const userService = new UserService(usuarioRepository);
const projectService = new ProjectService(proyectoRepository, usuarioRepository);
const taskService = new TaskService(tareaRepository, proyectoRepository, usuarioRepository, historialService);

const authController = new AuthController(authService);
const userController = new UserController(userService);
const projectController = new ProjectController(projectService);
const taskController = new TaskController(taskService, historialService);

export {
  authController,
  userController,
  projectController,
  taskController,
};
