import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import parqueoRouter from "./routes/parqueo.routes.js";
import usuarioRouter from "./routes/usuario.routes.js";
import loginRouter from "./routes/login.routes.js"

dotenv.config();
const NAME=process.env.SERVER_NAME;
const VERSION=process.env.SERVER_VERSION;
const DESCRIPTION=process.env.SERVER_DESCRIPTION;
const PORT=process.env.SERVER_PORT;

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json ({
    name: NAME,
    version: VERSION,
    description: DESCRIPTION,
    puerto: PORT
  });
});



app.use ("/api/parqueo",parqueoRouter);
app.use("/api/usuarios", usuarioRouter);
app.use("/api/login", loginRouter);

app.listen(PORT, () => {
  console.log(`${NAME} ${VERSION} Ejecutandose en http://localhost:${PORT}`);
});