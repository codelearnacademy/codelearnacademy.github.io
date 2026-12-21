---
layout: lesson
route: typescript
title: Hito 01 · Primer programa
search_title: TypeScript · Hito 01 · Primer programa
search_description: Crear variables titulo, precio y cantidad; calcular importe con
  una función pura y mostrarlo.
permalink: /typescript/proyectos/hito-01/
lesson_id: leccion05
lesson_number: '05'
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

<nav class="cla-breadcrumb" aria-label="Ruta de navegación"><a href="{{ '/typescript/' | relative_url }}">TypeScript</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/' | relative_url }}">PIXEL PLAY</a> <span aria-hidden="true">/</span> <a href="{{ '/typescript/proyectos/hito-01/' | relative_url }}">Hito 01</a></nav>

<h1>Primer programa</h1>

<div class="cla-badges"><span class="cla-badge">PIXEL PLAY / HITO 01</span></div>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><span>Inicio del recorrido</span><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-02/' | relative_url }}">02 Catálogo de consola →</a></nav>


<h2 id="objetivo">Qué construirás</h2>

Crear variables titulo, precio y cantidad; calcular importe con una función pura y mostrarlo.

**Antes:** <a href="{{ '/typescript/leccion05/' | relative_url }}">Completa la lección 05</a>.


<h2 id="descargas">Proyecto de inicio y solución</h2>


<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/typescript/hito-01-inicio.zip' | relative_url }}" download>Descargar inicio</a> <a href="{{ '/assets/proyectos/typescript/hito-01-solucion.zip' | relative_url }}" download>Descargar solución</a></div>


<h2 id="pasos">Construcción paso a paso</h2>

1. Abre src/main.ts. Declara nombre, precio y cantidad.
2. Implementa calcularTotal con parámetros y retorno number.
3. Muestra título e importe con dos decimales.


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
const titulo = "Rally";
const precio = 19.99;
const cantidad = 2;
function calcularTotal(precio: number, cantidad: number): number { return precio * cantidad; }
console.log(titulo, calcularTotal(precio,cantidad).toFixed(2));
```

</details>

<nav class="cla-lesson-nav" aria-label="Navegación de la ruta"><span>Inicio del recorrido</span><a href="{{ '/typescript/proyectos/' | relative_url }}">Todos los hitos</a><a href="{{ '/typescript/proyectos/hito-02/' | relative_url }}">02 Catálogo de consola →</a></nav>
