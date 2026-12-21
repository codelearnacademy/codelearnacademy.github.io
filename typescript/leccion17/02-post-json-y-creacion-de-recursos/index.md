---
layout: lesson
route: typescript
title: 17.2 · POST, JSON y creación de recursos
search_title: TypeScript · 17.2 · POST, JSON y creación de recursos
search_description: POST envía datos para procesamiento y en este contrato crea un
  recurso. JSON.stringify produce el cuerpo; Content-Type indica el formato. El servidor
  asigna id y responde 201 con Location. No confundas DTO de alta y representación
  de lectura.
permalink: /typescript/leccion17/02-post-json-y-creacion-de-recursos/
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

<h1>17.2 · POST, JSON y creación de recursos</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/01-get-parametros-y-busquedas/' | relative_url }}">← 17.1 GET, parámetros y búsquedas</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/03-put-y-patch/' | relative_url }}">17.3 PUT y PATCH →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

POST envía datos para procesamiento y en este contrato crea un recurso. JSON.stringify produce el cuerpo; Content-Type indica el formato. El servidor asigna id y responde 201 con Location. No confundas DTO de alta y representación de lectura.

**Sintaxis y herramientas:** fetch(url, {method:&quot;POST&quot;, headers:{&quot;Content-Type&quot;:&quot;application/json&quot;}, body:JSON.stringify(datos)}). El laboratorio requiere --escritura y base separada.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion17/17-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion17/17-02.svg' | relative_url }}" alt="Ejemplo visual: POST, JSON y creación de recursos" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: POST, JSON y creación de recursos</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio y --escritura");
const url = "http://127.0.0.1:8000/api/juegos";
const cuerpo = { titulo: "Lab " + crypto.randomUUID(), genero: "Aventura", precio: 5, desarrolladora: "Aula" };
const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
console.log(r.status, r.headers.get("location") !== null);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-02/ejemplo.js --escritura
```

**Resultado esperado:**


```text
201 true
```

**Cómo interpretar el resultado:**

- POST: Solicitud de alta.
- Content-Type y body: JSON de juego enviado.
- 201 y Location: 201 true

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **POST:** Solicita crear un recurso en la colección; la API utiliza un título único para no colisionar con prácticas anteriores.
- **Content-Type y body:** Content-Type indica JSON; stringify convierte el objeto de alta en texto para transmitirlo.
- **201 y Location:** 201 Created confirma creación; Location indica la ubicación del recurso creado (según el contrato de PIXEL PLAY).

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No envíes id ni repitas POST automáticamente si se pierde la respuesta. Esta práctica conserva el registro en la BD de laboratorio para estudiar PUT/PATCH.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Realiza un alta con precio cero y verifica que devuelve 201. La base de laboratorio se puede desechar al finalizar.

**Resultado que debes alcanzar:**


```text
201
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio y --escritura");
const r = await fetch("http://127.0.0.1:8000/api/juegos", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({titulo:"Lab " + crypto.randomUUID(), genero:"Aventura", precio:0, desarrolladora:"Aula"}) });
console.log(r.status);
```

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-02/solucion.js --escritura
```

**Resultado:**


```text
201
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="17-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="17-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/01-get-parametros-y-busquedas/' | relative_url }}">← 17.1 GET, parámetros y búsquedas</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/03-put-y-patch/' | relative_url }}">17.3 PUT y PATCH →</a></div>
