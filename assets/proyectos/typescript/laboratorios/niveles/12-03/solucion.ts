const lista = document.querySelector("#catalogo");
if (lista) {
  lista.replaceChildren(...["Rally", "Prisma", "Pixel"].map((titulo) => {
    const li = document.createElement("li"); li.textContent = titulo; return li;
  }));
}
