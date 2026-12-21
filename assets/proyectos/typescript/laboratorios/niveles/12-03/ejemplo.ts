const lista = document.querySelector("#catalogo");
const juegos = ["Rally", "<b>Prisma</b>"];
if (lista) {
  const nodos = juegos.map((titulo) => {
    const li = document.createElement("li");
    li.textContent = titulo;
    return li;
  });
  lista.replaceChildren(...nodos);
}
