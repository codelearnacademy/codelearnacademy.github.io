---
layout: lesson
route: typescript
title: Hito 06 · Consulta HTTP
search_title: TypeScript · Hito 06 · Consulta HTTP
search_description: Mantener gestión local y añadir consulta remota de solo lectura,
  con estados de carga, vacío y error.
permalink: /typescript/proyectos/hito-06/
lesson_id: leccion16
lesson_number: '16'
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

<nav class="cla-breadcrumb" aria-label="Ruta de navegación"><a href="{{ '/typescript/' | relative_url }}">TypeScript</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/' | relative_url }}">PIXEL PLAY</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/hito-06/' | relative_url }}">Hito 06</a></nav>

<h1>Consulta HTTP</h1>

<div class="cla-badges"><span class="cla-badge">PIXEL PLAY / HITO 06</span></div>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-05/' | relative_url }}">← 05 Gestión local</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-07/' | relative_url }}">07 PIXEL PLAY conectado →</a></nav>


<h2 id="objetivo">Qué construirás</h2>

Mantener gestión local y añadir consulta remota de solo lectura, con estados de carga, vacío y error.

**Antes:** <a href="{{ '/typescript/leccion16/' | relative_url }}">Completa la lección 16</a>.


<h2 id="descargas">Proyecto de inicio y solución</h2>


<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/typescript/hito-06-inicio.zip' | relative_url }}" download>Descargar inicio</a> <a href="{{ '/assets/proyectos/typescript/hito-06-solucion.zip' | relative_url }}" download>Descargar solución</a></div>


<h2 id="pasos">Construcción paso a paso</h2>

1. Mantén el CRUD local. Añade src/api.ts con una consulta GET y validación.
2. Añade botón de consulta remota y estado separado a index.html.
3. Inicia API educativa; muestra carga, resultados y error sin alterar el catálogo local.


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


<h2 id="solucion">Solución de referencia por archivos</h2>

Cada fichero completo está en el ZIP de solución. Abre los bloques después de realizar el taller.

<details markdown="1"><summary>index.html</summary>


```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY</title><link rel="stylesheet" href="/styles.css"><main><header><span>PIXEL PLAY</span><h1>Catálogo de videojuegos</h1></header><label for="buscar">Buscar título</label><input id="buscar" type="search"><button id="orden" type="button">Ordenar por precio</button><p id="estado" role="status"></p><section id="catalogo" aria-label="Videojuegos"></section><section id="gestion"><h2>Gestionar juego</h2><form id="form-juego"><label for="titulo">Título</label><input id="titulo" name="titulo" required maxlength="80"><label for="genero">Género</label><input id="genero" name="genero" required maxlength="30"><label for="precio">Precio</label><input id="precio" name="precio" type="number" step="0.01" min="0" max="99999.99" required><label for="desarrolladora">Desarrolladora</label><input id="desarrolladora" name="desarrolladora" required maxlength="60"><button id="guardar" type="submit">Guardar</button><button id="cancelar" type="button">Cancelar edición</button></form></section><button type="button" id="remoto">Consultar API de prueba (solo lectura)</button><p id="estado-remoto" role="status"></p></main><script type="module" src="/src/main.ts"></script></html>
```

</details>

<details markdown="1"><summary>src/almacen.ts</summary>


```typescript
import { decodificarJuegos, iniciales, type Juego } from "./dominio.js";
const clave="pixel-play.catalogo";
export function cargar():Juego[] {
  try {
    const texto=localStorage.getItem(clave);
    return texto===null ? structuredClone(iniciales) : decodificarJuegos(JSON.parse(texto) as unknown);
  } catch { return structuredClone(iniciales); }
}
export function guardar(juegos:Juego[]):void { localStorage.setItem(clave,JSON.stringify(juegos)); }
```

</details>

<details markdown="1"><summary>src/api.ts</summary>


```typescript
import { decodificarJuegos, type Juego } from "./dominio.js";
const base=(import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/,"");
export async function consultarCatalogo():Promise<Juego[]> {
 const respuesta=await fetch(base+"/api/juegos");
 if(!respuesta.ok) throw new Error("HTTP "+respuesta.status);
 const datos:unknown=await respuesta.json();
 return decodificarJuegos(datos);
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
import { cargar, guardar } from "./almacen.js";
import { consultarCatalogo } from "./api.js";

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
let juegos:Juego[] = cargar();
let porPrecio=false;
let editando:number|null=null;
const form=elemento("form-juego");
if(!(form instanceof HTMLFormElement)) throw new Error("Falta formulario");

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

function persistir(nuevos:Juego[]):void { guardar(nuevos); juegos=nuevos;render(); }
function borrar(id:number):void{
 if(!confirm("Borrar juego local?"))return;
 try{persistir(juegos.filter(j=>j.id!==id));if(editando===id)limpiar();}catch{estado.textContent="No se pudo guardar";}
}
form.addEventListener("submit",evento=>{
 evento.preventDefault();
 try {
  const alta=leerAlta();
  const id=editando??(Math.max(0,...juegos.map(j=>j.id))+1);
  persistir(editando===null?[...juegos,{id,...alta}]:juegos.map(j=>j.id===id?{id,...alta}:j));
  limpiar();
 }catch(error){estado.textContent=error instanceof Error?error.message:"Error";}
});

elemento("remoto").addEventListener("click",()=>{
 const salida=elemento("estado-remoto");salida.textContent="Cargando...";
 void (async()=>{try{const lista=await consultarCatalogo();salida.textContent=lista.length?lista.map(j=>j.titulo).join(", "):"Sin resultados";}catch(error){salida.textContent=error instanceof Error?error.message:"Error";}})();
});
render();
```

</details>

<details markdown="1"><summary>styles.css</summary>


```css
*{box-sizing:border-box}body{margin:0;background:#f3f5ff;color:#182b57;font:16px/1.6 system-ui,sans-serif}main{max-width:950px;margin:auto;padding:24px}header{background:#192b57;color:white;padding:20px;border-radius:12px;margin-bottom:20px}header span{font-weight:bold;letter-spacing:2px;color:#8af2d4}h1{margin:.4em 0}input,button,textarea{font:inherit;padding:.5rem;border:1px solid #7081a3;border-radius:6px;max-width:100%}button{background:#dce7ff;color:#182b57;font-weight:650;cursor:pointer;margin:.25rem}button:focus-visible,input:focus-visible{outline:3px solid #6745ad}#catalogo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}article,section#gestion,section#detalle{background:white;border:1px solid #d5def5;padding:16px;border-radius:10px;margin-top:12px}article h3{margin:0;color:#345aaf}form{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}#estado{min-height:1.6em;color:#394c70}button[disabled]{opacity:.55;cursor:wait}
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

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-05/' | relative_url }}">← 05 Gestión local</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-07/' | relative_url }}">07 PIXEL PLAY conectado →</a></nav>
