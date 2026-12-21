---
layout: lesson
route: typescript
title: 14.2 · JSON, serialización y deserialización
search_title: TypeScript · 14.2 · JSON, serialización y deserialización
search_description: 'JSON es texto que representa ciertos valores: objetos, arrays,
  cadenas, números finitos, boolean y null. JSON.stringify serializa; JSON.parse analiza
  y puede lanzar SyntaxError. undefined no es un valor JSON. Un tipo TypeScript no
  valida el resultado.'
permalink: /typescript/leccion14/02-json-serializacion-y-deserializacion/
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

<h1>14.2 · JSON, serialización y deserialización</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion14/01-formularios-y-formdata/' | relative_url }}">← 14.1 Formularios y FormData</a><a href="{{ '/typescript/leccion14/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion14/03-localstorage-y-crud-local/' | relative_url }}">14.3 localStorage y CRUD local →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

JSON es texto que representa ciertos valores: objetos, arrays, cadenas, números finitos, boolean y null. JSON.stringify serializa; JSON.parse analiza y puede lanzar SyntaxError. undefined no es un valor JSON. Un tipo TypeScript no valida el resultado.

**Sintaxis y herramientas:** JSON.stringify(objeto); JSON.parse(texto): devuelve un valor que debe tratarse como unknown si la entrada no es de confianza.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion14/14-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion14/14-02.svg' | relative_url }}" alt="Ejemplo visual: JSON, serialización y deserialización" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: JSON, serialización y deserialización</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = { titulo: "Rally", precio: 0 };
const texto = JSON.stringify(juego);
console.log(typeof texto, texto);
const recuperado: unknown = JSON.parse(texto);
console.log(typeof recuperado);
console.log(JSON.stringify({ precio: undefined, titulo: null }));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/14-02/ejemplo.js
```

**Resultado esperado:**


```text
string {"titulo":"Rally","precio":0}
object
{"titulo":null}
```

**Cómo interpretar el resultado:**

- JSON.stringify: {"titulo":"Rally","precio":0}
- JSON.parse: object para este ejemplo.
- Contrato y ausencia: {"titulo":null}

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **JSON.stringify:** Serializa datos compatibles a una cadena JSON; las propiedades undefined de un objeto se omiten.
- **JSON.parse:** Analiza una cadena JSON y devuelve un valor JavaScript; puede lanzar SyntaxError si es inválida.
- **Contrato y ausencia:** El texto JSON no garantiza el tipo del resultado; conviene conservarlo como unknown hasta validarlo. null sí se serializa.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>JSON no representa funciones ni referencias circulares. No trates JSON.parse como un validador de dominio.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Serializa dos títulos y deserializa; comprueba el array con Array.isArray antes de mostrar longitud.

**Resultado que debes alcanzar:**


```text
2
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/14-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const texto = JSON.stringify(["Rally", "Prisma"]);
const dato: unknown = JSON.parse(texto);
if (Array.isArray(dato)) console.log(dato.length);
```


```bash
npm run compilar
node salida/14-02/solucion.js
```

**Resultado:**


```text
2
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="14-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="14-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion14/01-formularios-y-formdata/' | relative_url }}">← 14.1 Formularios y FormData</a><a href="{{ '/typescript/leccion14/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion14/03-localstorage-y-crud-local/' | relative_url }}">14.3 localStorage y CRUD local →</a></div>
