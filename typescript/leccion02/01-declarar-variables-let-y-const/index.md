---
layout: lesson
route: typescript
title: '02.1 · Declarar variables: let y const'
search_title: 'TypeScript · 02.1 · Declarar variables: let y const'
search_description: Una variable es un nombre asociado a un valor. let permite reasignar,
  const no permite reasignar la variable. var tiene ámbito de función y reglas de
  elevación diferentes; se evita en código nuevo. Una const no hace inmutables los
  objetos.
permalink: /typescript/leccion02/01-declarar-variables-let-y-const/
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

<h1>02.1 · Declarar variables: let y const</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion01/03-configuracion-y-depuracion-inicial/' | relative_url }}">← 01.3 Configuración y depuración inicial</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/02-tipos-primitivos-y-typeof/' | relative_url }}">02.2 Tipos primitivos y typeof →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una variable es un nombre asociado a un valor. let permite reasignar, const no permite reasignar la variable. var tiene ámbito de función y reglas de elevación diferentes; se evita en código nuevo. Una const no hace inmutables los objetos.

**Sintaxis y herramientas:** const titulo: string = ...; let stock: number = ...; stock = 4 cambia el valor. = asigna, no compara.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion02/02-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion02/02-01.svg' | relative_url }}" alt="Ejemplo visual: Declarar variables: let y const" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Declarar variables: let y const</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo: string = "Rally";
let stock: number = 3;
stock = 4;
console.log(titulo, stock);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/02-01/ejemplo.js
```

**Resultado esperado:**


```text
Rally 4
```

**Cómo interpretar el resultado:**

- const: titulo vale Rally.
- let: stock vale 4.
- Asignación: Rally 4

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **const:** Declara una referencia que no puede reasignarse; no hace inmutables sus objetos internos.
- **let:** Declara una variable cuyo valor puede cambiar. Se usa solo cuando es necesario actualizarlo.
- **Asignación:** El operador = almacena el valor de la derecha; no realiza una comparación. var tiene ámbito de función, no de bloque.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No reasignes una const. Usa let solo si el valor debe cambiar.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Representa un juego Prisma con stock inicial 10, vende 2 y muestra el stock final.

**Resultado que debes alcanzar:**


```text
Prisma 8
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo: string = "Prisma";
let stock: number = 10;
stock = stock - 2;
console.log(titulo, stock);
```


```bash
npm run compilar
node salida/02-01/solucion.js
```

**Resultado:**


```text
Prisma 8
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="02-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="02-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion01/03-configuracion-y-depuracion-inicial/' | relative_url }}">← 01.3 Configuración y depuración inicial</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/02-tipos-primitivos-y-typeof/' | relative_url }}">02.2 Tipos primitivos y typeof →</a></div>
