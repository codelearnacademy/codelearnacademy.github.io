function precioFinal(precio: number, descuento = 0): number {
  return precio * (1 - descuento / 100);
}
console.log(precioFinal(10), precioFinal(10, 20));
