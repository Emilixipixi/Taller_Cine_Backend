import { Router } from "express";
import multer from "multer";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireAuth } from "../middlewares/requireAuth.middleware.js";
import { listar, crear, editar, eliminar } from "../controllers/pelicula.controller.js";

const upload = multer({ storage: multer.memoryStorage() });

const router = Router();

router.use(authMiddleware, requireAuth);

router.get("/", listar);
router.post("/", upload.single("foto"), crear);
router.put("/:id", upload.single("foto"), editar);
router.delete("/:id", eliminar);

export default router;