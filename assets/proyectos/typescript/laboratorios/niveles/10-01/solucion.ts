function ultimo<T>(lista: T[]): T | undefined { return lista[lista.length - 1]; }
console.log(ultimo([2, 5]), ultimo<number>([]));
