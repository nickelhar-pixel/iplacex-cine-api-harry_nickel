

import { getDB } from "../common/db.js";
import { ObjectId } from "mongodb";

const actorCollection = "actor";
const peliculaCollection = "peliculas";

// Insertar actor
export const handleInsertActorRequest = async (req, res) => {
    try {
        const db = getDB();

        const {
            nombrePelicula,
            nombre,
            edad,
            estaRetirado,
            premios
        } = req.body;

        if (!nombrePelicula || !nombre || edad == null) {
            return res.status(400).json({
                mensaje: "Faltan datos del actor o de la película"
            });
        }

        const pelicula = await db.collection(peliculaCollection)
            .findOne({ nombre: nombrePelicula });

        if (!pelicula) {
            return res.status(404).json({
                mensaje: "La película indicada no existe"
            });
        }

        const resultado = await db.collection(actorCollection).insertOne({
            idPelicula: pelicula._id.toString(),
            nombre,
            edad: Number(edad),
            estaRetirado: estaRetirado === true,
            premios: Array.isArray(premios) ? premios : []
        });

        res.status(201).json({
            mensaje: "Actor creado correctamente",
            id: resultado.insertedId
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al crear actor",
            error: error.message
        });
    }
};

// Obtener todos los actores
export const handleGetActoresRequest = async (req, res) => {
    try {
        const db = getDB();

        const actores = await db.collection(actorCollection)
            .find()
            .toArray();

        res.status(200).json(actores);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener actores",
            error: error.message
        });
    }
};

// Obtener actor por ID
export const handleGetActorByIdRequest = async (req, res) => {
    try {
        const db = getDB();

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                mensaje: "ID de actor no válido"
            });
        }

        const actor = await db.collection(actorCollection)
            .findOne({ _id: new ObjectId(req.params.id) });

        if (!actor) {
            return res.status(404).json({
                mensaje: "Actor no encontrado"
            });
        }

        res.status(200).json(actor);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener actor",
            error: error.message
        });
    }
};

// Obtener actores por ID de película
export const handleGetActoresByPeliculaIdRequest = async (req, res) => {
    try {
        const db = getDB();

        const actores = await db.collection(actorCollection)
            .find({ idPelicula: req.params.id })
            .toArray();

        res.status(200).json(actores);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al buscar actores",
            error: error.message
        });
    }
};

// Actualizar película asociada al actor
export const handleUpdateActorRequest = async (req, res) => {
    try {
        const db = getDB();

        const { id } = req.params;
        const { idPelicula } = req.body;

        if (!ObjectId.isValid(id) || !ObjectId.isValid(idPelicula)) {
            return res.status(400).json({
                mensaje: "ID no válido"
            });
        }

        const pelicula = await db.collection(peliculaCollection)
            .findOne({ _id: new ObjectId(idPelicula) });

        if (!pelicula) {
            return res.status(404).json({
                mensaje: "Película no encontrada"
            });
        }

        const resultado = await db.collection(actorCollection).updateOne(
            { _id: new ObjectId(id) },
            {
                $set: {
                    idPelicula: pelicula._id.toString()
                }
            }
        );

        if (resultado.matchedCount === 0) {
            return res.status(404).json({
                mensaje: "Actor no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Actor actualizado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al actualizar actor",
            error: error.message
        });
    }
};

// Eliminar actor
export const handleDeleteActorRequest = async (req, res) => {
    try {
        const db = getDB();

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                mensaje: "ID de actor no válido"
            });
        }

        const resultado = await db.collection(actorCollection)
            .deleteOne({ _id: new ObjectId(req.params.id) });

        if (resultado.deletedCount === 0) {
            return res.status(404).json({
                mensaje: "Actor no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Actor eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al eliminar actor",
            error: error.message
        });
    }
};
