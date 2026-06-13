import { Router } from 'express';
import { authController } from '../container.js';
import { validateAuthRegister, validateAuthLogin } from '../middleware/validation.middleware.js';

const router = Router();

router.post('/register', validateAuthRegister, authController.register);
router.post('/login', validateAuthLogin, authController.login);

export default router;
