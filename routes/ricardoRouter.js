import { Router } from "express";
import projectsData from "../data/ricardo.data.js";

export const routerRicardo = Router();

const { proyectsUsers, projects } = projectsData;

routerRicardo.get("/", (req, res) => {
  res.json(
    "Esta es la API de Ricardo, añade /projects o /projects-users en la ruta para ver los datos."
  );
});

routerRicardo.get("/projects", (req, res) => {
  res.json(projects);
});

routerRicardo.get("/projects-users", (req, res) => {
  res.json(proyectsUsers);
});
