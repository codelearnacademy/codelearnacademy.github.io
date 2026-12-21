if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio y --escritura");
const url = "http://127.0.0.1:8000/api/juegos";
const cuerpo = { titulo: "Lab " + crypto.randomUUID(), genero: "Aventura", precio: 5, desarrolladora: "Aula" };
const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
console.log(r.status, r.headers.get("location") !== null);
