interface Resenia { id: number; puntuacion: number; }
function obtenerResenias(): Resenia[] { return [{ id: 1, puntuacion: 5 }]; }
const lista = obtenerResenias();
console.log(lista[0]?.puntuacion);
