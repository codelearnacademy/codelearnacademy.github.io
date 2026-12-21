interface Gateway { listar(): Promise<string[]> }
async function contar(gateway: Gateway): Promise<number> { return (await gateway.listar()).length; }
const local: Gateway = { listar: async () => ["Rally", "Prisma"] };
console.log(await contar(local));
