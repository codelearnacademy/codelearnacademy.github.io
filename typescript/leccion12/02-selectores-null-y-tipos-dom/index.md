---
layout: lesson
route: typescript
title: 12.2 · Selectores, null y tipos DOM
search_title: TypeScript · 12.2 · Selectores, null y tipos DOM
search_description: querySelector busca el primer elemento que coincide con CSS; puede
  devolver null. getElementById busca por id. Un parámetro genérico no verifica el
  objeto real; instanceof permite comprobar la clase del nodo.
permalink: /typescript/leccion12/02-selectores-null-y-tipos-dom/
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

<h1>12.2 · Selectores, null y tipos DOM</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion12/01-html-css-vite-y-documento/' | relative_url }}">← 12.1 HTML, CSS, Vite y documento</a><a href="{{ '/typescript/leccion12/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion12/03-crear-nodos-y-renderizado-seguro/' | relative_url }}">12.3 Crear nodos y renderizado seguro →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

querySelector busca el primer elemento que coincide con CSS; puede devolver null. getElementById busca por id. Un parámetro genérico no verifica el objeto real; instanceof permite comprobar la clase del nodo.

**Sintaxis y herramientas:** document.getElementById(&quot;precio&quot;); querySelector(&quot;#precio&quot;); instanceof HTMLInputElement; value es texto.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion12/12-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion12/12-02.svg' | relative_url }}" alt="Ejemplo visual: Selectores, null y tipos DOM" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Selectores, null y tipos DOM</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const control = document.querySelector("#precio");
const salida = document.getElementById("salida");
if (control instanceof HTMLInputElement && salida) {
  salida.textContent = "Precio: " + control.value;
}
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-02/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><label for="precio">Precio</label><input id="precio" value="5"><p id="salida" role="status"></p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/12-02/index.html (usa el puerto real de Vite).

**Resultado esperado:**

Precio: 5.

**Cómo interpretar el resultado:**

- Selectores: Elemento de salida o null.
- instanceof: true para el campo.
- value y renderizado: Precio: 5

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Selectores:** querySelector acepta selectores CSS; getElementById busca directamente por identificador.
- **instanceof:** Comprueba en ejecución si el nodo es un HTMLInputElement y permite acceder a value con seguridad.
- **value y renderizado:** value de un input es texto incluso si representa un número; se muestra como resultado en el documento.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No uses ! para ocultar que podría faltar un nodo. No confundas id con selector CSS.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Usa un selector inexistente y muestra un mensaje en salida sin acceso a null.

**Resultado que debes alcanzar:**

No encontrado.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const control = document.querySelector("#ausente");
const salida = document.getElementById("salida");
if (salida) salida.textContent = control ? "Encontrado" : "No encontrado";
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/12-02/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><label for="precio">Precio</label><input id="precio" value="5"><p id="salida" role="status"></p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/12-02/solucion.html (usa el puerto real de Vite).

**Resultado:**

No encontrado.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="12-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="12-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion12/01-html-css-vite-y-documento/' | relative_url }}">← 12.1 HTML, CSS, Vite y documento</a><a href="{{ '/typescript/leccion12/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion12/03-crear-nodos-y-renderizado-seguro/' | relative_url }}">12.3 Crear nodos y renderizado seguro →</a></div>
