import { Router } from 'express';
import { taskController } from '../container.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validateTaskCreate, validateId } from '../middleware/validation.middleware.js';

const router = Router();

router.get('/resumen', authenticate, taskController.getResumen);
router.get('/', authenticate, taskController.getAll);
router.get('/:id/historial', authenticate, validateId, taskController.getHistory);
router.get('/:id', authenticate, validateId, taskController.getById);
router.post('/', authenticate, validateTaskCreate, taskController.create);
router.put('/:id', authenticate, validateId, taskController.update);
router.patch('/:id/iniciar', authenticate, validateId, taskController.iniciar);
router.patch('/:id/bloquear', authenticate, validateId, taskController.bloquear);
router.patch('/:id/cancelar', authenticate, validateId, taskController.cancel);
router.patch('/:id/finalizar', authenticate, validateId, taskController.finalize);

export default router;
