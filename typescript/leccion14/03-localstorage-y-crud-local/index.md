---
layout: lesson
route: typescript
title: 14.3 · localStorage y CRUD local
search_title: TypeScript · 14.3 · localStorage y CRUD local
search_description: localStorage guarda cadenas por origen y conserva valores entre
  recargas. getItem retorna null si no hay clave. CRUD local consiste en crear, leer,
  actualizar, eliminar una colección y persistirla; el navegador puede denegar almacenamiento.
permalink: /typescript/leccion14/03-localstorage-y-crud-local/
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

<h1>14.3 · localStorage y CRUD local</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion14/02-json-serializacion-y-deserializacion/' | relative_url }}">← 14.2 JSON, serialización y deserialización</a><a href="{{ '/typescript/leccion14/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/01-sincrono-temporizadores-y-event-loop/' | relative_url }}">15.1 Síncrono, temporizadores y Event Loop →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

localStorage guarda cadenas por origen y conserva valores entre recargas. getItem retorna null si no hay clave. CRUD local consiste en crear, leer, actualizar, eliminar una colección y persistirla; el navegador puede denegar almacenamiento.

**Sintaxis y herramientas:** localStorage.getItem(clave); setItem(clave, valor); removeItem(clave). Usa stringify/parse y una guarda para restaurar datos.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion14/14-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion14/14-03.svg' | relative_url }}" alt="Ejemplo visual: localStorage y CRUD local" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: localStorage y CRUD local</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const clave = "pixel-play-lab.genero";
const select = document.querySelector("#genero");
const salida = document.querySelector("#salida");
if (select instanceof HTMLSelectElement && salida) {
  try {
    const anterior = localStorage.getItem(clave);
    select.value = anterior === "Carreras" ? anterior : "Todos";
    salida.textContent = select.value;
    select.addEventListener("change", () => {
      try { localStorage.setItem(clave, select.value); salida.textContent = select.value; }
      catch { salida.textContent = "No se pudo guardar"; }
    });
  } catch { salida.textContent = "Almacenamiento no disponible"; }
}
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-03/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><label for="genero">Género</label><select id="genero"><option>Todos</option><option>Carreras</option></select><p id="salida" role="status"></p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/14-03/index.html (usa el puerto real de Vite).

**Resultado esperado:**

Selecciona Carreras, recarga la página: Carreras.

**Cómo interpretar el resultado:**

- localStorage: Cadena o null.
- setItem y change: Carreras se guarda.
- CRUD local: La clave deja de existir; getItem da null.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **localStorage:** Almacenamiento de cadenas por origen del navegador; persiste al recargar, pero puede estar deshabilitado.
- **setItem y change:** El evento change guarda el nuevo valor bajo una clave específica; el siguiente arranque lee esa clave.
- **CRUD local:** Crear/leer/modificar/eliminar registros locales no necesita REST; removeItem elimina una clave y JSON permite guardar estructuras.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No almacenes secretos. No asumas que los valores guardados cumplen el contrato.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Añade el botón Restablecer que elimine la clave y vuelva a Todos.

**Resultado que debes alcanzar:**

Restablecer: Todos. Recargar: Todos.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const clave = "pixel-play-lab.genero";
const select = document.querySelector("#genero");
const salida = document.querySelector("#salida");
const reset = document.querySelector("#reset");
if (select instanceof HTMLSelectElement && salida && reset) {
  try { select.value = localStorage.getItem(clave) === "Carreras" ? "Carreras" : "Todos"; } catch { select.value = "Todos"; }
  salida.textContent = select.value;
  select.addEventListener("change", () => { try { localStorage.setItem(clave, select.value); salida.textContent = select.value; } catch { salida.textContent = "Error"; } });
  reset.addEventListener("click", () => { try { localStorage.removeItem(clave); select.value = "Todos"; salida.textContent = "Todos"; } catch { salida.textContent = "Error"; } });
}
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-03/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><label for="genero">Género</label><select id="genero"><option>Todos</option><option>Carreras</option></select><button id="reset" type="button">Restablecer</button><p id="salida" role="status"></p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/14-03/solucion.html (usa el puerto real de Vite).

**Resultado:**

Restablecer: Todos. Recargar: Todos.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="14-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="14-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion14/02-json-serializacion-y-deserializacion/' | relative_url }}">← 14.2 JSON, serialización y deserialización</a><a href="{{ '/typescript/leccion14/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/01-sincrono-temporizadores-y-event-loop/' | relative_url }}">15.1 Síncrono, temporizadores y Event Loop →</a></div>
