const params = new URLSearchParams({ genero: "Aventura", limite: "2" });
const respuesta = await fetch("http://127.0.0.1:8000/api/juegos?" + params);
if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
const datos: unknown = await respuesta.json();
console.log(Array.isArray(datos) && datos.length <= 2);
