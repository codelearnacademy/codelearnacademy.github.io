const precios = [10, 2, 2];
console.log([...precios].sort((a, b) => a - b).join(","));
console.log(precios.reduce((suma, p) => suma + p, 0));
console.log(new Set(precios).size);
const juegos = new Map([[1, "Rally"], [2, "Prisma"]]);
console.log(juegos.get(2));
