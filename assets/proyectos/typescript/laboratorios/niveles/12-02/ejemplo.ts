const control = document.querySelector("#precio");
const salida = document.getElementById("salida");
if (control instanceof HTMLInputElement && salida) {
  salida.textContent = "Precio: " + control.value;
}
