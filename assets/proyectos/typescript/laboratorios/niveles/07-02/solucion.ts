const juego = { titulo: "Rally", precio: 10 };
const copia = { ...juego, titulo: "Prisma" };
console.log(juego.titulo, copia.titulo, copia.precio);
