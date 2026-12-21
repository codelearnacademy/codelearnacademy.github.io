const juego = {
  titulo: "Prisma",
  estudio: { nombre: "Arcade" },
  resenias: [{ puntuacion: 4 }]
};
console.log(juego.estudio.nombre);
console.log(juego.resenias.length);
console.log(juego.resenias[0]?.puntuacion ?? 0);
