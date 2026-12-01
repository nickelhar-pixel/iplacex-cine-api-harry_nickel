
import express from "express";

import {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest,
    handleUpdateActorRequest,
    handleDeleteActorRequest
} from "./actor.controller.js";

const router = express.Router();

// Registrar un actor
router.post("/", handleInsertActorRequest);

// Obtener todos los actores
router.get("/", handleGetActoresRequest);

// Obtener actores asociados a una película
router.get("/pelicula/:id", handleGetActoresByPeliculaIdRequest);

// Actualizar un actor
router.put("/:id", handleUpdateActorRequest);

// Eliminar un actor
router.delete("/:id", handleDeleteActorRequest);

// Obtener un actor por su ID
router.get("/:id", handleGetActorByIdRequest);

export default router;
