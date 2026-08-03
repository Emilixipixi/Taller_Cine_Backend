import type { Response, NextFunction } from "express";
import type { RequestConUsuario } from "./auth.middleware.js";

export function requireAuth(
  req: RequestConUsuario,
  res: Response,
  next: NextFunction
): void {
  if (!req.username) {
    res.status(403).send("Acceso denegado: se requiere autenticacion");
    return;
  }

  next();
}