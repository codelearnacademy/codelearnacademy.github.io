interface Juego { readonly id: number; titulo: string; precio: number; genero: string; desarrolladora: string }
type CrearJuegoDto = Omit<Juego, "id">;
type CambiarJuegoDto = Partial<CrearJuegoDto>;
type ResumenJuego = Pick<Juego, "id" | "titulo">;
const alta: CrearJuegoDto = { titulo: "Prisma", precio: 4, genero: "Aventura", desarrolladora: "Pixel" };
const cambio: CambiarJuegoDto = { genero: "Carreras" };
const resumen: ResumenJuego = { id: 2, titulo: alta.titulo };
console.log(JSON.stringify(cambio));
console.log(resumen.id, resumen.titulo);
