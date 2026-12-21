const juego = { titulo: "Rally", precio: 10 };
const { titulo } = juego;
const oferta = { ...juego, precio: 5 };
console.log(titulo, juego.precio, oferta.precio);
