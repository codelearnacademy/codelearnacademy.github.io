const primero = setTimeout(() => console.log("Primero"), 0);
clearTimeout(primero);
setTimeout(() => console.log("Segundo"), 0);
console.log("Inicio");
