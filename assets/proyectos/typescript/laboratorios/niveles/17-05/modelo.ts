import { z } from "zod";
export const esquemaJuego = z.object({
  id: z.number().int().positive(),
  titulo: z.string(), precio: z.number().nonnegative(),
  genero: z.string(), desarrolladora: z.string()
});
export type Juego = z.infer<typeof esquemaJuego>;
export type CrearJuegoDto = Omit<Juego, "id">;
export type CambiarJuegoDto = Partial<CrearJuegoDto>;
export type Filtros = { genero?: string; desarrolladora?: string; limite?: number };
export function consulta(filtros: Filtros): string {
  const params = new URLSearchParams();
  if (filtros.genero !== undefined) params.set("genero", filtros.genero);
  if (filtros.desarrolladora !== undefined) params.set("desarrolladora", filtros.desarrolladora);
  if (filtros.limite !== undefined) params.set("limite", String(filtros.limite));
  return "/api/juegos?" + params.toString();
}
