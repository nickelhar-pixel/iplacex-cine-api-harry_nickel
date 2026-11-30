
import express from "express";

import {
  handleInsertPeliculaRequest,
  handleGetPeliculasRequest,
  handleGetPeliculaByIdRequest,
  handleUpdatePeliculaByIdRequest,
  handleDeletePeliculaByIdRequest
} from "./pelicula.controller.js";

const router = express.Router();

// Registrar una película
router.post("/", handleInsertPeliculaRequest);

// Obtener todas las películas
router.get("/", handleGetPeliculasRequest);

// Obtener una película por ID
router.get("/:id", handleGetPeliculaByIdRequest);

// Actualizar una película
router.put("/:id", handleUpdatePeliculaByIdRequest);

// Eliminar una película
router.delete("/:id", handleDeletePeliculaByIdRequest);

export default router;
