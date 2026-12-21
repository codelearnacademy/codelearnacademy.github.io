---
layout: lesson
route: typescript
title: 03.1 · Aritmética, asignación y precedencia
search_title: TypeScript · 03.1 · Aritmética, asignación y precedencia
search_description: Una expresión produce un valor. * y / tienen prioridad sobre +
  y -; los paréntesis imponen orden. % devuelve resto. += combina cálculo y asignación.
  El tipo number usa representación de coma flotante.
permalink: /typescript/leccion03/01-aritmetica-asignacion-y-precedencia/
lesson_id: leccion03
lesson_number: '03'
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

<h1>03.1 · Aritmética, asignación y precedencia</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/04-ambito-de-variables/' | relative_url }}">← 02.4 Ámbito de variables</a><a href="{{ '/typescript/leccion03/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion03/02-comparacion-igualdad-y-logica/' | relative_url }}">03.2 Comparación, igualdad y lógica →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una expresión produce un valor. * y / tienen prioridad sobre + y -; los paréntesis imponen orden. % devuelve resto. += combina cálculo y asignación. El tipo number usa representación de coma flotante.

**Sintaxis y herramientas:** + suma números o concatena cadenas; - resta; * multiplica; / divide; % resto; ** potencia. toFixed(d) devuelve texto con d decimales.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion03/03-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion03/03-01.svg' | relative_url }}" alt="Ejemplo visual: Aritmética, asignación y precedencia" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Aritmética, asignación y precedencia</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/03-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precio = 5;
const unidades = 3;
let total = precio * unidades;
total += 2;
console.log(total, 7 % 3, 2 ** 3);
console.log((0.1 + 0.2).toFixed(2));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/03-01/ejemplo.js
```

**Resultado esperado:**


```text
17 1 8
0.30
```

**Cómo interpretar el resultado:**

- Aritmética y precedencia: 15; 1; 8
- Asignación compuesta: 17 (antes 15).
- Formato y precisión: "0.30"

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Aritmética y precedencia:** *, / y % se evalúan antes que + y -, salvo agrupación con paréntesis. ** calcula potencias.
- **Asignación compuesta:** += suma al valor anterior y reasigna; -=, *= y /= realizan las operaciones correspondientes.
- **Formato y precisión:** Los números JS usan coma flotante; toFixed devuelve una cadena con decimales fijados, no un número exacto nuevo.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No uses toFixed antes de finalizar cálculos; devuelve string. En dinero real puede convenir trabajar en céntimos.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Calcula dos juegos de 12 euros más 3 de gastos, y muestra total con dos decimales.

**Resultado que debes alcanzar:**


```text
27.00
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/03-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precio = 12;
const unidades = 2;
const total = precio * unidades + 3;
console.log(total.toFixed(2));
```


```bash
npm run compilar
node salida/03-01/solucion.js
```

**Resultado:**


```text
27.00
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="03-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="03-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/04-ambito-de-variables/' | relative_url }}">← 02.4 Ámbito de variables</a><a href="{{ '/typescript/leccion03/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion03/02-comparacion-igualdad-y-logica/' | relative_url }}">03.2 Comparación, igualdad y lógica →</a></div>
