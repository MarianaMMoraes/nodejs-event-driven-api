import { Router } from 'express';
import { AuthController } from '../controllers/authController.js';
import { AuthService } from '../services/authService.js';

const router = Router();
const authController = new AuthController(new AuthService());

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Autenticar usuário e gerar token JWT.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *             required:
 *               - username
 *               - password
 *     responses:
 *       200:
 *         description: Token JWT retornado com sucesso.
 *       400:
 *         description: Requisição inválida.
 *       401:
 *         description: Credenciais inválidas.
 */
router.post('/login', authController.login);

export default router;
