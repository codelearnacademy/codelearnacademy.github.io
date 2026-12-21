type Identidad = { id: number };
type Precio = { precio: number };
const ficha: Identidad & Precio = { id: 1, precio: 5 };
type Estado = "carga" | "exito";
const estado: Estado = "exito";
const par: [string, number] = ["Rally", ficha.precio];
console.log(estado, par[0], par[1]);
