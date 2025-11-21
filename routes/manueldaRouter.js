import initialPosts from "../data/manuelda.data.js";
import { Router } from "express";

export const routerManuelda = Router();

// Obtener todas las publicaciones
routerManuelda.get("/posts", (req, res) => {
  res.json(initialPosts);
});
