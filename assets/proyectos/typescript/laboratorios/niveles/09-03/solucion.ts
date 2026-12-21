interface Etiquetable { etiqueta(): string }
class Catalogo {
  constructor(private juego: Etiquetable) {}
  mostrar(): string { return this.juego.etiqueta(); }
}
const juego: Etiquetable = { etiqueta: () => "Rally" };
console.log(new Catalogo(juego).mostrar());
