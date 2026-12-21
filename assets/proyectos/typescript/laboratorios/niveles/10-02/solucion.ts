function leer<T, K extends keyof T>(objeto: T, clave: K): T[K] { return objeto[clave]; }
const resenia = { id: 1, puntuacion: 5 };
console.log(leer(resenia, "puntuacion"));
