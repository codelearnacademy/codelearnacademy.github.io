import { z } from "zod";
const esquema = z.object({
  id: z.number().int().positive(),
  titulo: z.string().min(1),
  precio: z.number().nonnegative()
});
type Juego = z.infer<typeof esquema>;
const dato: unknown = { id: 1, titulo: "Rally", precio: 5 };
const resultado = esquema.safeParse(dato);
if (resultado.success) {
  const juego: Juego = resultado.data;
  console.log(juego.titulo, juego.precio);
}
console.log(esquema.safeParse({ id: 2, titulo: "Prisma", precio: "0" }).success);
