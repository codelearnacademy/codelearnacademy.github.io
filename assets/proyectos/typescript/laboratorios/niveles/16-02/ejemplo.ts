interface Juego { id: number; titulo: string; precio: number; genero: string; desarrolladora: string }
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null && "id" in x && typeof x.id === "number" && Number.isSafeInteger(x.id) && x.id > 0 && "titulo" in x && typeof x.titulo === "string" && "precio" in x && typeof x.precio === "number" && Number.isFinite(x.precio) && x.precio >= 0 && "genero" in x && typeof x.genero === "string" && "desarrolladora" in x && typeof x.desarrolladora === "string";
}
const r = await fetch("http://127.0.0.1:8000/api/juegos/1");
if (!r.ok) throw new Error("HTTP " + r.status);
const dato: unknown = await r.json();
if (!esJuego(dato)) throw new Error("Contrato invalido");
console.log(dato.id, typeof dato.precio);
