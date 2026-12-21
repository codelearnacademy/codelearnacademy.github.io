---
layout: lesson
route: typescript
title: 13.3 · Estado, filtros y función de render
search_title: TypeScript · 13.3 · Estado, filtros y función de render
search_description: El estado contiene datos de la vista. Un evento modifica estado
  y el render traduce esos datos a nodos. Filtrar crea una vista sin destruir el catálogo
  original.
permalink: /typescript/leccion13/03-estado-filtros-y-funcion-de-render/
lesson_id: leccion13
lesson_number: '13'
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

<h1>13.3 · Estado, filtros y función de render</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion13/02-propagacion-teclado-y-accesibilidad/' | relative_url }}">← 13.2 Propagación, teclado y accesibilidad</a><a href="{{ '/typescript/leccion13/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion14/01-formularios-y-formdata/' | relative_url }}">14.1 Formularios y FormData →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El estado contiene datos de la vista. Un evento modifica estado y el render traduce esos datos a nodos. Filtrar crea una vista sin destruir el catálogo original.

**Sintaxis y herramientas:** let filtro = &quot;&quot;; render(); input.addEventListener(&quot;input&quot;, ...); filter y map ya se conocen.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion13/13-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion13/13-03.svg' | relative_url }}" alt="Ejemplo visual: Estado, filtros y función de render" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Estado, filtros y función de render</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juegos = ["Rally", "Prisma"];
const input = document.querySelector("#buscar");
const lista = document.querySelector("#lista");
function render(filtro: string): void {
  if (!lista) return;
  lista.textContent = juegos.filter((j) => j.toLowerCase().includes(filtro.toLowerCase())).join(", ");
}
if (input instanceof HTMLInputElement) { input.addEventListener("input", () => render(input.value)); }
render("");
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-03/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><label for="buscar">Buscar</label><input id="buscar"><p id="lista" role="status"></p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/13-03/index.html (usa el puerto real de Vite).

**Resultado esperado:**

Al escribir pri aparece Prisma; al borrar aparecen ambos.

**Cómo interpretar el resultado:**

- Estado y datos: Dos juegos iniciales.
- filter e includes: true
- Evento input y render: Prisma

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Estado y datos:** El array de juegos es la fuente y el texto de búsqueda determina qué se muestra.
- **filter e includes:** Se calcula una lista derivada por coincidencia textual ignorando mayúsculas; no se elimina ningún juego del original.
- **Evento input y render:** input se dispara cuando cambia la entrada; una única función render actualiza la lista desde los datos.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No borres la colección original al aplicar filtros.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Muestra Sin resultados cuando no hay coincidencias.

**Resultado que debes alcanzar:**

Escribe xyz: Sin resultados.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juegos = ["Rally", "Prisma"];
const input = document.querySelector("#buscar");
const lista = document.querySelector("#lista");
function render(filtro: string): void {
  if (!lista) return;
  const visibles = juegos.filter((j) => j.toLowerCase().includes(filtro.toLowerCase()));
  lista.textContent = visibles.length ? visibles.join(", ") : "Sin resultados";
}
if (input instanceof HTMLInputElement) input.addEventListener("input", () => render(input.value));
render("");
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-03/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><label for="buscar">Buscar</label><input id="buscar"><p id="lista" role="status"></p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/13-03/solucion.html (usa el puerto real de Vite).

**Resultado:**

Escribe xyz: Sin resultados.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="13-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="13-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion13/02-propagacion-teclado-y-accesibilidad/' | relative_url }}">← 13.2 Propagación, teclado y accesibilidad</a><a href="{{ '/typescript/leccion13/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion14/01-formularios-y-formdata/' | relative_url }}">14.1 Formularios y FormData →</a></div>
