import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../database/prisma.js";
import { generarToken } from "../utils/jwt.util.js";
import { invalidarToken } from "../utils/tokenBlacklist.service.js";

const RONDAS_SALT = 10;

export async function registrar(req: Request, res: Response): Promise<void> {
  try {
    const { username, password, rol } = req.body;

    if (!username || !password || !rol) {
      res.status(400).send("username, password y rol son obligatorios");
      return;
    }

    const passwordEncriptada = await bcrypt.hash(password, RONDAS_SALT);

    const usuarioGuardado = await prisma.usuario.create({
      data: {
        username,
        password: passwordEncriptada,
        rol,
      },
    });

    const { password: _omitida, ...usuarioSinPassword } = usuarioGuardado;

    res.status(200).json(usuarioSinPassword);
  } catch (error) {
    res.status(500).send(`Error al registrar usuario: ${(error as Error).message}`);
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { username, password } = req.body;

    const usuario = await prisma.usuario.findUnique({ where: { username } });

    if (!usuario) {
      res.status(401).send("Usuario o contraseña incorrectos");
      return;
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);

    if (!passwordValida) {
      res.status(401).send("Usuario o contraseña incorrectos");
      return;
    }

    const token = generarToken(usuario.username, usuario.rol);

    res.status(200).send(token);
  } catch (error) {
    res.status(500).send(`Error al iniciar sesion: ${(error as Error).message}`);
  }
}

export async function logout(req: Request, res: Response): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
      res.status(400).send("Token no proporcionado");
      return;
    }

    const token = authHeader.substring(7);
    invalidarToken(token);

    res.status(200).send("Sesion cerrada correctamente");
  } catch (error) {
    res.status(500).send(`Error al cerrar sesion: ${(error as Error).message}`);
  }
}