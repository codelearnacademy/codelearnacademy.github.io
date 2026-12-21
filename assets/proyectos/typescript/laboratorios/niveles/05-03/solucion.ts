function aplicar(n: number, operacion: (n: number) => number): number {
  return operacion(n);
}
const incrementar = (n: number): number => n + 1;
console.log(aplicar(8, incrementar));
