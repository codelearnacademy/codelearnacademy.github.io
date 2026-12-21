const juego = {
  titulo: "Rally",
  estudio: { nombre: "Pixel" },
  resenias: [{ puntuacion: 5 }, { puntuacion: 3 }]
};
console.log(juego.estudio.nombre);
console.log(juego.resenias.length);
console.log(juego.resenias[0]?.puntuacion ?? 0);
