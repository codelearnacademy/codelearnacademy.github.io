import { it, expect } from "vitest";
import { crearCliente, ApiError, sinContenido } from "./cliente.js";
it("maneja cuatro estados de error simulados", async () => {
  for (const status of [400, 401, 404, 500]) {
    const http = crearCliente("https://ejemplo.test", async () => new Response(null, { status }));
    try {
      await http("/juegos", dato => dato);
      throw new Error("No hubo error HTTP");
    } catch (error: unknown) {
      expect(error).toBeInstanceOf(ApiError);
      if (error instanceof ApiError) expect(error.status).toBe(status);
    }
  }
});
it("acepta 204 sin intentar leer JSON", async () => {
  const http = crearCliente("https://ejemplo.test", async () => new Response(null, { status: 204 }));
  await expect(http("/juegos/1", sinContenido, { method: "DELETE" })).resolves.toBeUndefined();
});
