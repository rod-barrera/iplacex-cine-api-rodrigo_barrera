import { ObjectId } from "mongodb";
import { getDatabase } from "../common/db.js";
import { Actor } from "./actor.js";

const actorCollectionName = "actores";
const peliculaCollectionName = "peliculas";

function getActorCollection() {
  const db = getDatabase();
  return db.collection(actorCollectionName);
}

function getPeliculaCollection() {
  const db = getDatabase();
  return db.collection(peliculaCollectionName);
}

export async function handleInsertActorRequest(req, res) {
  const actores = getActorCollection();
  const peliculas = getPeliculaCollection();
  const actor = Actor(req.body);

  let peliculaObjectId;

  try {
    if (!ObjectId.isValid(actor.idPelicula)) {
      throw new Error("Id de película mal formado");
    }

    peliculaObjectId = new ObjectId(actor.idPelicula);
  } catch (error) {
    return res.status(400).json({
      mensaje: "Id de película mal formado"
    });
  }

  return peliculas
    .findOne({ _id: peliculaObjectId })
    .then((pelicula) => {
      if (!pelicula) {
        return res.status(404).json({
          mensaje: "La película asociada no existe"
        });
      }

      return actores.insertOne(actor).then((result) => {
        res.status(201).json({
          mensaje: "Actor agregado correctamente",
          id: result.insertedId
        });
      });
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al agregar actor",
        error: error.message
      });
    });
}

export async function handleGetActoresRequest(req, res) {
  const actores = getActorCollection();

  return actores
    .find({})
    .toArray()
    .then((actoresEncontrados) => {
      res.status(200).json(actoresEncontrados);
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al obtener actores",
        error: error.message
      });
    });
}

export async function handleGetActorByIdRequest(req, res) {
  const actores = getActorCollection();
  const { id } = req.params;

  let actorObjectId;

  try {
    if (!ObjectId.isValid(id)) {
      throw new Error("Id mal formado");
    }

    actorObjectId = new ObjectId(id);
  } catch (error) {
    return res.status(400).json({
      mensaje: "Id mal formado"
    });
  }

  return actores
    .findOne({ _id: actorObjectId })
    .then((actor) => {
      if (!actor) {
        return res.status(404).json({
          mensaje: "Actor no encontrado"
        });
      }

      res.status(200).json(actor);
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al obtener actor",
        error: error.message
      });
    });
}

export async function handleGetActoresByPeliculaRequest(req, res) {
  const actores = getActorCollection();
  const { id } = req.params;

  let peliculaObjectId;

  try {
    if (!ObjectId.isValid(id)) {
      throw new Error("Id de película mal formado");
    }

    peliculaObjectId = new ObjectId(id);
  } catch (error) {
    return res.status(400).json({
      mensaje: "Id de película mal formado"
    });
  }

  return actores
    .find({ idPelicula: peliculaObjectId.toString() })
    .toArray()
    .then((actoresEncontrados) => {
      res.status(200).json(actoresEncontrados);
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al obtener actores por película",
        error: error.message
      });
    });
}