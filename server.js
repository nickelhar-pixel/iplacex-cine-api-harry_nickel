
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./src/common/db.js";
import peliculaRoutes from "./src/pelicula/pelicula.routes.js";
import actorRoutes from "./src/actor/actor.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Bienvenido al cine Iplacex");
});

app.use("/api/pelicula", peliculaRoutes);
app.use("/api/actor", actorRoutes);

// Conectar a MongoDB antes de iniciar el servidor
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
  }
};

startServer();
