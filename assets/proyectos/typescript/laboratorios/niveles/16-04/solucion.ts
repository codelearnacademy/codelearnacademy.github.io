import { z } from "zod";
const esquema = z.object({
  id: z.number().int().positive(), titulo: z.string().min(1), precio: z.number().nonnegative()
});
console.log(esquema.safeParse({ id: 1, titulo: "Rally", precio: 0 }).success);
console.log(esquema.safeParse({ id: 2, titulo: "Prisma", precio: -1 }).success);
