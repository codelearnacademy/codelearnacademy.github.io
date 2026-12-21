import { it, expect } from "vitest";
import { crearCliente, ApiError } from "./cliente.js";
it("404", async () => {
  const http = crearCliente("https://ejemplo.test", async () => new Response(null, { status: 404 }));
  await expect(http("/juegos/1", dato => dato)).rejects.toBeInstanceOf(ApiError);
});
it("error de red", async () => {
  const http = crearCliente("https://ejemplo.test", async () => { throw new TypeError("Red"); });
  await expect(http("/juegos", dato => dato)).rejects.toThrow("Red");
});
