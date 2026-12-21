interface Juego { titulo: string; precio: number }
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null && "titulo" in x && typeof x.titulo === "string" && "precio" in x && typeof x.precio === "number" && Number.isFinite(x.precio) && x.precio >= 0;
}
console.log(esJuego({ titulo: "Rally", precio: 0 }));
console.log(esJuego({ titulo: "Rally", precio: "0" }));
