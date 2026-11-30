
import { getDB } from "../common/db.js";
import { ObjectId } from "mongodb";

const peliculaCollection = () => getDB().collection("peliculas");

// Agregar película
export const handleInsertPeliculaRequest = async (req, res) => {
    try {
        const { nombre, generos, anioEstreno } = req.body;

        if (!nombre || !Array.isArray(generos) || !Number.isInteger(anioEstreno)) {
            return res.status(400).json({ mensaje: "Datos de película inválidos" });
        }

        const Pelicula = { nombre, generos, anioEstreno };

        peliculaCollection().insertOne(Pelicula)
            .then(resultado => res.status(201).json({
                mensaje: "Película creada correctamente",
                id: resultado.insertedId
            }))
            .catch(error => res.status(500).json({ mensaje: error.message }));
    } catch (error) {
        res.status(500).json({ mensaje: "Error al crear película" });
    }
};

// Obtener todas las películas
export const handleGetPeliculasRequest = async (req, res) => {
    peliculaCollection().find().toArray()
        .then(peliculas => res.status(200).json(peliculas))
        .catch(error => res.status(500).json({ mensaje: error.message }));
};

// Obtener película por ID
export const handleGetPeliculaByIdRequest = async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);

        peliculaCollection().findOne({ _id: id })
            .then(pelicula => {
                if (!pelicula) {
                    return res.status(404).json({ mensaje: "Película no encontrada" });
                }
                res.status(200).json(pelicula);
            })
            .catch(error => res.status(500).json({ mensaje: error.message }));
    } catch {
        res.status(400).json({ mensaje: "ID mal formado" });
    }
};

// Actualizar película
export const handleUpdatePeliculaByIdRequest = async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);

        peliculaCollection().updateOne(
            { _id: id },
            { $set: req.body }
        )
            .then(resultado => {
                if (resultado.matchedCount === 0) {
                    return res.status(404).json({ mensaje: "Película no encontrada" });
                }
                res.status(200).json({ mensaje: "Película actualizada correctamente" });
            })
            .catch(error => res.status(500).json({ mensaje: error.message }));
    } catch {
        res.status(400).json({ mensaje: "ID mal formado" });
    }
};

// Eliminar película
export const handleDeletePeliculaByIdRequest = async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);

        peliculaCollection().deleteOne({ _id: id })
            .then(resultado => {
                if (resultado.deletedCount === 0) {
                    return res.status(404).json({ mensaje: "Película no encontrada" });
                }
                res.status(200).json({ mensaje: "Película eliminada correctamente" });
            })
            .catch(error => res.status(500).json({ mensaje: error.message }));
    } catch {
        res.status(400).json({ mensaje: "ID mal formado" });
    }
};
