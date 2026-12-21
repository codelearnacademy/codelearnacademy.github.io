class Juego {
  private valor = 0;
  get precio(): number { return this.valor; }
  set precio(nuevo: number) {
    if (!Number.isFinite(nuevo) || nuevo < 0) throw new Error("Precio invalido");
    this.valor = nuevo;
  }
}
const juego = new Juego();
juego.precio = 5;
console.log(juego.precio);
