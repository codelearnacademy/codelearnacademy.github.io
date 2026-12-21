type Estado = { tipo: "carga" } | { tipo: "exito"; total: number };
function mensaje(e: Estado): string {
  if (e.tipo === "exito") return String(e.total);
  return "Cargando";
}
console.log(mensaje({ tipo: "exito", total: 3 }));
