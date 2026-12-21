---
layout: lesson
route: typescript
title: 01.1 · Primer programa y comentarios
search_title: TypeScript · 01.1 · Primer programa y comentarios
search_description: Una instrucción pide una acción al motor de JavaScript. console.log
  muestra un valor; // y /* */ introducen comentarios que no ejecutan acciones. TypeScript
  añade información de tipos que puede eliminarse al emitir JS.
permalink: /typescript/leccion01/01-primer-programa-y-comentarios/
lesson_id: leccion01
lesson_number: '01'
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

<h1>01.1 · Primer programa y comentarios</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/04-crear-un-proyecto-con-npm-y-tsx/' | relative_url }}">← 00.4 Crear un proyecto con npm y tsx</a><a href="{{ '/typescript/leccion01/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion01/02-compilar-typescript-a-javascript/' | relative_url }}">01.2 Compilar TypeScript a JavaScript →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una instrucción pide una acción al motor de JavaScript. console.log muestra un valor; // y /* */ introducen comentarios que no ejecutan acciones. TypeScript añade información de tipos que puede eliminarse al emitir JS.

**Sintaxis y herramientas:** console.log(valor): imprime un valor; las cadenas usan comillas; el punto y coma separa instrucciones. Aún no se necesitan objetos, funciones propias ni Vite.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion01/01-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion01/01-01.svg' | relative_url }}" alt="Ejemplo visual: Primer programa y comentarios" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Primer programa y comentarios</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/01-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
// Nombre de nuestro primer videojuego
console.log("Rally Nebulosa");
console.log(19.99);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/01-01/ejemplo.js
```

**Resultado esperado:**


```text
Rally Nebulosa
19.99
```

**Cómo interpretar el resultado:**

- Instrucción: Rally Nebulosa
- Comentario: Ninguna salida.
- Literal: 19.99

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Instrucción:** Una orden que se ejecuta en el motor JavaScript. Por defecto las instrucciones se ejecutan en orden.
- **Comentario:** // comenta el resto de la línea; /* */ permite comentarios de varias líneas; el motor no los ejecuta.
- **Literal:** Un valor escrito directamente: el texto entre comillas es una cadena, 19.99 es un número.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Las comillas delimitan texto, no son parte del valor. Console tiene C mayúscula solo si fuese otro identificador: el correcto es console.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Muestra el nombre Prisma y el precio 5 en dos líneas.

**Resultado que debes alcanzar:**


```text
Prisma
5
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/01-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
console.log("Prisma");
console.log(5);
```


```bash
npm run compilar
node salida/01-01/solucion.js
```

**Resultado:**


```text
Prisma
5
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="01-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="01-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/04-crear-un-proyecto-con-npm-y-tsx/' | relative_url }}">← 00.4 Crear un proyecto con npm y tsx</a><a href="{{ '/typescript/leccion01/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion01/02-compilar-typescript-a-javascript/' | relative_url }}">01.2 Compilar TypeScript a JavaScript →</a></div>
