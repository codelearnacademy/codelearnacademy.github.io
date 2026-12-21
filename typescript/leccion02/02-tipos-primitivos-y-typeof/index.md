---
layout: lesson
route: typescript
title: 02.2 · Tipos primitivos y typeof
search_title: TypeScript · 02.2 · Tipos primitivos y typeof
search_description: string representa texto; number números; boolean estados lógicos.
  undefined significa valor no definido y null es ausencia explícita. bigint y symbol
  son otros primitivos. typeof inspecciona el valor real; typeof null devuelve object
  por razones históricas.
permalink: /typescript/leccion02/02-tipos-primitivos-y-typeof/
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

<h1>02.2 · Tipos primitivos y typeof</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/01-declarar-variables-let-y-const/' | relative_url }}">← 02.1 Declarar variables: let y const</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/03-inferencia-any-unknown-y-conversiones/' | relative_url }}">02.3 Inferencia, any, unknown y conversiones →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

string representa texto; number números; boolean estados lógicos. undefined significa valor no definido y null es ausencia explícita. bigint y symbol son otros primitivos. typeof inspecciona el valor real; typeof null devuelve object por razones históricas.

**Sintaxis y herramientas:** string, number y boolean son tipos TS. typeof valor devuelve una cadena JS. Una anotación no cambia el valor.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion02/02-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion02/02-02.svg' | relative_url }}" alt="Ejemplo visual: Tipos primitivos y typeof" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Tipos primitivos y typeof</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo: string = "Rally";
const precio: number = 0;
const disponible: boolean = true;
const sinDato: null = null;
let pendiente: undefined;
console.log(typeof titulo, typeof precio, typeof disponible);
console.log(sinDato, pendiente);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/02-02/ejemplo.js
```

**Resultado esperado:**


```text
string number boolean
null undefined
```

**Cómo interpretar el resultado:**

- string, number, boolean: string, number, boolean
- null y undefined: null undefined
- bigint y symbol: bigint, symbol
- typeof: object

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **string, number, boolean:** Representan texto, números y valores lógicos. 0 es un número y true un booleano.
- **null y undefined:** null expresa ausencia explícita, undefined indica ausencia de un valor definido.
- **bigint y symbol:** bigint representa enteros de precisión arbitraria; symbol crea identificadores únicos.
- **typeof:** Operador de JavaScript que devuelve una cadena con el tipo en ejecución; typeof null devuelve object por razones históricas.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No uses &quot;false&quot; para representar false: es una cadena no vacía.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Declara un precio 5 y disponible false. Imprime valor y tipo de ambos.

**Resultado que debes alcanzar:**


```text
5 number
false boolean
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precio: number = 5;
const disponible: boolean = false;
console.log(precio, typeof precio);
console.log(disponible, typeof disponible);
```


```bash
npm run compilar
node salida/02-02/solucion.js
```

**Resultado:**


```text
5 number
false boolean
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="02-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="02-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/01-declarar-variables-let-y-const/' | relative_url }}">← 02.1 Declarar variables: let y const</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/03-inferencia-any-unknown-y-conversiones/' | relative_url }}">02.3 Inferencia, any, unknown y conversiones →</a></div>
