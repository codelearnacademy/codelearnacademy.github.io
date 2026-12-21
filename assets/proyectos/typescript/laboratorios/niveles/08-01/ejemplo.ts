interface Resenia {
  id: number;
  puntuacion: number;
}
function obtenerResenias(): Resenia[] {
  return [];
}
const lista = obtenerResenias();
console.log(lista.length);
