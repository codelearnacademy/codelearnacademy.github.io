if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio");
const base = "http://127.0.0.1:8000/api/juegos";
const headers = { "Content-Type":"application/json" };
const alta = await fetch(base, {method:"POST",headers,body:JSON.stringify({titulo:"Lab "+crypto.randomUUID(),genero:"Aventura",precio:5,desarrolladora:"Aula"})});
const ruta = alta.headers.get("location");
if (alta.status !== 201 || !ruta) throw new Error("No creado");
const r = await fetch(new URL(ruta, base), {method:"PATCH",headers,body:JSON.stringify({genero:"Carreras"})});
console.log(r.status);
