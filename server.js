import express from "express";
import cors from "cors";
import { connectToDatabase } from "./src/common/db.js";
import peliculaRoutes from "./src/pelicula/routes.js";
import actorRoutes from "./src/actor/routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta por defecto
app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "Bienvenido al cine Iplacex"
  });
});

// Rutas personalizadas con prefijo /api
app.use("/api", peliculaRoutes);
app.use("/api", actorRoutes);

// Levantar servidor solo si MongoDB conecta correctamente
connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor Express ejecutándose en el puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exit(1);
  });