/** Calcula el total sin modificar sus argumentos.
 * @param precio Precio unitario.
 * @param cantidad Unidades.
 * @returns Importe total.
 */
function calcularTotal(precio: number, cantidad: number): number { return precio * cantidad; }
console.log(calcularTotal(5, 3));
