---
layout: lesson
route: typescript
title: Hito 07 · PIXEL PLAY conectado
search_title: TypeScript · Hito 07 · PIXEL PLAY conectado
search_description: Reemplazar almacenamiento local por gateway REST; implementar
  CRUD, reseñas, validación, pruebas y build.
permalink: /typescript/proyectos/hito-07/
lesson_id: leccion18
lesson_number: '18'
lessons:
- id: objetivo
  title: Objetivo
- id: descargas
  title: Descargas
- id: pasos
  title: Pasos
- id: ejecutar
  title: Ejecutar
- id: solucion
  title: Solución
---

<script src="{{ '/assets/js/typescript-copiar.js' | relative_url }}" defer></script>

<nav class="cla-breadcrumb" aria-label="Ruta de navegación"><a href="{{ '/typescript/' | relative_url }}">TypeScript</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/' | relative_url }}">PIXEL PLAY</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/hito-07/' | relative_url }}">Hito 07</a></nav>

<h1>PIXEL PLAY conectado</h1>

<div class="cla-badges"><span class="cla-badge">PIXEL PLAY / HITO 07</span></div>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-06/' | relative_url }}">← 06 Consulta HTTP</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><span>Fin del recorrido</span></nav>


<h2 id="objetivo">Qué construirás</h2>

Reemplazar almacenamiento local por gateway REST; implementar CRUD, reseñas, validación, pruebas y build.

**Antes:** <a href="{{ '/typescript/leccion18/' | relative_url }}">Completa la lección 18</a>.


<h2 id="descargas">Proyecto de inicio y solución</h2>


<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/typescript/hito-07-inicio.zip' | relative_url }}" download>Descargar inicio</a> <a href="{{ '/assets/proyectos/typescript/hito-07-solucion.zip' | relative_url }}" download>Descargar solución</a></div>


<h2 id="pasos">Construcción paso a paso</h2>

1. Sustituye el almacenamiento local por src/api.ts con operaciones del gateway REST.
2. Mantén render y formulario; espera confirmación antes de recargar. Maneja estados y bloqueo de mutaciones.
3. Añade ficha y reseñas relacionadas; valida identificadores y puntuaciones.
4. Añade prueba de gateway con doble y comprueba CRUD real en la base de laboratorio.


<h2 id="ejecutar">Arranca y verifica</h2>


```bash
npm ci
npm run typecheck
npm run dev
```
Desde la carpeta api de la ruta completa, en otra terminal:
```bash
python pixel_play.py --db laboratorio.db --port 8000
```
No uses datos externos ni una base de uso real. En 06 GET no modifica registros. En 07 crea uno nuevo, edítalo, cambia precio y publícale una reseña; bórralo solo si es tuyo.


```bash
npm test
```


```bash
npm run build
```
La salida estática se genera en dist. Configura VITE_API_URL antes de construir.

<h2 id="solucion">Solución de referencia por archivos</h2>

Cada fichero completo está en el ZIP de solución. Abre los bloques después de realizar el taller.

<details markdown="1"><summary>index.html</summary>


```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY</title><link rel="stylesheet" href="/styles.css"><main><header><span>PIXEL PLAY</span><h1>Catálogo de videojuegos</h1></header><label for="buscar">Buscar título</label><input id="buscar" type="search"><button id="orden" type="button">Ordenar por precio</button><p id="estado" role="status"></p><section id="catalogo" aria-label="Videojuegos"></section><section id="gestion"><h2>Gestionar juego</h2><form id="form-juego"><label for="titulo">Título</label><input id="titulo" name="titulo" required maxlength="80"><label for="genero">Género</label><input id="genero" name="genero" required maxlength="30"><label for="precio">Precio</label><input id="precio" name="precio" type="number" step="0.01" min="0" max="99999.99" required><label for="desarrolladora">Desarrolladora</label><input id="desarrolladora" name="desarrolladora" required maxlength="60"><button id="guardar" type="submit">Guardar</button><button id="cancelar" type="button">Cancelar edición</button></form></section><button id="recargar" type="button">Recargar catálogo</button><section id="detalle" hidden><h2 id="detalle-titulo">Reseñas</h2><ul id="resenias"></ul><p id="media"></p><form id="form-resenia"><label for="autor">Autor</label><input id="autor" name="autor" required pattern="[A-Za-z0-9_]{3,20}"><label for="puntuacion">Puntuación</label><input id="puntuacion" name="puntuacion" type="number" min="1" max="5" required><label for="comentario">Comentario</label><textarea id="comentario" name="comentario" maxlength="280"></textarea><button type="submit">Publicar reseña</button></form><p id="estado-resenia" role="status"></p></section></main><script type="module" src="/src/main.ts"></script></html>
```

</details>

