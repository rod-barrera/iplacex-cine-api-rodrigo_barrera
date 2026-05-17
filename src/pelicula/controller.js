import { ObjectId } from "mongodb";
import { getDatabase } from "../common/db.js";
import { Pelicula } from "./pelicula.js";

const peliculaCollectionName = "peliculas";

function getPeliculaCollection() {
  const db = getDatabase();
  return db.collection(peliculaCollectionName);
}

export async function handleInsertPeliculaRequest(req, res) {
  const peliculas = getPeliculaCollection();
  const pelicula = Pelicula(req.body);

  return peliculas
    .insertOne(pelicula)
    .then((result) => {
      res.status(201).json({
        mensaje: "Película agregada correctamente",
        id: result.insertedId
      });
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al agregar película",
        error: error.message
      });
    });
}

export async function handleGetPeliculasRequest(req, res) {
  const peliculas = getPeliculaCollection();

  return peliculas
    .find({})
    .toArray()
    .then((peliculasEncontradas) => {
      res.status(200).json(peliculasEncontradas);
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al obtener películas",
        error: error.message
      });
    });
}

export async function handleGetPeliculaByIdRequest(req, res) {
  const peliculas = getPeliculaCollection();
  const { id } = req.params;

  let objectId;

  try {
    if (!ObjectId.isValid(id)) {
      throw new Error("Id mal formado");
    }

    objectId = new ObjectId(id);
  } catch (error) {
    return res.status(400).json({
      mensaje: "Id mal formado"
    });
  }

  return peliculas
    .findOne({ _id: objectId })
    .then((pelicula) => {
      if (!pelicula) {
        return res.status(404).json({
          mensaje: "Película no encontrada"
        });
      }

      res.status(200).json(pelicula);
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al obtener película",
        error: error.message
      });
    });
}

export async function handleUpdatePeliculaByIdRequest(req, res) {
  const peliculas = getPeliculaCollection();
  const { id } = req.params;

  let objectId;

  try {
    if (!ObjectId.isValid(id)) {
      throw new Error("Id mal formado");
    }

    objectId = new ObjectId(id);
  } catch (error) {
    return res.status(400).json({
      mensaje: "Id mal formado"
    });
  }

  const pelicula = Pelicula(req.body);

  return peliculas
    .updateOne(
      { _id: objectId },
      { $set: pelicula }
    )
    .then((result) => {
      if (result.matchedCount === 0) {
        return res.status(404).json({
          mensaje: "Película no encontrada"
        });
      }

      res.status(200).json({
        mensaje: "Película actualizada correctamente"
      });
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al actualizar película",
        error: error.message
      });
    });
}

export async function handleDeletePeliculaByIdRequest(req, res) {
  const peliculas = getPeliculaCollection();
  const { id } = req.params;

  let objectId;

  try {
    if (!ObjectId.isValid(id)) {
      throw new Error("Id mal formado");
    }

    objectId = new ObjectId(id);
  } catch (error) {
    return res.status(400).json({
      mensaje: "Id mal formado"
    });
  }

  return peliculas
    .deleteOne({ _id: objectId })
    .then((result) => {
      if (result.deletedCount === 0) {
        return res.status(404).json({
          mensaje: "Película no encontrada"
        });
      }

      res.status(200).json({
        mensaje: "Película eliminada correctamente"
      });
    })
    .catch((error) => {
      res.status(500).json({
        mensaje: "Error al eliminar película",
        error: error.message
      });
    });
}