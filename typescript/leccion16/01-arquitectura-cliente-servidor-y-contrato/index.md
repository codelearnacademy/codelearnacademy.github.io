---
layout: lesson
route: typescript
title: 16.1 · Arquitectura cliente-servidor y contrato
search_title: TypeScript · 16.1 · Arquitectura cliente-servidor y contrato
search_description: HTTP transporta peticiones y respuestas. Una petición incluye
  método, URL, cabeceras y, cuando corresponde, cuerpo. La respuesta incluye estado
  y representación. REST organiza recursos; el servidor puede usar cualquier tecnología.
  Python es solo una API educativa local.
permalink: /typescript/leccion16/01-arquitectura-cliente-servidor-y-contrato/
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

<h1>16.1 · Arquitectura cliente-servidor y contrato</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/04-concurrencia-y-estado-asincrono/' | relative_url }}">← 15.4 Concurrencia y estado asíncrono</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/02-fetch-respuesta-json-y-validacion/' | relative_url }}">16.2 Fetch, respuesta JSON y validación →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

HTTP transporta peticiones y respuestas. Una petición incluye método, URL, cabeceras y, cuando corresponde, cuerpo. La respuesta incluye estado y representación. REST organiza recursos; el servidor puede usar cualquier tecnología. Python es solo una API educativa local.

**Sintaxis y herramientas:** Desde api: python pixel_play.py --db laboratorio.db --port 8000. /docs documenta el contrato y /openapi.json lo describe. GET /api/juegos?limite=1 lee una colección.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion16/16-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion16/16-01.svg' | relative_url }}" alt="Ejemplo visual: Arquitectura cliente-servidor y contrato" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Arquitectura cliente-servidor y contrato</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const url = "http://127.0.0.1:8000/api/juegos?limite=1";
const respuesta = await fetch(url);
console.log(respuesta.status, respuesta.headers.get("content-type")?.includes("application/json"));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/16-01/ejemplo.js
```

**Resultado esperado:**


```text
200 true
```

**Cómo interpretar el resultado:**

- Cliente y servidor: Consulta limitada a un recurso.
- URL y contrato REST: Promesa de Response.
- Estado y cabeceras: 200; tipo contiene application/json.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Cliente y servidor:** El cliente solicita recursos mediante HTTP; el servidor procesa la petición y devuelve estado, cabeceras y cuerpo.
- **URL y contrato REST:** La ruta identifica una colección; los parámetros refinan la consulta; el contrato define datos y estados esperados.
- **Estado y cabeceras:** status informa del resultado HTTP; headers.get obtiene la cabecera o null.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No supongas que 404 rechaza fetch. Usa una base de prácticas aislada.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Consulta un id inexistente y muestra estado y ok; no escribas datos.

**Resultado que debes alcanzar:**


```text
404 false
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const respuesta = await fetch("http://127.0.0.1:8000/api/juegos/99999999");
console.log(respuesta.status, respuesta.ok);
```

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/16-01/solucion.js
```

**Resultado:**


```text
404 false
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="16-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="16-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/04-concurrencia-y-estado-asincrono/' | relative_url }}">← 15.4 Concurrencia y estado asíncrono</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/02-fetch-respuesta-json-y-validacion/' | relative_url }}">16.2 Fetch, respuesta JSON y validación →</a></div>
