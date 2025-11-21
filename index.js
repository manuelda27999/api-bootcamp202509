import express from "express";
import cors from "cors";
import { routerManuelda } from "./routes/manueldaRouter.js";

const api = express();
const port = 3000;

api.use(cors());

api.use(express.json());

api.get("/", (req, res) => {
  res.send("Everything looks fine");
});

api.use("/manuelda", routerManuelda);

// Start the server
api.listen(port, () => {
  console.log(`API server running on port ${port}`);
});
