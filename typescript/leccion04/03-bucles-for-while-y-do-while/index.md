---
layout: lesson
route: typescript
title: 04.3 · Bucles for, while y do while
search_title: TypeScript · 04.3 · Bucles for, while y do while
search_description: Un bucle repite instrucciones mientras se cumple una condición.
  for reúne inicialización, condición y actualización. while comprueba primero; do...while
  ejecuta al menos una vez.
permalink: /typescript/leccion04/03-bucles-for-while-y-do-while/
lesson_id: leccion04
lesson_number: '04'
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

<h1>04.3 · Bucles for, while y do while</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion04/02-switch-y-casos/' | relative_url }}">← 04.2 switch y casos</a><a href="{{ '/typescript/leccion04/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion05/01-declaracion-parametros-y-retorno/' | relative_url }}">05.1 Declaración, parámetros y retorno →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un bucle repite instrucciones mientras se cumple una condición. for reúne inicialización, condición y actualización. while comprueba primero; do...while ejecuta al menos una vez.

**Sintaxis y herramientas:** for (let i=0; i&lt;3; i++) {...}. while (condicion) {...}. do {...} while (condicion). break sale; continue salta a la siguiente iteración.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion04/04-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion04/04-03.svg' | relative_url }}" alt="Ejemplo visual: Bucles for, while y do while" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Bucles for, while y do while</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/04-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
for (let i = 1; i <= 3; i++) { console.log(i); }
let stock = 2;
while (stock > 0) { stock--; }
console.log(stock);
let intentos = 0;
do { intentos++; } while (intentos < 1);
console.log(intentos);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/04-03/ejemplo.js
```

**Resultado esperado:**


```text
1
2
3
0
1
```

**Cómo interpretar el resultado:**

- for: 1, 2, 3
- while: stock = 0 desde 2.
- do while: intentos = 1 desde 0.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **for:** Combina inicialización, condición e incremento para repetir un número conocido de veces.
- **while:** Comprueba la condición antes de cada repetición; puede ejecutarse cero veces.
- **do while:** Ejecuta el cuerpo al menos una vez y después comprueba la condición.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Asegura que la condición acaba siendo falsa. No uses un bucle infinito para esperar una petición.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Suma los números del 1 al 5 omitiendo el 3 mediante continue.

**Resultado que debes alcanzar:**


```text
12
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/04-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
let suma = 0;
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  suma += i;
}
console.log(suma);
```


```bash
npm run compilar
node salida/04-03/solucion.js
```

**Resultado:**


```text
12
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="04-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="04-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion04/02-switch-y-casos/' | relative_url }}">← 04.2 switch y casos</a><a href="{{ '/typescript/leccion04/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion05/01-declaracion-parametros-y-retorno/' | relative_url }}">05.1 Declaración, parámetros y retorno →</a></div>
