interface Juego { id: number; titulo: string }
interface Pagina<T> { data: T[]; total: number; page: number }
function buscar<T extends { id: number }>(lista: T[], id: number): T | undefined {
  return lista.find(x => x.id === id);
}
const pagina: Pagina<Juego> = { data: [{ id: 2, titulo: "Prisma" }], total: 5, page: 2 };
const filtros: { [clave: string]: string } = { genero: "Carreras" };
console.log(buscar(pagina.data, 2)?.titulo);
console.log(pagina.total, pagina.page);
console.log(filtros["genero"]);
