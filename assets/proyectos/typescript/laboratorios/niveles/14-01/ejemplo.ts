const form = document.querySelector("#juego");
const salida = document.querySelector("#salida");
if (form instanceof HTMLFormElement && salida) {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(form);
    const valor = datos.get("precio");
    if (typeof valor !== "string" || valor.trim() === "") { salida.textContent = "Precio obligatorio"; return; }
    const precio = Number(valor);
    salida.textContent = Number.isFinite(precio) && precio >= 0 ? String(precio) : "Precio invalido";
  });
}
