interface Juego { id: number; titulo: string; precio: number }
type Alta = Omit<Juego, "id">;
type Cambio = Partial<Pick<Juego, "precio">>;
const alta: Alta = { titulo: "Rally", precio: 5 };
const cambio: Cambio = { precio: 0 };
const mensajes: Record<"carga" | "error", string> = { carga: "Cargando", error: "Fallo" };
console.log(alta.titulo, cambio.precio, mensajes.carga);
