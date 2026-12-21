---
layout: lesson
route: typescript
title: 12.3 · Crear nodos y renderizado seguro
search_title: TypeScript · 12.3 · Crear nodos y renderizado seguro
search_description: createElement crea un nodo; append añade hijos; replaceChildren
  sustituye su contenido. textContent no interpreta etiquetas HTML. Separar función
  de render y datos permite reutilizarla.
permalink: /typescript/leccion12/03-crear-nodos-y-renderizado-seguro/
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

<h1>12.3 · Crear nodos y renderizado seguro</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion12/02-selectores-null-y-tipos-dom/' | relative_url }}">← 12.2 Selectores, null y tipos DOM</a><a href="{{ '/typescript/leccion12/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion13/01-eventos-callbacks-y-contador/' | relative_url }}">13.1 Eventos, callbacks y contador →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

createElement crea un nodo; append añade hijos; replaceChildren sustituye su contenido. textContent no interpreta etiquetas HTML. Separar función de render y datos permite reutilizarla.

**Sintaxis y herramientas:** document.createElement(&quot;li&quot;); nodo.textContent = valor; lista.replaceChildren(...nodos).

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion12/12-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion12/12-03.svg' | relative_url }}" alt="Ejemplo visual: Crear nodos y renderizado seguro" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Crear nodos y renderizado seguro</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const lista = document.querySelector("#catalogo");
const juegos = ["Rally", "<b>Prisma</b>"];
if (lista) {
  const nodos = juegos.map((titulo) => {
    const li = document.createElement("li");
    li.textContent = titulo;
    return li;
  });
  lista.replaceChildren(...nodos);
}
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-03/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1>Catálogo</h1><ul id="catalogo"></ul></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/12-03/index.html (usa el puerto real de Vite).

**Resultado esperado:**

Dos elementos: Rally y literalmente &lt;b&gt;Prisma&lt;/b&gt;.

**Cómo interpretar el resultado:**

- createElement: Elemento li.
- map y textContent: &lt;b&gt;Prisma&lt;/b&gt; literal.
- replaceChildren y spread: Dos elementos: Rally y &lt;b&gt;Prisma&lt;/b&gt;.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **createElement:** Crea un nodo en memoria, todavía no conectado al documento.
- **map y textContent:** Transforma cada título en un nodo textual; a diferencia de innerHTML no interpreta marcas en el título.
- **replaceChildren y spread:** Sustituye los hijos actuales por los nodos pasados como argumentos; ... distribuye un array.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No uses innerHTML para interpolar datos externos: podrían convertirse en marcado.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Representa tres videojuegos y verifica que no se crean etiquetas a partir de los datos.

**Resultado que debes alcanzar:**

Tres elementos visibles.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const lista = document.querySelector("#catalogo");
if (lista) {
  lista.replaceChildren(...["Rally", "Prisma", "Pixel"].map((titulo) => {
    const li = document.createElement("li"); li.textContent = titulo; return li;
  }));
}
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-03/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1>Catálogo</h1><ul id="catalogo"></ul></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/12-03/solucion.html (usa el puerto real de Vite).

**Resultado:**

Tres elementos visibles.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="12-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="12-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion12/02-selectores-null-y-tipos-dom/' | relative_url }}">← 12.2 Selectores, null y tipos DOM</a><a href="{{ '/typescript/leccion12/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion13/01-eventos-callbacks-y-contador/' | relative_url }}">13.1 Eventos, callbacks y contador →</a></div>
