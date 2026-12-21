interface Resenia { puntuacion: number }
function esResenia(x: unknown): x is Resenia {
  return typeof x === "object" && x !== null && "puntuacion" in x && typeof x.puntuacion === "number" && Number.isInteger(x.puntuacion) && x.puntuacion >= 1 && x.puntuacion <= 5;
}
console.log(esResenia({ puntuacion: 5 }), esResenia({ puntuacion: 6 }));
