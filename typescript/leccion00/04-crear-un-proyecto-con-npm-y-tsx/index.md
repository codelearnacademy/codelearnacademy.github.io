---
layout: lesson
route: typescript
title: 00.4 · Crear un proyecto con npm y tsx
search_title: TypeScript · 00.4 · Crear un proyecto con npm y tsx
search_description: npm init crea package.json; instala TypeScript y tsx como dependencias
  de desarrollo. tsx ejecuta TypeScript sin producir archivos JS permanentes, pero
  no sustituye la comprobación de tipos. tsc permite comprobar y emitir JavaScript.
  En la lección 01 se estudia la transformación con detalle.
permalink: /typescript/leccion00/04-crear-un-proyecto-con-npm-y-tsx/
lesson_id: leccion00
lesson_number: '00'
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

<h1>00.4 · Crear un proyecto con npm y tsx</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/03-npm-dependencias-y-git/' | relative_url }}">← 00.3 npm, dependencias y Git</a><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion01/01-primer-programa-y-comentarios/' | relative_url }}">01.1 Primer programa y comentarios →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

npm init crea package.json; instala TypeScript y tsx como dependencias de desarrollo. tsx ejecuta TypeScript sin producir archivos JS permanentes, pero no sustituye la comprobación de tipos. tsc permite comprobar y emitir JavaScript. En la lección 01 se estudia la transformación con detalle.

**Sintaxis y herramientas:** npm init -y; npm install -D typescript@5.8.3 tsx@4.20.6; npx tsx ejemplo.ts; npx tsc --noEmit --strict --target ES2022 ejemplo.ts.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion00/00-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion00/00-04.svg' | relative_url }}" alt="Ejemplo visual: Crear un proyecto con npm y tsx" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Crear un proyecto con npm y tsx</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo: string = "Rally";
const puntos: number = 10;
console.log(titulo, puntos);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Desde una carpeta nueva, ejecuta `npm init -y` y `npm install -D typescript@5.8.3 tsx@4.20.6`. Guarda el archivo con su nombre y ejecuta:
```bash
npx tsx ejemplo.ts
npx tsc --noEmit --strict --target ES2022 ejemplo.ts
```

Si ya usas el ZIP de laboratorios, desde su raíz basta con `npx tsx niveles/00-04/ejemplo.ts` y `npm run typecheck`.

**Resultado esperado:**


```text
Rally 10
```

**Cómo interpretar el resultado:**

- npm init crea package.json y npm install añade las herramientas locales.
- tsx ejecuta el archivo: el título es Rally y puntos vale 10.
- tsc comprueba las anotaciones. Su salida sin errores es una verificación, no otra impresión del programa.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No ejecutes npm init dentro de la carpeta de laboratorios existente. Si introduces const puntos: number = &quot;20&quot;, tsc informa de un tipo incompatible; tsx no es una comprobación completa de tipos.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea otra carpeta de proyecto, guarda un programa que muestre Prisma y 20 puntos. Ejecuta tsx y comprueba los tipos con tsc.

**Resultado que debes alcanzar:**


```text
Prisma 20
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo: string = "Prisma";
const puntos: number = 20;
console.log(titulo, puntos);
```

Desde una carpeta nueva, ejecuta `npm init -y` y `npm install -D typescript@5.8.3 tsx@4.20.6`. Guarda el archivo con su nombre y ejecuta:
```bash
npx tsx solucion.ts
npx tsc --noEmit --strict --target ES2022 solucion.ts
```

Si ya usas el ZIP de laboratorios, desde su raíz basta con `npx tsx niveles/00-04/solucion.ts` y `npm run typecheck`.

**Resultado:**


```text
Prisma 20
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="00-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="00-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Documentación de tsx](https://tsx.is/)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/03-npm-dependencias-y-git/' | relative_url }}">← 00.3 npm, dependencias y Git</a><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion01/01-primer-programa-y-comentarios/' | relative_url }}">01.1 Primer programa y comentarios →</a></div>
