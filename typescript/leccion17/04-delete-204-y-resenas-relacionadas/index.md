---
layout: lesson
route: typescript
title: 17.4 · DELETE, 204 y reseñas relacionadas
search_title: TypeScript · 17.4 · DELETE, 204 y reseñas relacionadas
search_description: 'DELETE elimina un recurso; 204 no contiene cuerpo JSON y no debe
  llamarse json(). Una segunda eliminación puede dar 404. Las reseñas tienen identidad
  propia y juegoId: se navegan por /api/juegos/{id}/resenias.'
permalink: /typescript/leccion17/04-delete-204-y-resenas-relacionadas/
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

<h1>17.4 · DELETE, 204 y reseñas relacionadas</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/03-put-y-patch/' | relative_url }}">← 17.3 PUT y PATCH</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/05-crud-tipado-con-un-cliente-http-y-dto/' | relative_url }}">17.5 CRUD tipado con un cliente HTTP y DTO →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

DELETE elimina un recurso; 204 no contiene cuerpo JSON y no debe llamarse json(). Una segunda eliminación puede dar 404. Las reseñas tienen identidad propia y juegoId: se navegan por /api/juegos/{id}/resenias.

**Sintaxis y herramientas:** fetch(url,{method:&quot;DELETE&quot;}); GET y POST de reseñas en recurso anidado. Nunca borres registros que no hayas creado en esta práctica.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion17/17-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion17/17-04.svg' | relative_url }}" alt="Ejemplo visual: DELETE, 204 y reseñas relacionadas" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: DELETE, 204 y reseñas relacionadas</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio");
const base = "http://127.0.0.1:8000/api/juegos";
const headers = {"Content-Type":"application/json"};
const alta = await fetch(base,{method:"POST",headers,body:JSON.stringify({titulo:"Lab "+crypto.randomUUID(),genero:"Aventura",precio:0,desarrolladora:"Aula"})});
const ruta = alta.headers.get("location");
if (alta.status !== 201 || !ruta) throw new Error("No creado");
const url = new URL(ruta,base);
try {
  const resenia = await fetch(url.toString()+"/resenias",{method:"POST",headers,body:JSON.stringify({autor:"alumno",puntuacion:5,comentario:"Prueba"})});
  console.log(resenia.status);
} finally { const borrar = await fetch(url,{method:"DELETE"}); console.log(borrar.status); }
console.log((await fetch(url)).status);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-04/ejemplo.js --escritura
```

**Resultado esperado:**


```text
201
204
404
```

**Cómo interpretar el resultado:**

- Relación: 201
- DELETE y 204: 204
- 404 y limpieza: 404

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Relación:** Las reseñas pertenecen a un juego; se publica la reseña en la colección anidada del recurso creado.
- **DELETE y 204:** Solicita borrar un recurso; 204 indica respuesta sin cuerpo, por lo que no se debe invocar json().
- **404 y limpieza:** Consultar después de borrar comprueba ausencia; finally intenta limpiar el juego de prueba incluso si falla la reseña.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No analices JSON en DELETE 204. No uses id de una reseña como id del juego.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea un juego de prueba, consulta su colección de reseñas vacía, elimina el juego; comprueba estados.

**Resultado que debes alcanzar:**


```text
200 true
204
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio");
const base = "http://127.0.0.1:8000/api/juegos";
const alta = await fetch(base,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({titulo:"Lab "+crypto.randomUUID(),genero:"Aventura",precio:0,desarrolladora:"Aula"})});
const ruta = alta.headers.get("location");
if (alta.status !== 201 || !ruta) throw new Error("No creado");
const url = new URL(ruta,base);
try { const r = await fetch(url.toString()+"/resenias"); const datos:unknown = await r.json(); console.log(r.status,Array.isArray(datos) && datos.length===0); }
finally { console.log((await fetch(url,{method:"DELETE"})).status); }
```

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-04/solucion.js --escritura
```

**Resultado:**


```text
200 true
204
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="17-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="17-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/03-put-y-patch/' | relative_url }}">← 17.3 PUT y PATCH</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/05-crud-tipado-con-un-cliente-http-y-dto/' | relative_url }}">17.5 CRUD tipado con un cliente HTTP y DTO →</a></div>
