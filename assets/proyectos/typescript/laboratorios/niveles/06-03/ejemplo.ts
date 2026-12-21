const precios = [0, 5, 10];
const dobles: number[] = [];
for (const p of precios) dobles.push(p * 2);
console.log(dobles.join(","));
console.log(precios.map((p) => p * 2).join(","));
console.log(precios.filter((p) => p <= 5).join(","));
