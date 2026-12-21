function calcularDescuento(precio: number, porcentaje: number): number {
  return precio * (1 - porcentaje / 100);
}
console.log(calcularDescuento(20, 25));
