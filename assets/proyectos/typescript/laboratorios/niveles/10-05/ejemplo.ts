interface Juego { readonly id: number; titulo: string; precio: number; genero: string; desarrolladora: string }
type CrearJuegoDto = Omit<Juego, "id">;
type CambiarJuegoDto = Partial<CrearJuegoDto>;
type ResumenJuego = Pick<Juego, "id" | "titulo">;
const alta: CrearJuegoDto = { titulo: "Rally", precio: 5, genero: "Aventura", desarrolladora: "Pixel" };
const cambio: CambiarJuegoDto = { precio: 0 };
const resumen: ResumenJuego = { id: 1, titulo: alta.titulo };
console.log(JSON.stringify(cambio));
console.log(resumen.id, resumen.titulo);
