const precio: number | null = 0;
const etiqueta = precio === 0 ? "Gratis" : "De pago";
console.log(etiqueta, precio ?? 99);
console.log(" Rally ".trim().toLowerCase().includes("ral"));
