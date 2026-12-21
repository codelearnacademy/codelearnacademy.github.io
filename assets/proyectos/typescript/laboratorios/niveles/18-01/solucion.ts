interface Gateway { listar(): Promise<string[]> }
async function contar(gateway: Gateway): Promise<number> { return (await gateway.listar()).length; }
console.log(await contar({ listar: async () => [] }));
console.log(await contar({ listar: async () => ["A","B","C"] }));
