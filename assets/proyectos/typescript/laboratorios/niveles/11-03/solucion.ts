/** Calcula la media o null cuando no hay valores.
 * @param valores Puntuaciones.
 * @returns Media o ausencia.
 */
function media(valores: number[]): number | null {
  return valores.length ? valores.reduce((suma, n) => suma + n, 0) / valores.length : null;
}
console.log(media([2, 4]), media([]));
