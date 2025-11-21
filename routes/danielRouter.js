import mangas from "../data/daniel.data.js";
import { Router } from "express";

export const routerDaniel = Router();

routerDaniel.get("/", (req, res) => {
  res.json(
    "Esta es la API de Daniel, añade /mangas en la ruta para ver los datos."
  );
});

routerDaniel.get("/mangas", (req, res) => {
  res.json(mangas);
});
