---
layout: lesson
route: typescript
title: 16.3 · HTTP desde navegador y CORS
search_title: TypeScript · 16.3 · HTTP desde navegador y CORS
search_description: El origen se compone de esquema, host y puerto. El navegador aplica
  restricciones de origen y CORS; el servidor puede permitir lecturas mediante cabeceras.
  Peticiones no simples pueden tener OPTIONS previo. Node no aplica la política CORS
  del navegador.
permalink: /typescript/leccion16/03-http-desde-navegador-y-cors/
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

<h1>16.3 · HTTP desde navegador y CORS</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/02-fetch-respuesta-json-y-validacion/' | relative_url }}">← 16.2 Fetch, respuesta JSON y validación</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/04-validar-contratos-json-con-zod/' | relative_url }}">16.4 Validar contratos JSON con Zod →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El origen se compone de esquema, host y puerto. El navegador aplica restricciones de origen y CORS; el servidor puede permitir lecturas mediante cabeceras. Peticiones no simples pueden tener OPTIONS previo. Node no aplica la política CORS del navegador.

**Sintaxis y herramientas:** fetch desde Vite en localhost:5173 hacia API local :8000. Inspecciona Network, Origin y Access-Control-Allow-Origin. Una cabecera no simple puede provocar preflight.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion16/16-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion16/16-03.svg' | relative_url }}" alt="Ejemplo visual: HTTP desde navegador y CORS" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: HTTP desde navegador y CORS</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const salida = document.querySelector("#salida");
if (salida) {
  try {
    const r = await fetch("http://127.0.0.1:8000/api/juegos?limite=1");
    salida.textContent = "HTTP " + r.status;
  } catch (error) { salida.textContent = error instanceof Error ? error.name : "Fallo"; }
}
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-03/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1>Consulta HTTP</h1><p id="salida" role="status"></p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Arranca la API con la instrucción de la lección 16 en otra terminal. 
```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/16-03/index.html (usa el puerto real de Vite).

**Resultado esperado:**

HTTP 200 con la API iniciada; observa cabeceras en Network.

**Cómo interpretar el resultado:**

- Origen: Orígenes distintos.
- CORS: Permiso esperado en Network.
- Error de transporte: HTTP 200 si todo funciona.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Origen:** Un origen web se compone de esquema, host y puerto; navegador de Vite y API local usan puertos diferentes.
- **CORS:** El servidor debe permitir el origen mediante cabeceras; el navegador aplica la política. Un bloqueo no equivale a un 404.
- **Error de transporte:** Un fallo de red o CORS puede rechazar fetch; catch muestra un nombre de error sin afirmar su causa exacta.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>no-cors no es una forma de leer JSON de un origen que no permite acceso.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Prueba un puerto donde no haya servidor. Captura el rechazo y explica que no es el estado HTTP 404.

**Resultado que debes alcanzar:**

Fallo de red si no hay servidor en 8099.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const salida = document.querySelector("#salida");
if (salida) {
  try { const r = await fetch("http://127.0.0.1:8099/api/juegos"); salida.textContent = String(r.status); }
  catch { salida.textContent = "Fallo de red"; }
}
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-03/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1>Consulta HTTP</h1><p id="salida" role="status"></p></main><script type="module" src="./solucion.ts"></script></html>
```

Arranca la API con la instrucción de la lección 16 en otra terminal. 
```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/16-03/solucion.html (usa el puerto real de Vite).

**Resultado:**

Fallo de red si no hay servidor en 8099.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="16-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="16-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/02-fetch-respuesta-json-y-validacion/' | relative_url }}">← 16.2 Fetch, respuesta JSON y validación</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/04-validar-contratos-json-con-zod/' | relative_url }}">16.4 Validar contratos JSON con Zod →</a></div>
