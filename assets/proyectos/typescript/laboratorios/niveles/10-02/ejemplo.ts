const juego = { titulo: "Rally", precio: 5 };
function leer<T, K extends keyof T>(objeto: T, clave: K): T[K] { return objeto[clave]; }
console.log(leer(juego, "titulo"), leer(juego, "precio"));
console.log(typeof juego.precio);
