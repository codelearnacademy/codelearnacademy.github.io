const precios: number[] = [5, 10, 0];
precios.shift();
for (const precio of precios) { console.log(precio); }
console.log(precios.length);
