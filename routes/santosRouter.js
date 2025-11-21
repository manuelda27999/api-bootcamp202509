import santosData from "../data/santos.data.js";
import { Router } from "express";

export const routerSantos = Router();

const { allChats, messages, notifications } = santosData;

routerSantos.get("/", (req, res) => {
  res.json(
    "Esta es la API de Santos, añade /chats, /notifications o /messages en la ruta para ver los datos correspondientes."
  );
});

routerSantos.get("/chats", (req, res) => {
  res.json(allChats);
});

routerSantos.get("/notifications", (req, res) => {
  res.json(notifications);
});

routerSantos.get("/messages", (req, res) => {
  res.json(messages);
});
