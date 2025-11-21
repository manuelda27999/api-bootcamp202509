import dataGallery from "../data/javier.data.js";
import { Router } from "express";

export const routerJavier = Router();

routerJavier.get("/", (req, res) => {
  res.json(
    "Esta es la API de Javier, añade /gallery en la ruta para ver los datos."
  );
});

routerJavier.get("/gallery", (req, res) => {
  res.json(dataGallery);
});
