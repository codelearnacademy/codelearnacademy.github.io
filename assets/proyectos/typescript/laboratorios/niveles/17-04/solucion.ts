if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio");
const base = "http://127.0.0.1:8000/api/juegos";
const alta = await fetch(base,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({titulo:"Lab "+crypto.randomUUID(),genero:"Aventura",precio:0,desarrolladora:"Aula"})});
const ruta = alta.headers.get("location");
if (alta.status !== 201 || !ruta) throw new Error("No creado");
const url = new URL(ruta,base);
try { const r = await fetch(url.toString()+"/resenias"); const datos:unknown = await r.json(); console.log(r.status,Array.isArray(datos) && datos.length===0); }
finally { console.log((await fetch(url,{method:"DELETE"})).status); }
