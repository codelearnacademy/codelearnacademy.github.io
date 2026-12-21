const original = { titulo: "Rally", estudio: { nombre: "Pixel" } };
const copia = { ...original, estudio: { ...original.estudio } };
copia.estudio.nombre = "Arcade";
console.log(original.estudio.nombre, copia.estudio.nombre);
