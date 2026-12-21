const salida = document.querySelector("#salida");
const base = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
if (salida) salida.textContent = "API: " + base;
