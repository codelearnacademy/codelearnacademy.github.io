import { crearCliente } from "./cliente.js";
import { z } from "zod";
const esquema = z.object({ id: z.number(), titulo: z.string() });
const http = crearCliente("https://ejemplo.test", async () =>
  Response.json({ id: 1, titulo: "Rally" }));
const juego = await http("/juegos/1", dato => esquema.parse(dato));
console.log(juego.id, juego.titulo);
