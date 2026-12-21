const precios = [5, 10, 0];
precios.splice(1, 1, 7);
console.log(precios.join(","));
console.log(precios.includes(7), precios.every((p) => p >= 0));
