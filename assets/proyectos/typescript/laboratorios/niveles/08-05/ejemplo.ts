interface Juego { titulo: string; precio: number }
const recibido: unknown = { titulo: "Rally", precio: "5" };
const supuesto = recibido as Juego;
console.log(typeof supuesto.precio);
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null
    && "titulo" in x && typeof x.titulo === "string"
    && "precio" in x && typeof x.precio === "number";
}
console.log(esJuego(recibido));
