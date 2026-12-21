function etiqueta(titulo: string, genero?: string): string {
  return titulo + " - " + (genero ?? "Sin genero");
}
function total(precio: number, cantidad = 1): number { return precio * cantidad; }
console.log(etiqueta("Rally"));
console.log(total(5), total(5, 3));
