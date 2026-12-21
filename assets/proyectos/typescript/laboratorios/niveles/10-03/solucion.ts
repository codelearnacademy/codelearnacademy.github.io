interface Juego { id: number; titulo: string; precio: number }
type Alta = Omit<Juego, "id">;
const juego: Juego = { id: 1, titulo: "Rally", precio: 5 };
const alta: Alta = { titulo: juego.titulo, precio: juego.precio };
console.log(JSON.stringify(alta));
