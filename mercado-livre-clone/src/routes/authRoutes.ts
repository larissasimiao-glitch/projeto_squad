import { Router } from 'express';
import AuthController from '../controllers/authController';
import { validateRegistration, validateLogin } from '../utils/validation';

const router = Router();
const authController = new AuthController();

// Rota para registro de usuário
router.post('/register', validateRegistration, authController.register);

// Rota para login de usuário
router.post('/login', validateLogin, authController.login);

// Rota para logout de usuário
router.post('/logout', authController.logout);

export default router;