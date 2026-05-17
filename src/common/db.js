import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DATABASE || "cine-db";

if (!uri) {
  throw new Error("Falta configurar la variable de entorno MONGODB_URI");
}

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true
  }
});

let database = null;

export async function connectToDatabase() {
  try {
    if (database) {
      return database;
    }

    await client.connect();
    await client.db("admin").command({ ping: 1 });

    database = client.db(dbName);

    console.log(`Conexión exitosa a MongoDB Atlas - Base de datos: ${dbName}`);

    return database;
  } catch (error) {
    console.error("Error al conectar con MongoDB Atlas:", error.message);
    throw error;
  }
}

export function getDatabase() {
  if (!database) {
    throw new Error("La base de datos aún no está conectada");
  }

  return database;
}