const url = "http://127.0.0.1:8000/api/juegos?limite=1";
const respuesta = await fetch(url);
console.log(respuesta.status, respuesta.headers.get("content-type")?.includes("application/json"));
