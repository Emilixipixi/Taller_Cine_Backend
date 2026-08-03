import type { Request, Response } from "express";
import { prisma } from "../database/prisma.js";

function serializarPelicula(pelicula: {
  id: number;
  titulo: string;
  director: string;
  mimeType: string | null;
  foto: Uint8Array | null;
}) {
  return {
    id: pelicula.id,
    titulo: pelicula.titulo,
    director: pelicula.director,
    mimeType: pelicula.mimeType,
    foto: pelicula.foto ? Buffer.from(pelicula.foto).toString("base64") : null,
  };
}

export async function listar(_req: Request, res: Response): Promise<void> {
  try {
    const peliculas = await prisma.pelicula.findMany();
    res.status(200).json(peliculas.map(serializarPelicula));
  } catch (error) {
    res.status(500).send(`Error al listar peliculas: ${(error as Error).message}`);
  }
}

export async function crear(req: Request, res: Response): Promise<void> {
  try {
    const { titulo, director } = req.body;
    const archivo = req.file;

    if (!titulo || !director) {
      res.status(400).send("titulo y director son obligatorios");
      return;
    }

    const pelicula = await prisma.pelicula.create({
      data: {
        titulo,
        director,
        foto: archivo ? Buffer.from(archivo.buffer) : null,
        mimeType: archivo ? archivo.mimetype : null,
      },
    });

    res.status(200).json(serializarPelicula(pelicula));
  } catch (error) {
    res.status(500).send(`Error al crear pelicula: ${(error as Error).message}`);
  }
}

export async function editar(req: Request, res: Response): Promise<void> {
  try {
    const id = Number(req.params.id);
    const { titulo, director } = req.body;
    const archivo = req.file;

    const peliculaExistente = await prisma.pelicula.findUnique({ where: { id } });

    if (!peliculaExistente) {
      res.status(404).send(`Pelicula no encontrada con id: ${id}`);
      return;
    }

    const pelicula = await prisma.pelicula.update({
      where: { id },
      data: {
        titulo,
        director,
        foto: archivo ? Buffer.from(archivo.buffer) : peliculaExistente.foto,
        mimeType: archivo ? archivo.mimetype : peliculaExistente.mimeType,
      },
    });

    res.status(200).json(serializarPelicula(pelicula));
  } catch (error) {
    res.status(500).send(`Error al editar pelicula: ${(error as Error).message}`);
  }
}

export async function eliminar(req: Request, res: Response): Promise<void> {
  try {
    const id = Number(req.params.id);

    const peliculaExistente = await prisma.pelicula.findUnique({ where: { id } });

    if (!peliculaExistente) {
      res.status(404).send(`Pelicula no encontrada con id: ${id}`);
      return;
    }

    await prisma.pelicula.delete({ where: { id } });

    res.status(200).send("Pelicula eliminada correctamente");
  } catch (error) {
    res.status(500).send(`Error al eliminar pelicula: ${(error as Error).message}`);
  }
}