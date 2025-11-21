import users from "../data/marc.data.js";
import { Router } from "express";

export const routerMarc = Router();

routerMarc.get("/", (req, res) => {
  res.json(
    "Esta es la API de Marc, añade /users en la ruta para ver los datos."
  );
});

routerMarc.get("/users", (req, res) => {
  res.json(users);
});
