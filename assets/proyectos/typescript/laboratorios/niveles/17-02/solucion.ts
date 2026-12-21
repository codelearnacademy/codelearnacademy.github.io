if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio y --escritura");
const r = await fetch("http://127.0.0.1:8000/api/juegos", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({titulo:"Lab " + crypto.randomUUID(), genero:"Aventura", precio:0, desarrolladora:"Aula"}) });
console.log(r.status);
