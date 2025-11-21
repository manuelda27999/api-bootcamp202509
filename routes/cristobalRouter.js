import animes from "../data/cristobal.data.js";
import { Router } from "express";

export const routerCristobal = Router();

routerCristobal.get("/", (req, res) => {
  res.json(
    "Esta es la API de Cristobal, añade /animes en la ruta para ver los datos."
  );
});

routerCristobal.get("/animes", (req, res) => {
  res.json(animes);
});
