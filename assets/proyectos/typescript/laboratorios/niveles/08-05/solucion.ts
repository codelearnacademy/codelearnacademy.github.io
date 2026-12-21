interface Juego { titulo: string; precio: number }
const recibido: unknown = { titulo: "Rally", precio: 5 };
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null
    && "titulo" in x && typeof x.titulo === "string"
    && "precio" in x && typeof x.precio === "number";
}
if (esJuego(recibido)) console.log(recibido.precio);
