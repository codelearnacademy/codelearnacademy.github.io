class Juego {
  constructor(public titulo: string, public precio: number) {}
  etiqueta(): string { return this.titulo + " EUR " + this.precio; }
}
console.log(new Juego("Rally", 5).etiqueta());
console.log(new Juego("Prisma", 0).etiqueta());
