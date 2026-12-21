const panel = document.querySelector("#panel");
const boton = document.querySelector("#boton");
const salida = document.querySelector("#salida");
if (panel && boton && salida) {
  boton.addEventListener("click", () => { salida.textContent = "Boton"; });
  panel.addEventListener("click", (evento) => { salida.textContent += " | Panel: " + (evento.target === boton); });
}
