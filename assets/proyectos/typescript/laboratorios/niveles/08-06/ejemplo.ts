type Metodo = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Estado = { tipo: "idle" | "loading" }
  | { tipo: "success"; cantidad: number }
  | { tipo: "error"; mensaje: string };
function mensaje(estado: Estado): string {
  switch (estado.tipo) {
    case "idle": return "Listo";
    case "loading": return "Cargando";
    case "success": return "Juegos: " + estado.cantidad;
    case "error": return estado.mensaje;
  }
}
const metodo: Metodo = "GET";
console.log(metodo, mensaje({ tipo: "success", cantidad: 2 }));
