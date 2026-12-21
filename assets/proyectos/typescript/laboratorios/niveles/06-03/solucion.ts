const precios = [0, 5, 10];
const ofertas = precios.filter((p) => p > 0).map((p) => p * 0.8);
console.log(ofertas.join(","));
