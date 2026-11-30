
import { ObjectId } from "mongodb";

export const Pelicula = {
    _id: new ObjectId(),
    nombre: "",
    generos: [],
    anioEstreno: 0
};
