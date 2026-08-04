import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import peliculaRoutes from "./routes/pelicula.routes.js";
import { configurarSwagger } from "./swagger.js";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/auth/peliculas", peliculaRoutes);

configurarSwagger(app);

app.listen(PORT, () => {
  console.log(`Servidor Cine (Node) corriendo en http://localhost:${PORT}`);
  console.log(`Documentacion Swagger disponible en http://localhost:${PORT}/api-docs`);
});