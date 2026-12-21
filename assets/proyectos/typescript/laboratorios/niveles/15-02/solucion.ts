Promise.reject(new Error("Fallo"))
  .catch((error: unknown) => console.log(error instanceof Error ? error.message : "Desconocido"))
  .finally(() => console.log("Fin"));
