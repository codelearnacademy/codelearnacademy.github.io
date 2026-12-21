const juego = { titulo: "Rally", precio: 0 };
const texto = JSON.stringify(juego);
console.log(typeof texto, texto);
const recuperado: unknown = JSON.parse(texto);
console.log(typeof recuperado);
console.log(JSON.stringify({ precio: undefined, titulo: null }));
