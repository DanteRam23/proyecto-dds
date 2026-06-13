import { Router } from 'express';
import { projectController } from '../container.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { checkRole } from '../middleware/role.middleware.js';
import { validateProjectCreate, validateId } from '../middleware/validation.middleware.js';

const router = Router();

router.get('/', authenticate, projectController.getAll);
router.post('/', authenticate, checkRole('admin', 'lider'), validateProjectCreate, projectController.create);
router.get('/:id', authenticate, validateId, projectController.getById);
router.put('/:id', authenticate, checkRole('admin', 'lider'), validateId, projectController.update);

export default router;

router.post('/:id/integrantes', authenticate, checkRole('admin', 'lider'), projectController.addIntegrante);
router.delete('/:id/integrantes/:usuarioId', authenticate, checkRole('admin', 'lider'), projectController.removeIntegrante);
