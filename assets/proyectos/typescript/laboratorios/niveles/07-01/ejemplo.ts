const juego = { titulo: "Rally", precio: 5, disponible: true, etiqueta() { return this.titulo + " EUR " + this.precio; } };
console.log(juego.titulo);
console.log(juego["precio"]);
console.log(juego.etiqueta());
