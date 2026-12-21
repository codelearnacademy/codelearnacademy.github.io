function validarPrecio(precio: number): number {
  if (!Number.isFinite(precio) || precio < 0) throw new Error("Precio invalido");
  return precio;
}
try {
  console.log(validarPrecio(-1));
} catch (error) {
  console.log(error instanceof Error ? error.message : "Desconocido");
} finally { console.log("Fin"); }
