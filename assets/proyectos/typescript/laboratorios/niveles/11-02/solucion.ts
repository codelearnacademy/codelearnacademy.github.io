function validarPrecio(precio: number): number {
  if (!Number.isFinite(precio) || precio < 0) throw new Error("Precio invalido");
  return precio;
}
for (const precio of [0, NaN]) {
  try { console.log(validarPrecio(precio)); }
  catch (error) { console.log(error instanceof Error ? error.message : "Desconocido"); }
}
