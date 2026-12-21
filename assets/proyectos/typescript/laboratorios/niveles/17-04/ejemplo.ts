if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio");
const base = "http://127.0.0.1:8000/api/juegos";
const headers = {"Content-Type":"application/json"};
const alta = await fetch(base,{method:"POST",headers,body:JSON.stringify({titulo:"Lab "+crypto.randomUUID(),genero:"Aventura",precio:0,desarrolladora:"Aula"})});
const ruta = alta.headers.get("location");
if (alta.status !== 201 || !ruta) throw new Error("No creado");
const url = new URL(ruta,base);
try {
  const resenia = await fetch(url.toString()+"/resenias",{method:"POST",headers,body:JSON.stringify({autor:"alumno",puntuacion:5,comentario:"Prueba"})});
  console.log(resenia.status);
} finally { const borrar = await fetch(url,{method:"DELETE"}); console.log(borrar.status); }
console.log((await fetch(url)).status);