<details markdown="1"><summary>src/api.ts</summary>


```typescript
import { decodificarJuegos,esJuego, type Alta,type Cambio,type Juego } from "./dominio.js";
export interface Resenia {id:number; juegoId:number; autor:string; puntuacion:number; comentario:string}
export type AltaResenia = Pick<Resenia,"autor"|"puntuacion"|"comentario">;
function esResenia(d:unknown,id:number):d is Resenia {
  return typeof d==="object" && d!==null && "id" in d && typeof d.id==="number" && Number.isSafeInteger(d.id) && d.id>0
   && "juegoId" in d && d.juegoId===id && "autor" in d && typeof d.autor==="string"
   && "puntuacion" in d && typeof d.puntuacion==="number" && Number.isInteger(d.puntuacion) && d.puntuacion>=1 && d.puntuacion<=5
   && "comentario" in d && typeof d.comentario==="string";
}
export const base = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/,"");
type Fetcher=(url:string,init?:RequestInit)=>Promise<Response>;
export function crearGateway(origen=base,pedir:Fetcher=(url,init)=>fetch(url,init)) {
  const ruta=(id?:number)=>origen+"/api/juegos"+(id===undefined?"":"/"+id);
  async function request(url:string,init?:RequestInit):Promise<Response>{
    const r=await pedir(url,init);
    if(!r.ok) throw new Error("HTTP "+r.status);
    return r;
  }
  async function escribir(url:string,method:string,cuerpo:unknown):Promise<unknown>{
    const r=await request(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(cuerpo)});
    return r.json();
  }
  function juego(d:unknown,id?:number):Juego {
    if(!esJuego(d) || (id!==undefined && d.id!==id)) throw new Error("Juego invalido");
    return d;
  }
  return {
    async listar():Promise<Juego[]> {const r=await request(ruta());return decodificarJuegos(await r.json());},
    async obtener(id:number):Promise<Juego>{return juego(await (await request(ruta(id))).json(),id);},
    async crear(alta:Alta):Promise<Juego>{return juego(await escribir(ruta(),"POST",alta));},
    async sustituir(id:number,alta:Alta):Promise<Juego>{return juego(await escribir(ruta(id),"PUT",alta),id);},
    async cambiar(id:number,cambio:Cambio):Promise<Juego>{return juego(await escribir(ruta(id),"PATCH",cambio),id);},
    async borrar(id:number):Promise<void>{const r=await request(ruta(id),{method:"DELETE"});if(r.status!==204) throw new Error("Se esperaba 204");},
    async resenias(id:number):Promise<Resenia[]>{
      const datos:unknown=await (await request(ruta(id)+"/resenias")).json();
      if(!Array.isArray(datos)||!datos.every((d:unknown)=>esResenia(d,id))) throw new Error("Resenias invalidas");
      return datos;
    },
    async publicar(id:number,alta:AltaResenia):Promise<Resenia>{
      const dato=await escribir(ruta(id)+"/resenias","POST",alta);
      if(!esResenia(dato,id)) throw new Error("Resenia invalida");return dato;
    }
  };
}
```

</details>

<details markdown="1"><summary>src/dominio.ts</summary>


```typescript
/** Contrato de lectura del catalogo. Los precios se conservan como numeros. */
export interface Juego { id:number; titulo:string; precio:number; genero:string; desarrolladora:string }
export type Alta = Omit<Juego,"id">;
export type Cambio = Partial<Pick<Alta,"genero"|"precio">>;
export function filtrar(juegos:readonly Juego[], texto:string):Juego[] {
  return juegos.filter(j => j.titulo.toLowerCase().includes(texto.trim().toLowerCase()));
}
export function ordenar(juegos:readonly Juego[]):Juego[] { return [...juegos].sort((a,b)=>a.precio-b.precio); }
export function validarAlta(d:unknown):d is Alta {
  return typeof d==="object" && d!==null && "titulo" in d && typeof d.titulo==="string" && d.titulo.trim().length>=1 && d.titulo.length<=80
    && "precio" in d && typeof d.precio==="number" && Number.isFinite(d.precio) && d.precio>=0 && d.precio<=99999.99
    && "genero" in d && typeof d.genero==="string" && d.genero.trim().length>=1 && d.genero.length<=30
    && "desarrolladora" in d && typeof d.desarrolladora==="string" && d.desarrolladora.trim().length>=1 && d.desarrolladora.length<=60;
}
export function esJuego(d:unknown):d is Juego {
  return validarAlta(d) && "id" in d && typeof d.id==="number" && Number.isSafeInteger(d.id) && d.id>0;
}
export function decodificarJuegos(d:unknown):Juego[] {
  if(!Array.isArray(d) || !d.every(esJuego)) throw new Error("Catalogo invalido");
  return d;
}
export const iniciales:Juego[] = [
  {id:1,titulo:"Rally",precio:5,genero:"Carreras",desarrolladora:"Pixel"},
  {id:2,titulo:"Prisma",precio:0,genero:"Puzles",desarrolladora:"Arcade"}
];
```

