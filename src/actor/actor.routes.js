

import express from "express";

import {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
} from "./actor.controller.js";

const router = express.Router();

// Registrar un actor
router.post("/", handleInsertActorRequest);

// Obtener todos los actores
router.get("/", handleGetActoresRequest);

// Obtener actores asociados a una película
router.get("/pelicula/:id", handleGetActoresByPeliculaIdRequest);

// Obtener un actor por su ID
router.get("/:id", handleGetActorByIdRequest);

export default router;
