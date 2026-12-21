import { crearCliente } from "./cliente.js";
import { z } from "zod";
const esquema = z.array(z.object({ id: z.number(), titulo: z.string() }));
const http = crearCliente("https://ejemplo.test", async () =>
  Response.json([{ id: 1, titulo: "Rally" }, { id: 2, titulo: "Prisma" }]));
const juegos = await http("/juegos", dato => esquema.parse(dato));
console.log(juegos.length);
