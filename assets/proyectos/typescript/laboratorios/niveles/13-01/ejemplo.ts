const boton = document.querySelector("#consultar");
const salida = document.querySelector("#salida");
let total = 0;
if (boton && salida) {
  boton.addEventListener("click", () => {
    total++; salida.textContent = String(total);
  });
}
