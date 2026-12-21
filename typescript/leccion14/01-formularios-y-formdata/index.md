---
layout: lesson
route: typescript
title: 14.1 · Formularios y FormData
search_title: TypeScript · 14.1 · Formularios y FormData
search_description: Un formulario emite submit al enviarse. preventDefault evita navegación
  para procesar localmente. FormData recoge campos por name; get puede retornar string,
  File o null. El valor de input number es texto.
permalink: /typescript/leccion14/01-formularios-y-formdata/
lesson_id: leccion14
lesson_number: '14'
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

<h1>14.1 · Formularios y FormData</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion13/03-estado-filtros-y-funcion-de-render/' | relative_url }}">← 13.3 Estado, filtros y función de render</a><a href="{{ '/typescript/leccion14/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion14/02-json-serializacion-y-deserializacion/' | relative_url }}">14.2 JSON, serialización y deserialización →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un formulario emite submit al enviarse. preventDefault evita navegación para procesar localmente. FormData recoge campos por name; get puede retornar string, File o null. El valor de input number es texto.

**Sintaxis y herramientas:** new FormData(form); datos.get(&quot;titulo&quot;); typeof valor === &quot;string&quot;; Number(valor); Number.isFinite.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion14/14-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion14/14-01.svg' | relative_url }}" alt="Ejemplo visual: Formularios y FormData" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Formularios y FormData</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const form = document.querySelector("#juego");
const salida = document.querySelector("#salida");
if (form instanceof HTMLFormElement && salida) {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(form);
    const valor = datos.get("precio");
    if (typeof valor !== "string" || valor.trim() === "") { salida.textContent = "Precio obligatorio"; return; }
    const precio = Number(valor);
    salida.textContent = Number.isFinite(precio) && precio >= 0 ? String(precio) : "Precio invalido";
  });
}
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-01/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><form id="juego"><label for="precio">Precio</label><input id="precio" name="precio"><button>Guardar</button></form><p id="salida" role="status"></p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/14-01/index.html (usa el puerto real de Vite).

**Resultado esperado:**

Vacío: Precio obligatorio. 0: 0. -1: Precio invalido.

**Cómo interpretar el resultado:**

- submit y preventDefault: Permanece en la página.
- FormData.get: Texto del precio o null.
- Conversión y validación: 0 válido; -1 inválido.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **submit y preventDefault:** Interceptamos el envío del formulario para evitar navegación o recarga y validar en el cliente.
- **FormData.get:** Recupera el valor de un campo por name; puede ser string, File o null. Una cadena vacía requiere tratamiento especial.
- **Conversión y validación:** Primero se distingue vacío, después Number y Number.isFinite comprueban valor; 0 es válido y -1 no.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Number(&quot;&quot;) es 0: valida vacío antes de convertir. No confundas validación local con validación de servidor.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Añade validación de título no vacío y muestra Titulo: precio cuando ambos son válidos.

**Resultado que debes alcanzar:**

Rally y 0: Rally: 0.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const form = document.querySelector("#juego");
const salida = document.querySelector("#salida");
if (form instanceof HTMLFormElement && salida) {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(form);
    const titulo = datos.get("titulo"); const valor = datos.get("precio");
    if (typeof titulo !== "string" || titulo.trim() === "" || typeof valor !== "string" || valor.trim() === "") { salida.textContent = "Campos obligatorios"; return; }
    const precio = Number(valor);
    salida.textContent = Number.isFinite(precio) && precio >= 0 ? titulo + ": " + precio : "Precio invalido";
  });
}
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-01/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><form id="juego"><label for="titulo">Título</label><input id="titulo" name="titulo"><label for="precio">Precio</label><input id="precio" name="precio"><button>Guardar</button></form><p id="salida" role="status"></p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/14-01/solucion.html (usa el puerto real de Vite).

**Resultado:**

Rally y 0: Rally: 0.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="14-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="14-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion13/03-estado-filtros-y-funcion-de-render/' | relative_url }}">← 13.3 Estado, filtros y función de render</a><a href="{{ '/typescript/leccion14/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion14/02-json-serializacion-y-deserializacion/' | relative_url }}">14.2 JSON, serialización y deserialización →</a></div>
