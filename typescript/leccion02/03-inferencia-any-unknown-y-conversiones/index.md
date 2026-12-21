---
layout: lesson
route: typescript
title: 02.3 · Inferencia, any, unknown y conversiones
search_title: TypeScript · 02.3 · Inferencia, any, unknown y conversiones
search_description: 'TypeScript deduce tipos a partir de valores. any desactiva muchas
  comprobaciones; unknown obliga a comprobar antes de usar. Number, String y Boolean
  convierten valores en ejecución: Number("") es 0 y Number("texto") es NaN.'
permalink: /typescript/leccion02/03-inferencia-any-unknown-y-conversiones/
lesson_id: leccion02
lesson_number: '02'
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

<h1>02.3 · Inferencia, any, unknown y conversiones</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/02-tipos-primitivos-y-typeof/' | relative_url }}">← 02.2 Tipos primitivos y typeof</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/04-ambito-de-variables/' | relative_url }}">02.4 Ámbito de variables →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

TypeScript deduce tipos a partir de valores. any desactiva muchas comprobaciones; unknown obliga a comprobar antes de usar. Number, String y Boolean convierten valores en ejecución: Number(&quot;&quot;) es 0 y Number(&quot;texto&quot;) es NaN.

**Sintaxis y herramientas:** let precio = 5 infiere number. const dato: unknown = ...; typeof inspecciona el valor. Number(texto) convierte; Number.isFinite(n) verifica que un número sea finito. Las guardas se desarrollan en 08.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion02/02-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion02/02-03.svg' | relative_url }}" alt="Ejemplo visual: Inferencia, any, unknown y conversiones" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Inferencia, any, unknown y conversiones</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
let precio = 5;
precio = 6;
const entrada: unknown = "12.5";
console.log(typeof entrada);
const numero = Number("12.5");
console.log(numero, Number.isFinite(numero));
console.log(Number("texto"));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/02-03/ejemplo.js
```

**Resultado esperado:**


```text
string
12.5 true
NaN
```

**Cómo interpretar el resultado:**

- Inferencia: precio vale 6.
- any y unknown: string
- Conversiones: 12.5; NaN
- Number.isFinite: true

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Inferencia:** El compilador deduce el tipo inicial; si let precio = 5, luego espera números.
- **any y unknown:** any omite muchas comprobaciones. unknown exige comprobar el valor antes de usarlo con una operación específica.
- **Conversiones:** Number convierte a número, String a texto y Boolean a valor lógico. Una cadena no numérica puede producir NaN.
- **Number.isFinite:** Comprueba que se trata de un número finito, no NaN ni infinito.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No uses as number para convertir una cadena; la aserción no transforma valores.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Simula entrada &quot;abc&quot; y muestra si la conversión es válida; no utilices any.

**Resultado que debes alcanzar:**


```text
string
false
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const entrada: unknown = "abc";
console.log(typeof entrada);
const numero = Number("abc");
console.log(Number.isFinite(numero));
```


```bash
npm run compilar
node salida/02-03/solucion.js
```

**Resultado:**


```text
string
false
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="02-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="02-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/02-tipos-primitivos-y-typeof/' | relative_url }}">← 02.2 Tipos primitivos y typeof</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/04-ambito-de-variables/' | relative_url }}">02.4 Ámbito de variables →</a></div>
