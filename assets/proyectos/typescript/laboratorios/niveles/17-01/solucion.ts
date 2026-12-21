const params = new URLSearchParams({ genero: "NoExisteLab", limite: "2" });
const r = await fetch("http://127.0.0.1:8000/api/juegos?" + params);
const lista: unknown = await r.json();
console.log(r.status, Array.isArray(lista) && lista.length === 0);