</details>

<details markdown="1"><summary>src/main.ts</summary>


```typescript
import { filtrar, ordenar, iniciales, type Juego, validarAlta, type Alta } from "./dominio.js";
import { crearGateway } from "./api.js";
const gateway=crearGateway();

function elemento(id:string):HTMLElement {
  const nodo=document.getElementById(id);
  if(!nodo) throw new Error("Falta "+id);
  return nodo;
}
function entrada(id:string):HTMLInputElement {
  const nodo=elemento(id);
  if(!(nodo instanceof HTMLInputElement)) throw new Error("Falta input "+id);
  return nodo;
}
const catalogo=elemento("catalogo");
const estado=elemento("estado");
const buscar=entrada("buscar");
let juegos:Juego[] = [];
let porPrecio=false;
let editando:number|null=null;
const form=elemento("form-juego");
if(!(form instanceof HTMLFormElement)) throw new Error("Falta formulario");
let seleccionado:number|null=null;
let pendiente=false;

function boton(texto:string,accion:()=>void):HTMLButtonElement {
 const b=document.createElement("button"); b.type="button"; b.textContent=texto; b.addEventListener("click",accion); return b;
}
function render():void {
 const visibles=filtrar(juegos,buscar.value);
 const lista=porPrecio?ordenar(visibles):visibles;
 catalogo.replaceChildren(...lista.map(j=>{
   const tarjeta=document.createElement("article");
   const h=document.createElement("h3");h.textContent=j.titulo;
   const p=document.createElement("p");p.textContent=j.genero+" | "+j.precio.toFixed(2)+" EUR";
   tarjeta.append(h,p);
   tarjeta.append(boton("Editar",()=>editar(j)),boton("Borrar",()=>void borrar(j.id)));
   tarjeta.append(boton("Resenias",()=>void detalle(j.id)),boton("Precio cero",()=>void cambiarPrecio(j.id)));

   return tarjeta;
 }));
 estado.textContent=lista.length?lista.length+" juegos":"Sin resultados";
}
buscar.addEventListener("input",render);
elemento("orden").addEventListener("click",()=>{porPrecio=!porPrecio;render();});

function leerAlta():Alta {
  const d=new FormData(form as HTMLFormElement);
  const valor=d.get("precio");
  if(typeof valor!=="string"||valor.trim()==="")throw new Error("Precio obligatorio");
  const alta={titulo:d.get("titulo"),precio:Number(valor),genero:d.get("genero"),desarrolladora:d.get("desarrolladora")};
  if(!validarAlta(alta))throw new Error("Datos invalidos");
  return alta;
}
function editar(j:Juego):void {
 editando=j.id; entrada("titulo").value=j.titulo;entrada("precio").value=String(j.precio);
 entrada("genero").value=j.genero;entrada("desarrolladora").value=j.desarrolladora;
 estado.textContent="Editando "+j.titulo;
}
function limpiar():void { editando=null; (form as HTMLFormElement).reset(); }
elemento("cancelar").addEventListener("click",limpiar);

async function recargar():Promise<void>{
 estado.textContent="Cargando...";
 try{juegos=await gateway.listar();render();}catch(error){catalogo.replaceChildren();estado.textContent=mensaje(error);}
}
function mensaje(error:unknown):string {return error instanceof Error?error.message:"Error desconocido";}
async function mutar(accion:()=>Promise<unknown>):Promise<void>{
 if(pendiente)return;
 pendiente=true;
 const b=elemento("guardar");if(b instanceof HTMLButtonElement)b.disabled=true;
 try{await accion();await recargar();}
 catch(error){estado.textContent=mensaje(error);}
 finally{pendiente=false;if(b instanceof HTMLButtonElement)b.disabled=false;}
}
async function borrar(id:number):Promise<void>{
 if(!confirm("Borrar juego de prueba?"))return;
 await mutar(async()=>{await gateway.borrar(id);if(editando===id)limpiar();if(seleccionado===id){seleccionado=null;elemento("detalle").hidden=true;}});
}
async function cambiarPrecio(id:number):Promise<void>{await mutar(()=>gateway.cambiar(id,{precio:0}));}
form.addEventListener("submit",evento=>{
 evento.preventDefault();
 void mutar(async()=>{const alta=leerAlta();if(editando===null)await gateway.crear(alta);else await gateway.sustituir(editando,alta);limpiar();});
});
let revision=0;
async function detalle(id:number):Promise<void>{
 seleccionado=id;const actual=++revision;elemento("detalle").hidden=false;
 const estadoR=elemento("estado-resenia");estadoR.textContent="Cargando resenias...";
 elemento("resenias").replaceChildren();elemento("media").textContent="";
 try{
   const [j,lista]=await Promise.all([gateway.obtener(id),gateway.resenias(id)]);
   if(actual!==revision||seleccionado!==id)return;
   elemento("detalle-titulo").textContent=j.titulo;
   elemento("resenias").replaceChildren(...lista.map(r=>{const li=document.createElement("li");li.textContent=r.autor+" "+r.puntuacion+"/5 "+r.comentario;return li;}));
   elemento("media").textContent=lista.length?"Media: "+(lista.reduce((s,r)=>s+r.puntuacion,0)/lista.length).toFixed(1):"Sin puntuaciones";
   estadoR.textContent="";
 }catch(error){if(actual===revision&&seleccionado===id)estadoR.textContent=mensaje(error);}
}
const formR=elemento("form-resenia");
if(!(formR instanceof HTMLFormElement))throw new Error("Falta formulario de resenias");
let enviandoResenia=false;
formR.addEventListener("submit",evento=>{
 evento.preventDefault();const id=seleccionado;if(id===null||enviandoResenia)return;
 const d=new FormData(formR);
 const autor=d.get("autor"), comentario=d.get("comentario"), puntuacion=Number(d.get("puntuacion"));
 if(typeof autor!=="string"||!/^[A-Za-z0-9_]{3,20}$/.test(autor)||typeof comentario!=="string"||comentario.length>280||!Number.isInteger(puntuacion)||puntuacion<1||puntuacion>5){elemento("estado-resenia").textContent="Resenia invalida";return;}
 enviandoResenia=true;
 void (async()=>{try{await gateway.publicar(id,{autor,puntuacion,comentario});if(seleccionado===id){formR.reset();await detalle(id);}}catch(error){if(seleccionado===id)elemento("estado-resenia").textContent=mensaje(error);}finally{enviandoResenia=false;}})();
});
elemento("recargar").addEventListener("click",()=>{if(!pendiente)void recargar();});
void recargar();
```

