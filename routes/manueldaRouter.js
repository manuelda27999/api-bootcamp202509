import initialPosts from "../data/manuelda.data.js";
import { Router } from "express";

export const routerManuelda = Router();

routerManuelda.get("/", (req, res) => {
  res.json(
    "Esta es la API de Manuelda, añade /posts en la ruta para ver los datos."
  );
});

// Obtener todas las publicaciones
routerManuelda.get("/posts", (req, res) => {
  res.json(initialPosts);
});
