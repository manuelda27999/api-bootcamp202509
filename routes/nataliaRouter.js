import games from "../data/natalia.data.js";
import { Router } from "express";

export const routerNatalia = Router();

routerNatalia.get("/", (req, res) => {
  res.json(
    "Esta es la API de Natalia, añade /games en la ruta para ver los datos."
  );
});

routerNatalia.get("/games", (req, res) => {
  res.json(games);
});
