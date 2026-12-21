const respuesta = await fetch("http://127.0.0.1:8000/api/juegos/99999999");
console.log(respuesta.status, respuesta.ok);
