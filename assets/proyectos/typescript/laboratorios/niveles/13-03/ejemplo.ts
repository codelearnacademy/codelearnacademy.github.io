const juegos = ["Rally", "Prisma"];
const input = document.querySelector("#buscar");
const lista = document.querySelector("#lista");
function render(filtro: string): void {
  if (!lista) return;
  lista.textContent = juegos.filter((j) => j.toLowerCase().includes(filtro.toLowerCase())).join(", ");
}
if (input instanceof HTMLInputElement) { input.addEventListener("input", () => render(input.value)); }
render("");
