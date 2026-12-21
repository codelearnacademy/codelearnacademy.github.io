---
layout: lesson
route: typescript
title: Hito 02 · Catálogo de consola
search_title: TypeScript · Hito 02 · Catálogo de consola
search_description: Mantener una colección de objetos, recorrerla, filtrar por precio,
  ordenar una copia y calcular total.
permalink: /typescript/proyectos/hito-02/
lesson_id: leccion07
lesson_number: '07'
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

<nav class="cla-breadcrumb" aria-label="Ruta de navegación"><a href="{{ '/typescript/' | relative_url }}">TypeScript</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/' | relative_url }}">PIXEL PLAY</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/hito-02/' | relative_url }}">Hito 02</a></nav>

<h1>Catálogo de consola</h1>

<div class="cla-badges"><span class="cla-badge">PIXEL PLAY / HITO 02</span></div>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-01/' | relative_url }}">← 01 Primer programa</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-03/' | relative_url }}">03 Catálogo tipado y modular →</a></nav>


<h2 id="objetivo">Qué construirás</h2>

Mantener una colección de objetos, recorrerla, filtrar por precio, ordenar una copia y calcular total.

**Antes:** <a href="{{ '/typescript/leccion07/' | relative_url }}">Completa la lección 07</a>.


<h2 id="descargas">Proyecto de inicio y solución</h2>


<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/typescript/hito-02-inicio.zip' | relative_url }}" download>Descargar inicio</a> <a href="{{ '/assets/proyectos/typescript/hito-02-solucion.zip' | relative_url }}" download>Descargar solución</a></div>


<h2 id="pasos">Construcción paso a paso</h2>

1. Reemplaza la ficha individual por un array de objetos.
2. Usa filter, sort sobre copia y for...of para mostrar.
3. Calcula total con reduce y semilla 0.


<h2 id="ejecutar">Arranca y verifica</h2>


```bash
npm ci
npm run typecheck
npm start
```

<h2 id="solucion">Solución de referencia por archivos</h2>

Cada fichero completo está en el ZIP de solución. Abre los bloques después de realizar el taller.

<details markdown="1"><summary>src/main.ts</summary>


```typescript
const juegos = [{titulo:"Rally", precio:5},{titulo:"Prisma",precio:0}];
const visibles=juegos.filter(j=>j.precio<=10);
for(const juego of [...visibles].sort((a,b)=>a.precio-b.precio))console.log(juego.titulo,juego.precio);
console.log("Total",visibles.reduce((s,j)=>s+j.precio,0));
```

</details>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><a href="{{ '/typescript/proyectos/hito-01/' | relative_url }}">← 01 Primer programa</a><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-03/' | relative_url }}">03 Catálogo tipado y modular →</a></nav>
