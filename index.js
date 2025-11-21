import express from "express";
import cors from "cors";
import { routerCristobal } from "./routes/cristobalRouter.js";
import { routerDaniel } from "./routes/danielRouter.js";
import { routerJavier } from "./routes/javierRouter.js";
import { routerMarc } from "./routes/marcRouter.js";
import { routerManuelda } from "./routes/manueldaRouter.js";
import { routerNatalia } from "./routes/nataliaRouter.js";
import { routerNuria } from "./routes/nuriaRouter.js";
import { routerOuissam } from "./routes/ouissamRouter.js";
import { routerPepi } from "./routes/pepiRouter.js";
import { routerRicardo } from "./routes/ricardoRouter.js";
import { routerSantos } from "./routes/santosRouter.js";

const api = express();
const port = 3000;

api.use(cors());

api.use(express.json());

api.get("/", (req, res) => {
  res.send(
    "Rutas disponibles: /cristobal, /daniel, /javier, /marc, /manuelda, /natalia, /nuria, /ouissam, /pepi, /ricardo, /santos"
  );
});

api.use("/cristobal", routerCristobal);
api.use("/daniel", routerDaniel);
api.use("/javier", routerJavier);
api.use("/marc", routerMarc);
api.use("/manuelda", routerManuelda);
api.use("/natalia", routerNatalia);
api.use("/nuria", routerNuria);
api.use("/ouissam", routerOuissam);
api.use("/pepi", routerPepi);
api.use("/ricardo", routerRicardo);
api.use("/santos", routerSantos);

// Start the server
api.listen(port, () => {
  console.log(`API server running on port ${port}`);
});
