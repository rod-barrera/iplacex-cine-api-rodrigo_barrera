# API REST Express para administración de películas favoritas de empleados de IPLACEX

API REST desarrollada con Node.js, Express y MongoDB Driver para administrar películas y actores favoritos de empleados de IPLACEX.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Driver
- MongoDB Atlas
- CORS
- Render

## Base de datos

Base de datos utilizada:

```text
cine-db
```

Colecciones utilizadas:

```text
peliculas
actores
```

## Variables de entorno

El proyecto utiliza variables de entorno para evitar exponer credenciales dentro del código fuente.

```text
MONGODB_URI
MONGODB_DATABASE
PORT
```

## Ejecución local

Para instalar las dependencias del proyecto:

```bash
npm install
```

Para ejecutar el servidor:

```bash
npm start
```

## Endpoints principales

Ruta base:

```text
GET /
```

Películas:

```text
POST /api/pelicula
GET /api/peliculas
GET /api/pelicula/:id
PUT /api/pelicula/:id
DELETE /api/pelicula/:id
```

Actores:

```text
POST /api/actor
GET /api/actores
GET /api/actor/:id
GET /api/pelicula/:id/actores
```

## Despliegue

Proyecto preparado para desplegarse en Render como Web Service utilizando Node.js.

Configuración sugerida en Render:

```text
Runtime: Node
Build Command: npm install
Start Command: npm start
```

## Autor

Rodrigo Barrera