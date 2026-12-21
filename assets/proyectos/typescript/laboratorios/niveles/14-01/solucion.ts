const form = document.querySelector("#juego");
const salida = document.querySelector("#salida");
if (form instanceof HTMLFormElement && salida) {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(form);
    const titulo = datos.get("titulo"); const valor = datos.get("precio");
    if (typeof titulo !== "string" || titulo.trim() === "" || typeof valor !== "string" || valor.trim() === "") { salida.textContent = "Campos obligatorios"; return; }
    const precio = Number(valor);
    salida.textContent = Number.isFinite(precio) && precio >= 0 ? titulo + ": " + precio : "Precio invalido";
  });
}
