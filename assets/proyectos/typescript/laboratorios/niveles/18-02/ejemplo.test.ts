import { it, expect, vi } from "vitest";
import { consultar } from "./http.js";
it("404", async () => {
  const doble = vi.fn(async () => new Response(null, {status:404}));
  await expect(consultar(doble,"https://ejemplo.test")).rejects.toThrow("HTTP 404");
  expect(doble).toHaveBeenCalledOnce();
});
