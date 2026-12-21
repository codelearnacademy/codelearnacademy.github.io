const original = { titulo: "Rally", estudio: { nombre: "Pixel" } };
const copia = { ...original };
copia.estudio.nombre = "Arcade";
console.log(original.estudio.nombre, original === copia);
const profunda = structuredClone(original);
profunda.estudio.nombre = "Otro";
console.log(original.estudio.nombre, profunda.estudio.nombre);
