const salida = document.querySelector("#salida");
if (salida) {
  try {
    const r = await fetch("http://127.0.0.1:8000/api/juegos?limite=1");
    salida.textContent = "HTTP " + r.status;
  } catch (error) { salida.textContent = error instanceof Error ? error.name : "Fallo"; }
}
