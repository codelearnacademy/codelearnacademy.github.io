const boton = document.querySelector("#consultar");
const reinicio = document.querySelector("#reinicio");
const salida = document.querySelector("#salida");
let total = 0;
if (boton && reinicio && salida) {
  boton.addEventListener("click", () => { total++; salida.textContent = String(total); });
  reinicio.addEventListener("click", () => { total = 0; salida.textContent = "0"; });
}
