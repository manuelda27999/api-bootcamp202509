import santosData from "../data/santos.data.js";
import { Router } from "express";

export const routerSantos = Router();

const { chatData, messagesData, notificationsData } = santosData;

routerSantos.get("/", (req, res) => {
  res.json(
    "Esta es la API de Santos, añade /chats, /notifications o /messagesData en la ruta para ver los datos correspondientes."
  );
});

routerSantos.get("/chats", (req, res) => {
  res.json(chatData);
});

routerSantos.get("/notifications", (req, res) => {
  res.json(notificationsData);
});

routerSantos.get("/messages", (req, res) => {
  res.json(messagesData);
});
