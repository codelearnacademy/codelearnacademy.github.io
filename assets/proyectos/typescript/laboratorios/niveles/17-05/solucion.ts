import { crearCliente, sinContenido, ApiError } from "./cliente.js";
import { esquemaJuego, consulta, type CrearJuegoDto, type CambiarJuegoDto } from "./modelo.js";
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio y --escritura");
const http = crearCliente("http://127.0.0.1:8000");
const leer = (dato: unknown) => esquemaJuego.parse(dato);
const lista = await http(consulta({ limite: 2 }), dato => esquemaJuego.array().parse(dato));
console.log("GET", lista.length <= 2);
const alta: CrearJuegoDto = { titulo: "Lab " + crypto.randomUUID(), precio: 5, genero: "Aventura", desarrolladora: "Aula" };
const json = (method: string, body: unknown): RequestInit => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const creado = await http("/api/juegos", leer, json("POST", alta));
const ruta = "/api/juegos/" + creado.id;
try {
  console.log("POST", creado.id > 0);
  const individual = await http(ruta, leer);
  console.log("READ", individual.titulo === alta.titulo);
  const completo: CrearJuegoDto = { ...alta, precio: 12 };
  const sustituido = await http(ruta, leer, json("PUT", completo));
  console.log("PUT", sustituido.precio);
  const cambio: CambiarJuegoDto = { precio: 3 };
  const actualizado = await http(ruta, leer, json("PATCH", cambio));
  console.log("PATCH", actualizado.precio);
} finally {
  await http(ruta, sinContenido, { method: "DELETE" });
  console.log("DELETE 204");
}
try { await http(ruta, leer); }
catch (error: unknown) {
  if (!(error instanceof ApiError)) throw error;
  console.log("HTTP", error.status);
}
