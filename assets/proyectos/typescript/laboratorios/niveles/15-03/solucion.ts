async function cargar(): Promise<number> { return 7; }
async function fallar(): Promise<void> { throw new Error("Fallo"); }
console.log(await cargar());
try { await fallar(); } catch (error) { console.log(error instanceof Error ? error.message : "Desconocido"); }
finally { console.log("Fin"); }
