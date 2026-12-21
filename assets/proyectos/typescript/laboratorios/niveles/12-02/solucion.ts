const control = document.querySelector("#ausente");
const salida = document.getElementById("salida");
if (salida) salida.textContent = control ? "Encontrado" : "No encontrado";