</details>

<details markdown="1"><summary>styles.css</summary>


```css
*{box-sizing:border-box}body{margin:0;background:#f3f5ff;color:#182b57;font:16px/1.6 system-ui,sans-serif}main{max-width:950px;margin:auto;padding:24px}header{background:#192b57;color:white;padding:20px;border-radius:12px;margin-bottom:20px}header span{font-weight:bold;letter-spacing:2px;color:#8af2d4}h1{margin:.4em 0}input,button,textarea{font:inherit;padding:.5rem;border:1px solid #7081a3;border-radius:6px;max-width:100%}button{background:#dce7ff;color:#182b57;font-weight:650;cursor:pointer;margin:.25rem}button:focus-visible,input:focus-visible{outline:3px solid #6745ad}#catalogo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}article,section#gestion,section#detalle{background:white;border:1px solid #d5def5;padding:16px;border-radius:10px;margin-top:12px}article h3{margin:0;color:#345aaf}form{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}#estado{min-height:1.6em;color:#394c70}button[disabled]{opacity:.55;cursor:wait}
```

</details>

<details markdown="1"><summary>tests/api.test.ts</summary>


```typescript
import {it,expect,vi} from "vitest";
import {crearGateway} from "../src/api.js";
it("rechaza un 404",async()=>{const g=crearGateway("http://ejemplo.test",vi.fn(async()=>new Response(null,{status:404})));await expect(g.listar()).rejects.toThrow("HTTP 404");});
it("verifica relacion",async()=>{const g=crearGateway("http://ejemplo.test",vi.fn(async()=>new Response(JSON.stringify([{id:1,juegoId:2,autor:"aula",puntuacion:5,comentario:""}]),{status:200})));await expect(g.resenias(1)).rejects.toThrow();});
```

</details>

<details markdown="1"><summary>tests/dominio.test.ts</summary>


```typescript
import { it,expect } from "vitest";
import { filtrar,ordenar,validarAlta,decodificarJuegos,iniciales } from "../src/dominio.js";
it("filtra sin perder el origen",()=>{expect(filtrar(iniciales,"pri")).toHaveLength(1);expect(iniciales).toHaveLength(2);});
it("ordena copia",()=>{expect(ordenar(iniciales).map(x=>x.precio)).toEqual([0,5]);expect(iniciales[0]?.precio).toBe(5);});
it("rechaza datos externos y valida precio cero",()=>{expect(validarAlta(iniciales[1])).toBe(true);expect(()=>decodificarJuegos([{precio:"0"}])).toThrow();});
```

</details>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-06/' | relative_url }}">← 06 Consulta HTTP</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><span>Fin del recorrido</span></nav>
