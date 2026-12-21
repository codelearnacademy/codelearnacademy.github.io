---
layout: lesson
route: typescript
title: 17.3 · PUT y PATCH
search_title: TypeScript · 17.3 · PUT y PATCH
search_description: PUT envía la representación de sustitución admitida por el contrato;
  PATCH describe cambios parciales. PUT es idempotente en efecto pretendido, PATCH
  no necesariamente. En PIXEL PLAY PATCH permite precio y genero. Usa un juego propio
  de laboratorio, no registros compartidos.
permalink: /typescript/leccion17/03-put-y-patch/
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

<h1>17.3 · PUT y PATCH</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/02-post-json-y-creacion-de-recursos/' | relative_url }}">← 17.2 POST, JSON y creación de recursos</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/04-delete-204-y-resenas-relacionadas/' | relative_url }}">17.4 DELETE, 204 y reseñas relacionadas →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

PUT envía la representación de sustitución admitida por el contrato; PATCH describe cambios parciales. PUT es idempotente en efecto pretendido, PATCH no necesariamente. En PIXEL PLAY PATCH permite precio y genero. Usa un juego propio de laboratorio, no registros compartidos.

**Sintaxis y herramientas:** GET y POST ya se conocen. Para disponer de un id propio, crea primero un registro temporal; luego PUT o PATCH. Un campo omitido en PATCH conserva su valor.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion17/17-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion17/17-03.svg' | relative_url }}" alt="Ejemplo visual: PUT y PATCH" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: PUT y PATCH</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio");
const base = "http://127.0.0.1:8000/api/juegos";
const headers = { "Content-Type":"application/json" };
const juego = { titulo:"Lab " + crypto.randomUUID(), genero:"Aventura", precio:5, desarrolladora:"Aula" };
const alta = await fetch(base, { method:"POST", headers, body:JSON.stringify(juego) });
const ruta = alta.headers.get("location");
if (alta.status !== 201 || !ruta) throw new Error("No creado");
const url = new URL(ruta, base);
const put = await fetch(url, { method:"PUT", headers, body:JSON.stringify({...juego, precio:10}) });
const patch = await fetch(url, { method:"PATCH", headers, body:JSON.stringify({precio:0}) });
console.log(put.status, patch.status);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-03/ejemplo.js --escritura
```

**Resultado esperado:**


```text
200 200
```

**Cómo interpretar el resultado:**

- PUT: PUT 200
- PATCH: PATCH 200
- URL del recurso: URL del juego recién creado.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **PUT:** Envía una representación completa de los campos editables del recurso localizado; los campos requeridos deben estar presentes.
- **PATCH:** Envía los cambios parciales según el contrato de la API; aquí solo modifica precio.
- **URL del recurso:** Location de la creación identifica el recurso de laboratorio; new URL resuelve la ruta relativa.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No confundas omitir un campo con enviar null. Un precio cero válido no debe desaparecer por usar if(precio).</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea tu juego y cambia únicamente genero con PATCH. Comprueba estado 200.

**Resultado que debes alcanzar:**


```text
200
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio");
const base = "http://127.0.0.1:8000/api/juegos";
const headers = { "Content-Type":"application/json" };
const alta = await fetch(base, {method:"POST",headers,body:JSON.stringify({titulo:"Lab "+crypto.randomUUID(),genero:"Aventura",precio:5,desarrolladora:"Aula"})});
const ruta = alta.headers.get("location");
if (alta.status !== 201 || !ruta) throw new Error("No creado");
const r = await fetch(new URL(ruta, base), {method:"PATCH",headers,body:JSON.stringify({genero:"Carreras"})});
console.log(r.status);
```

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-03/solucion.js --escritura
```

**Resultado:**


```text
200
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="17-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="17-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/02-post-json-y-creacion-de-recursos/' | relative_url }}">← 17.2 POST, JSON y creación de recursos</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/04-delete-204-y-resenas-relacionadas/' | relative_url }}">17.4 DELETE, 204 y reseñas relacionadas →</a></div>
