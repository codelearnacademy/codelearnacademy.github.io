const precios = [5, 10, 0];
console.log(precios.find((p) => p > 5));
console.log(precios.some((p) => p === 0), precios.every((p) => p >= 0));
console.log(precios.includes(5));
console.log(precios.slice(0, 2).join(","));
