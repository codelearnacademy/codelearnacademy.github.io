---
layout: lesson
route: typescript
title: 15.3 · async, await y excepciones
search_title: TypeScript · 15.3 · async, await y excepciones
search_description: async hace que una función devuelva una promesa. await suspende
  esa función y permite continuar su ejecución después de resolverse la promesa; no
  bloquea la interfaz completa. Un rechazo se trata con try/catch.
permalink: /typescript/leccion15/03-async-await-y-excepciones/
lesson_id: leccion15
lesson_number: '15'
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

<h1>15.3 · async, await y excepciones</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/02-promesas-then-catch-y-finally/' | relative_url }}">← 15.2 Promesas, then, catch y finally</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/04-concurrencia-y-estado-asincrono/' | relative_url }}">15.4 Concurrencia y estado asíncrono →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

async hace que una función devuelva una promesa. await suspende esa función y permite continuar su ejecución después de resolverse la promesa; no bloquea la interfaz completa. Un rechazo se trata con try/catch.

**Sintaxis y herramientas:** async function cargar(): Promise&lt;number&gt; {...}; await promesa; top-level await es válido en módulos ES modernos (esta práctica compila como módulo).

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion15/15-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion15/15-03.svg' | relative_url }}" alt="Ejemplo visual: async, await y excepciones" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: async, await y excepciones</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
async function cargar(): Promise<void> {
  console.log("2. Inicio");
  await Promise.resolve();
  console.log("4. Continuacion");
}
console.log("1. Antes");
const tarea = cargar();
console.log("3. Despues");
await tarea;
console.log("5. Fin");
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/15-03/ejemplo.js
```

**Resultado esperado:**


```text
1. Antes
2. Inicio
3. Despues
4. Continuacion
5. Fin
```

**Cómo interpretar el resultado:**

- async: Promesa de void.
- await: 3. Despues aparece antes de 4. Continuacion.
- try/catch y espera: 5. Fin

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **async:** Una función async devuelve siempre una promesa, incluso si su retorno explícito es un valor.
- **await:** Pausa la continuación de esa función hasta resolver la promesa, sin detener el código exterior.
- **try/catch y espera:** Un rechazo de una promesa esperada puede capturarse con try/catch; se espera tarea al final para coordinar ambas ejecuciones.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No creas que await transforma una promesa en una operación sincrónica global.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Implementa cargar() que devuelva 7 y otra función que lance Error; captura el rechazo y ejecuta finally.

**Resultado que debes alcanzar:**


```text
7
Fallo
Fin
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
async function cargar(): Promise<number> { return 7; }
async function fallar(): Promise<void> { throw new Error("Fallo"); }
console.log(await cargar());
try { await fallar(); } catch (error) { console.log(error instanceof Error ? error.message : "Desconocido"); }
finally { console.log("Fin"); }
```


```bash
npm run compilar
node salida/15-03/solucion.js
```

**Resultado:**


```text
7
Fallo
Fin
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="15-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="15-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/02-promesas-then-catch-y-finally/' | relative_url }}">← 15.2 Promesas, then, catch y finally</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/04-concurrencia-y-estado-asincrono/' | relative_url }}">15.4 Concurrencia y estado asíncrono →</a></div>
