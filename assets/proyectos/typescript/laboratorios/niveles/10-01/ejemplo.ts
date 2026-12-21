function primero<T>(lista: T[]): T | undefined { return lista[0]; }
interface Caja<T> { valor: T }
const caja: Caja<number> = { valor: 5 };
console.log(primero(["Rally", "Prisma"]), primero([10, 20]), caja.valor);
