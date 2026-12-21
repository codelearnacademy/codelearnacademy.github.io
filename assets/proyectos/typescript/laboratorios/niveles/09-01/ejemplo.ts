class Juego {
  constructor(public titulo: string, public precio: number) {}
  etiqueta(): string { return this.titulo + " EUR " + this.precio; }
}
const juego = new Juego("Rally", 5);
console.log(juego.etiqueta());
