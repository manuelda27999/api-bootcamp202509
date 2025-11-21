import dataArtist from "../data/nuria.data.js";
import { Router } from "express";

export const routerNuria = Router();

routerNuria.get("/", (req, res) => {
  res.json(
    "Esta es la API de Nuria, añade /artists en la ruta para ver los datos."
  );
});

routerNuria.get("/artists", (req, res) => {
  res.json(dataArtist);
});
