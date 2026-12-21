try {
  const r = await fetch("http://127.0.0.1:8000/api/juegos/99999999");
  if (!r.ok) throw new Error("HTTP " + r.status);
  const dato: unknown = await r.json();
  console.log(typeof dato);
} catch (error) { console.log(error instanceof Error ? error.message : "Desconocido"); }
