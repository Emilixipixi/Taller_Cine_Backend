import type { Request, Response, NextFunction } from "express";
import { validarToken } from "../utils/jwt.util.js";
import { estaInvalidado } from "../utils/tokenBlacklist.service.js";

export interface RequestConUsuario extends Request {
  username?: string;
  rol?: string;
}

export function authMiddleware(
  req: RequestConUsuario,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    next();
    return;
  }

  const token = authHeader.substring(7);

  if (estaInvalidado(token)) {
    res.status(401).send("Acceso denegado: Sesion Cerrada");
    return;
  }

  const datosToken = validarToken(token);

  if (datosToken) {
    req.username = datosToken.sub;
    req.rol = datosToken.rol;
  }

  next();
}