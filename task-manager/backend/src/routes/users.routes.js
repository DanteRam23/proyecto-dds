import { Router } from 'express';
import { userController } from '../container.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { checkRole } from '../middleware/role.middleware.js';
import { validateId } from '../middleware/validation.middleware.js';

const router = Router();

router.get('/', authenticate, checkRole('admin', 'lider'), userController.getAll);
router.get('/:id', authenticate, validateId, userController.getById);

export default router;
