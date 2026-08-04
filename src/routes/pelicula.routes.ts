import { Router } from "express";
import multer from "multer";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireAuth } from "../middlewares/requireAuth.middleware.js";
import { listar, crear, editar, eliminar } from "../controllers/pelicula.controller.js";

const upload = multer({ storage: multer.memoryStorage() });

const router = Router();

router.use(authMiddleware, requireAuth);

/**
 * @swagger
 * /auth/peliculas:
 *   get:
 *     summary: Listar todas las peliculas
 *     tags: [Peliculas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de peliculas obtenida correctamente
 *       403:
 *         description: No autenticado
 */
router.get("/", listar);

/**
 * @swagger
 * /auth/peliculas:
 *   post:
 *     summary: Crear una nueva pelicula
 *     tags: [Peliculas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               director:
 *                 type: string
 *               foto:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Pelicula creada correctamente
 *       400:
 *         description: Faltan campos obligatorios
 */
router.post("/", upload.single("foto"), crear);

/**
 * @swagger
 * /auth/peliculas/{id}:
 *   put:
 *     summary: Editar una pelicula existente
 *     tags: [Peliculas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la pelicula a editar
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               director:
 *                 type: string
 *               foto:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Pelicula editada correctamente
 *       404:
 *         description: Pelicula no encontrada
 */
router.put("/:id", upload.single("foto"), editar);

/**
 * @swagger
 * /auth/peliculas/{id}:
 *   delete:
 *     summary: Eliminar una pelicula
 *     tags: [Peliculas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la pelicula a eliminar
 *     responses:
 *       200:
 *         description: Pelicula eliminada correctamente
 *       404:
 *         description: Pelicula no encontrada
 */
router.delete("/:id", eliminar);

export default router;