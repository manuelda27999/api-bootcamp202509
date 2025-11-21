import { Router } from "express";
import inventoryData from "../data/ouissam.data.js";

export const routerOuissam = Router();

const { hardware, software, licenses, servers } = inventoryData;

routerOuissam.get("/", (req, res) => {
  res.json(
    "Esta es la API de Ouissam, añade /hardware, /software, /licenses o /servers en la ruta para ver los datos."
  );
});

routerOuissam.get("/hardware", (req, res) => {
  res.json(hardware);
});

routerOuissam.get("/software", (req, res) => {
  res.json(software);
});

routerOuissam.get("/licenses", (req, res) => {
  res.json(licenses);
});

routerOuissam.get("/servers", (req, res) => {
  res.json(servers);
});

routerOuissam.get("/inventory", (req, res) => {
  res.json(inventoryData);
});
