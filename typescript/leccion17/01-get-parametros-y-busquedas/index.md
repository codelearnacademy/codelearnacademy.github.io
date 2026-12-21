---
layout: lesson
route: typescript
title: 17.1 · GET, parámetros y búsquedas
search_title: TypeScript · 17.1 · GET, parámetros y búsquedas
search_description: GET solicita representación de un recurso o colección; 200 con
  [] indica lista válida sin resultados, no un 404. URLSearchParams codifica valores
  de parámetros y conserva nombres del contrato.
permalink: /typescript/leccion17/01-get-parametros-y-busquedas/
lesson_id: leccion17
lesson_number: '17'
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

<h1>17.1 · GET, parámetros y búsquedas</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/06-apierror-y-pruebas-de-errores-http/' | relative_url }}">← 16.6 ApiError y pruebas de errores HTTP</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/02-post-json-y-creacion-de-recursos/' | relative_url }}">17.2 POST, JSON y creación de recursos →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

GET solicita representación de un recurso o colección; 200 con [] indica lista válida sin resultados, no un 404. URLSearchParams codifica valores de parámetros y conserva nombres del contrato.

**Sintaxis y herramientas:** new URLSearchParams({ genero: &quot;Aventura&quot;, limite: &quot;2&quot; }); fetch(base + &quot;?&quot; + params); Response.ok.

El recurso de colección devuelve un array; el recurso individual se consulta con /api/juegos/{id}. Los filtros documentados son genero, desarrolladora y limite. No inventes parámetros de paginación u ordenación no soportados. El ejemplo CRUD de 17.5 valida ambos formatos.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion17/17-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion17/17-01.svg' | relative_url }}" alt="Ejemplo visual: GET, parámetros y búsquedas" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: GET, parámetros y búsquedas</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const params = new URLSearchParams({ genero: "Aventura", limite: "2" });
const respuesta = await fetch("http://127.0.0.1:8000/api/juegos?" + params);
if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
const datos: unknown = await respuesta.json();
console.log(Array.isArray(datos) && datos.length <= 2);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-01/ejemplo.js
```

**Resultado esperado:**


```text
true
```

**Cómo interpretar el resultado:**

- GET: Colección de hasta 2 objetos.
- URLSearchParams: genero=Aventura&amp;limite=2
- Array.isArray: true

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **GET:** Consulta el estado de un recurso sin solicitar modificación; los filtros se envían en la URL.
- **URLSearchParams:** Codifica de forma correcta las claves y valores de búsqueda, incluidos caracteres especiales.
- **Array.isArray:** Comprueba que el dato real es un array; length permite verificar la cantidad solicitada.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No introduzcas tilde en genero o limite: son nombres del contrato.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Consulta un género inexistente, comprueba estado y longitud de la colección.

**Resultado que debes alcanzar:**


```text
200 true
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const params = new URLSearchParams({ genero: "NoExisteLab", limite: "2" });
const r = await fetch("http://127.0.0.1:8000/api/juegos?" + params);
const lista: unknown = await r.json();
console.log(r.status, Array.isArray(lista) && lista.length === 0);
```

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-01/solucion.js
```

**Resultado:**


```text
200 true
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="17-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="17-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/06-apierror-y-pruebas-de-errores-http/' | relative_url }}">← 16.6 ApiError y pruebas de errores HTTP</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/02-post-json-y-creacion-de-recursos/' | relative_url }}">17.2 POST, JSON y creación de recursos →</a></div>
