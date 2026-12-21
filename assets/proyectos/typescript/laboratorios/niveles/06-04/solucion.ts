const precios = [4, 8, 12];
const total = precios.reduce((suma, p) => suma + p, 0);
console.log(total, total / precios.length);
console.log(precios.join(","));
