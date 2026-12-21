const doble = (n: number): number => n * 2;
const triple = function (n: number): number { return n * 3; };
function aplicar(n: number, operacion: (n: number) => number): number {
  return operacion(n);
}
console.log(aplicar(5, doble), aplicar(5, triple));
