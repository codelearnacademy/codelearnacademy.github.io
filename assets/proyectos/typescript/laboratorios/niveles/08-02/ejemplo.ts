interface Juego { readonly id: number; titulo: string; descripcion?: string; }
const original = { id: 1, titulo: "Rally", extra: true };
const lectura: Juego = original;
original.id = 2;
console.log(lectura.id, lectura.descripcion ?? "Sin descripcion");
