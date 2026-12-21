---
layout: lesson
route: typescript
title: Hito 03 · Catálogo tipado y modular
search_title: TypeScript · Hito 03 · Catálogo tipado y modular
search_description: Extraer interfaz Juego, datos y operaciones a dominio.ts; importar
  en main.ts; probar filtro y validación.
permalink: /typescript/proyectos/hito-03/
lesson_id: leccion11
lesson_number: '11'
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

<nav class="cla-breadcrumb" aria-label="Ruta de navegación"><a href="{{ '/typescript/' | relative_url }}">TypeScript</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/' | relative_url }}">PIXEL PLAY</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/hito-03/' | relative_url }}">Hito 03</a></nav>

<h1>Catálogo tipado y modular</h1>

<div class="cla-badges"><span class="cla-badge">PIXEL PLAY / HITO 03</span></div>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-02/' | relative_url }}">← 02 Catálogo de consola</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-04/' | relative_url }}">04 Catálogo visual →</a></nav>


<h2 id="objetivo">Qué construirás</h2>

Extraer interfaz Juego, datos y operaciones a dominio.ts; importar en main.ts; probar filtro y validación.

**Antes:** <a href="{{ '/typescript/leccion11/' | relative_url }}">Completa la lección 11</a>.


<h2 id="descargas">Proyecto de inicio y solución</h2>


<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/typescript/hito-03-inicio.zip' | relative_url }}" download>Descargar inicio</a> <a href="{{ '/assets/proyectos/typescript/hito-03-solucion.zip' | relative_url }}" download>Descargar solución</a></div>


<h2 id="pasos">Construcción paso a paso</h2>

1. Crea src/dominio.ts con interfaz Juego, datos iniciales y operaciones.
2. Importa funciones desde src/main.ts; no mezcles representación y cálculo.
3. Crea tests/dominio.test.ts con casos límite.


<h2 id="ejecutar">Arranca y verifica</h2>


```bash
npm ci
npm run typecheck
npm start
```

```bash
npm test
```


<h2 id="solucion">Solución de referencia por archivos</h2>

Cada fichero completo está en el ZIP de solución. Abre los bloques después de realizar el taller.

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
import { iniciales, filtrar, ordenar } from "./dominio.js";
for(const j of ordenar(filtrar(iniciales,"")))console.log(j.titulo,j.precio);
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

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-02/' | relative_url }}">← 02 Catálogo de consola</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-04/' | relative_url }}">04 Catálogo visual →</a></nav>
