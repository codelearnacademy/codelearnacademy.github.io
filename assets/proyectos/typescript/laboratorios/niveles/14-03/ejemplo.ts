const clave = "pixel-play-lab.genero";
const select = document.querySelector("#genero");
const salida = document.querySelector("#salida");
if (select instanceof HTMLSelectElement && salida) {
  try {
    const anterior = localStorage.getItem(clave);
    select.value = anterior === "Carreras" ? anterior : "Todos";
    salida.textContent = select.value;
    select.addEventListener("change", () => {
      try { localStorage.setItem(clave, select.value); salida.textContent = select.value; }
      catch { salida.textContent = "No se pudo guardar"; }
    });
  } catch { salida.textContent = "Almacenamiento no disponible"; }
}
