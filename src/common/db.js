

import { setServers } from "node:dns";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;

const client = new MongoClient(uri);

let database;

export const connectDB = async () => {
  try {
    await client.connect();

    database = client.db(dbName);

    console.log("Conexión exitosa a MongoDB Atlas");

    return database;
  } catch (error) {
    console.error("Error al conectar con MongoDB Atlas:", error);
    throw error;
  }
};

export const getDB = () => {
  if (!database) {
    throw new Error("La base de datos no está conectada");
  }

  return database;
};
