---
layout: lesson
route: typescript
title: 16.2 · Fetch, respuesta JSON y validación
search_title: TypeScript · 16.2 · Fetch, respuesta JSON y validación
search_description: fetch retorna Promise<Response>; resuelve para respuestas HTTP
  de error y puede rechazar por red o cancelación. Response.ok indica 2xx. json consume
  el cuerpo y puede fallar. Valida datos desconocidos antes de acceder.
permalink: /typescript/leccion16/02-fetch-respuesta-json-y-validacion/
lesson_id: leccion16
lesson_number: '16'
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

<h1>16.2 · Fetch, respuesta JSON y validación</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/01-arquitectura-cliente-servidor-y-contrato/' | relative_url }}">← 16.1 Arquitectura cliente-servidor y contrato</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/03-http-desde-navegador-y-cors/' | relative_url }}">16.3 HTTP desde navegador y CORS →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

fetch retorna Promise&lt;Response&gt;; resuelve para respuestas HTTP de error y puede rechazar por red o cancelación. Response.ok indica 2xx. json consume el cuerpo y puede fallar. Valida datos desconocidos antes de acceder.

**Sintaxis y herramientas:** await fetch(url); if (!respuesta.ok) throw new Error(...); const dato: unknown = await respuesta.json(); Array.isArray y guardas.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion16/16-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion16/16-02.svg' | relative_url }}" alt="Ejemplo visual: Fetch, respuesta JSON y validación" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Fetch, respuesta JSON y validación</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { id: number; titulo: string; precio: number; genero: string; desarrolladora: string }
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null && "id" in x && typeof x.id === "number" && Number.isSafeInteger(x.id) && x.id > 0 && "titulo" in x && typeof x.titulo === "string" && "precio" in x && typeof x.precio === "number" && Number.isFinite(x.precio) && x.precio >= 0 && "genero" in x && typeof x.genero === "string" && "desarrolladora" in x && typeof x.desarrolladora === "string";
}
const r = await fetch("http://127.0.0.1:8000/api/juegos/1");
if (!r.ok) throw new Error("HTTP " + r.status);
const dato: unknown = await r.json();
if (!esJuego(dato)) throw new Error("Contrato invalido");
console.log(dato.id, typeof dato.precio);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/16-02/ejemplo.js
```

**Resultado esperado:**


```text
1 number
```

**Cómo interpretar el resultado:**

- Fetch y respuesta: Con 200 sigue; con 404 lanza error.
- json y unknown: Dato recibido, todavía no verificado.
- Guarda del contrato: Si válido: 1 number.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Fetch y respuesta:** fetch devuelve una promesa de Response; un 404 no rechaza por sí mismo. Se comprueba ok antes de procesar.
- **json y unknown:** json() analiza el cuerpo de forma asíncrona; se considera unknown porque el servidor podría enviar datos incompatibles.
- **Guarda del contrato:** esJuego verifica id, titulo, precio, genero y desarrolladora en ejecución; solo si devuelve true se usan como Juego.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No uses as Juego para aceptar cualquier JSON. Response.json no garantiza el contrato.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Añade tratamiento de 404 y muestra HTTP 404 sin intentar leer datos del juego.

**Resultado que debes alcanzar:**


```text
HTTP 404
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
try {
  const r = await fetch("http://127.0.0.1:8000/api/juegos/99999999");
  if (!r.ok) throw new Error("HTTP " + r.status);
  const dato: unknown = await r.json();
  console.log(typeof dato);
} catch (error) { console.log(error instanceof Error ? error.message : "Desconocido"); }
```

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/16-02/solucion.js
```

**Resultado:**


```text
HTTP 404
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="16-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="16-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/01-arquitectura-cliente-servidor-y-contrato/' | relative_url }}">← 16.1 Arquitectura cliente-servidor y contrato</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/03-http-desde-navegador-y-cors/' | relative_url }}">16.3 HTTP desde navegador y CORS →</a></div>
