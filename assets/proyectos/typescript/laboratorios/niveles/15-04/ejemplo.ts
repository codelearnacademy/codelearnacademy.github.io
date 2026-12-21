async function cargar(n: number): Promise<number> { return n; }
const [a, b] = await Promise.all([cargar(2), cargar(3)]);
console.log(a + b);
const estados = await Promise.allSettled([cargar(2), Promise.reject(new Error("Fallo"))]);
console.log(estados.map((x) => x.status).join(","));
