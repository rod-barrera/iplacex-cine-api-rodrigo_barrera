export const Pelicula = (data) => {
  return {
    nombre: data.nombre,
    generos: data.generos,
    anioEstreno: data.anioEstreno
  };
};