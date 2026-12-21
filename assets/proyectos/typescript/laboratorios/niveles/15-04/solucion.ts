async function consultar(pedir: () => Promise<string[]>): Promise<void> {
  console.log("Carga");
  try { const lista = await pedir(); console.log(lista.length ? "Exito" : "Vacio"); }
  catch { console.log("Error"); }
}
await consultar(async () => ["Rally"]);
await consultar(async () => []);
await consultar(async () => { throw new Error("Fallo"); });
