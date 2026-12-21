---
layout: lesson
route: typescript
title: 12.1 · HTML, CSS, Vite y documento
search_title: TypeScript · 12.1 · HTML, CSS, Vite y documento
search_description: El navegador interpreta HTML y construye el árbol DOM. CSS controla
  la presentación. Vite transforma módulos TS a JavaScript durante desarrollo; tsc
  sigue comprobando tipos. El script module se ejecuta tras analizar el documento.
permalink: /typescript/leccion12/01-html-css-vite-y-documento/
lesson_id: leccion12
lesson_number: '12'
lessons:
- id: concepto
  title: Concepto y sintaxis
- id: ejemplo
  title: Ejemplo práctico
- id: resultado
  title: Ejecución y resultado
- id: practica
  title: Práctica y solución
---

<script src="{{ '/assets/js/typescript-copiar.js' | relative_url }}" defer></script>

<h1>12.1 · HTML, CSS, Vite y documento</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/04-pruebas-unitarias-con-vitest/' | relative_url }}">← 11.4 Pruebas unitarias con Vitest</a><a href="{{ '/typescript/leccion12/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion12/02-selectores-null-y-tipos-dom/' | relative_url }}">12.2 Selectores, null y tipos DOM →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El navegador interpreta HTML y construye el árbol DOM. CSS controla la presentación. Vite transforma módulos TS a JavaScript durante desarrollo; tsc sigue comprobando tipos. El script module se ejecuta tras analizar el documento.

**Sintaxis y herramientas:** document.querySelector(selector): Element | null. textContent lee/escribe texto. Abre index.html mediante Vite, no file://.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion12/12-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion12/12-01.svg' | relative_url }}" alt="Ejemplo visual: HTML, CSS, Vite y documento" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: HTML, CSS, Vite y documento</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo = document.querySelector("#titulo");
if (titulo) titulo.textContent = "PIXEL PLAY";
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-01/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1 id="titulo"></h1></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/12-01/index.html (usa el puerto real de Vite).

**Resultado esperado:**

El encabezado muestra PIXEL PLAY.

**Cómo interpretar el resultado:**

- HTML y CSS: Encabezado localizable.
- document y querySelector: Elemento h1 si existe.
- textContent: Encabezado: PIXEL PLAY

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **HTML y CSS:** HTML estructura elementos; CSS define su presentación. TypeScript añade comportamiento a través del JavaScript emitido.
- **document y querySelector:** document representa el DOM; querySelector busca el primer elemento que coincide con el selector o devuelve null.
- **textContent:** Actualiza el contenido textual del nodo sin interpretar HTML. Se comprueba antes que el elemento existe.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>document no existe en Node. Si abres el HTML como archivo local, el navegador no transforma TS.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Añade un párrafo #precio y muestra 5 EUR.

**Resultado que debes alcanzar:**

Encabezado y precio 5 EUR.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo = document.querySelector("#titulo");
const precio = document.querySelector("#precio");
if (titulo) titulo.textContent = "PIXEL PLAY";
if (precio) precio.textContent = "5 EUR";
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-01/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1 id="titulo"></h1><p id="precio"></p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/12-01/solucion.html (usa el puerto real de Vite).

**Resultado:**

Encabezado y precio 5 EUR.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="12-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="12-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/04-pruebas-unitarias-con-vitest/' | relative_url }}">← 11.4 Pruebas unitarias con Vitest</a><a href="{{ '/typescript/leccion12/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion12/02-selectores-null-y-tipos-dom/' | relative_url }}">12.2 Selectores, null y tipos DOM →</a></div>
