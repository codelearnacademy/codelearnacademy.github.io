const texto = JSON.stringify(["Rally", "Prisma"]);
const dato: unknown = JSON.parse(texto);
if (Array.isArray(dato)) console.log(dato.length);
