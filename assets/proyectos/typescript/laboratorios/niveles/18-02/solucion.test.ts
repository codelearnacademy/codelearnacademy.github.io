import { it, expect, vi } from "vitest";
import { consultar } from "./http.js";
it("200", async () => {
  const doble = vi.fn(async () => new Response(JSON.stringify(["Rally"]),{status:200}));
  await expect(consultar(doble,"https://ejemplo.test")).resolves.toEqual(["Rally"]);
});
it("red",async()=>{
  const doble = vi.fn(async()=>{throw new Error("Red");});
  await expect(consultar(doble,"https://ejemplo.test")).rejects.toThrow("Red");
});
