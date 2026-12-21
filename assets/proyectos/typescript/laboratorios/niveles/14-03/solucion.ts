const clave = "pixel-play-lab.genero";
const select = document.querySelector("#genero");
const salida = document.querySelector("#salida");
const reset = document.querySelector("#reset");
if (select instanceof HTMLSelectElement && salida && reset) {
  try { select.value = localStorage.getItem(clave) === "Carreras" ? "Carreras" : "Todos"; } catch { select.value = "Todos"; }
  salida.textContent = select.value;
  select.addEventListener("change", () => { try { localStorage.setItem(clave, select.value); salida.textContent = select.value; } catch { salida.textContent = "Error"; } });
  reset.addEventListener("click", () => { try { localStorage.removeItem(clave); select.value = "Todos"; salida.textContent = "Todos"; } catch { salida.textContent = "Error"; } });
}
