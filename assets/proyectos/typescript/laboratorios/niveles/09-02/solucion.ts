class Stock {
  private unidades = 2;
  get cantidad(): number { return this.unidades; }
  vender(): boolean {
    if (this.unidades === 0) return false;
    this.unidades--; return true;
  }
}
const stock = new Stock();
console.log(stock.vender(), stock.vender(), stock.vender(), stock.cantidad);
