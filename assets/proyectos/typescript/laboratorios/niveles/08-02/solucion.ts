interface Juego { readonly id: number; titulo: string; descripcion?: string; }
const juego: Juego = { id: 1, titulo: "Rally", descripcion: "Carreras" };
console.log(juego.descripcion?.length ?? 0);
