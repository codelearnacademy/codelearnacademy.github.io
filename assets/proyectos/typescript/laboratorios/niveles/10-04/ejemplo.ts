interface Juego { id: number; titulo: string }
interface Pagina<T> { data: T[]; total: number; page: number }
function buscar<T extends { id: number }>(lista: T[], id: number): T | undefined {
  return lista.find(x => x.id === id);
}
const pagina: Pagina<Juego> = { data: [{ id: 1, titulo: "Rally" }], total: 3, page: 1 };
const cabeceras: Record<string, string> = { Accept: "application/json" };
const filtros: { [clave: string]: string } = { genero: "Aventura" };
console.log(buscar(pagina.data, 1)?.titulo);
console.log(pagina.total, pagina.page);
console.log(cabeceras["Accept"], filtros["genero"]);
