async function cargar(): Promise<void> {
  console.log("2. Inicio");
  await Promise.resolve();
  console.log("4. Continuacion");
}
console.log("1. Antes");
const tarea = cargar();
console.log("3. Despues");
await tarea;
console.log("5. Fin");
