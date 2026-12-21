interface Etiquetable { etiqueta(): string }
abstract class Producto implements Etiquetable {
  constructor(protected titulo: string) {}
  abstract etiqueta(): string;
}
class Juego extends Producto {
  override etiqueta(): string { return "Juego: " + this.titulo; }
}
function mostrar(x: Etiquetable): void { console.log(x.etiqueta()); }
mostrar(new Juego("Rally"));
