const juegos = ["Rally", "Prisma"];
const input = document.querySelector("#buscar");
const lista = document.querySelector("#lista");
function render(filtro: string): void {
  if (!lista) return;
  const visibles = juegos.filter((j) => j.toLowerCase().includes(filtro.toLowerCase()));
  lista.textContent = visibles.length ? visibles.join(", ") : "Sin resultados";
}
if (input instanceof HTMLInputElement) input.addEventListener("input", () => render(input.value));
render("");
