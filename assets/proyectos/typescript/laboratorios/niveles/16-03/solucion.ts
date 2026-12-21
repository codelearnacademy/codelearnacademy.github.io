const salida = document.querySelector("#salida");
if (salida) {
  try { const r = await fetch("http://127.0.0.1:8099/api/juegos"); salida.textContent = String(r.status); }
  catch { salida.textContent = "Fallo de red"; }
}
