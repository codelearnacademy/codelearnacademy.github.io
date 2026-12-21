console.log("Inicio");
const promesa = Promise.resolve(7);
promesa.then((n) => console.log(n)).finally(() => console.log("Fin promesa"));
setTimeout(() => console.log("Temporizador"), 0);
console.log("Fin sincrono");
