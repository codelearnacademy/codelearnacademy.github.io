import { describe, it, expect } from "vitest";
import { filtrar } from "./filtro.js";
describe("filtro", () => {
  it("incluye limite", () => {
    const entrada = [0, 5, 6];
    const resultado = filtrar(entrada, 5);
    expect(resultado).toEqual([0, 5]);
  });
});
