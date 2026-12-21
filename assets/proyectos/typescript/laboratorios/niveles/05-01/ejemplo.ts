function calcularPrecio(precio: number, cantidad: number): number {
  return precio * cantidad;
}
const total = calcularPrecio(19.99, 2);
console.log(total.toFixed(2));
