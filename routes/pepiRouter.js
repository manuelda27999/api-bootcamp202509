import dataPicture from "../data/pepi.data.js";
import { Router } from "express";

export const routerPepi = Router();

routerPepi.get("/", (req, res) => {
  res.json(
    "Esta es la API de Pepi, añade /pictures en la ruta para ver los datos."
  );
});

routerPepi.get("/pictures", (req, res) => {
  res.json(dataPicture);
});
