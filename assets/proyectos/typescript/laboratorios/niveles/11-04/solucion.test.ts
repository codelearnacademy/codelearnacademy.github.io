import { it, expect } from "vitest";
import { filtrar } from "./filtro.js";
it("vacio", () => expect(filtrar([], 5)).toEqual([]));
it("no muta", () => {
  const entrada = [5, 0, 6];
  expect(filtrar(entrada, 5)).toEqual([5, 0]);
  expect(entrada).toEqual([5, 0, 6]);
});
