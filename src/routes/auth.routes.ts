import { Router } from "express";
import { registrar, login, logout } from "../controllers/auth.controller.js";

const router = Router();

/**
 * @swagger
 * /auth/registrar:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Autenticacion]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *               - rol
 *             properties:
 *               username:
 *                 type: string
 *                 example: emilio
 *               password:
 *                 type: string
 *                 example: 123456
 *               rol:
 *                 type: string
 *                 example: ADMIN
 *     responses:
 *       200:
 *         description: Usuario registrado correctamente
 *       400:
 *         description: Faltan campos obligatorios
 */
router.post("/registrar", registrar);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesion y obtener un token JWT
 *     tags: [Autenticacion]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: emilio
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login exitoso. Devuelve el token JWT en texto plano.
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *       401:
 *         description: Usuario o contraseña incorrectos
 */
router.post("/login", login);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Cerrar sesion e invalidar el token actual
 *     tags: [Autenticacion]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sesion cerrada correctamente
 *       400:
 *         description: Token no proporcionado
 */
router.post("/logout", logout);

export default router;