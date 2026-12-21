const panel = document.querySelector("#panel");
const boton = document.querySelector("#boton");
const salida = document.querySelector("#salida");
if (panel && boton && salida) {
  boton.addEventListener("click", (evento) => { evento.stopPropagation(); salida.textContent = "Boton"; });
  panel.addEventListener("click", () => { salida.textContent += " | Panel"; });
}
