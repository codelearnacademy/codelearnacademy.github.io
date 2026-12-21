---
layout: lesson
route: typescript
title: 11.3 · Código limpio, JSDoc y responsabilidades
search_title: TypeScript · 11.3 · Código limpio, JSDoc y responsabilidades
search_description: Los nombres deben explicar intención; una función pequeña realiza
  una tarea. La documentación explica contrato, parámetros, retorno y decisiones,
  no repite cada instrucción. JSDoc y TSDoc facilitan ayuda del editor; la documentación
  no sustituye pruebas.
permalink: /typescript/leccion11/03-codigo-limpio-jsdoc-y-responsabilidades/
lesson_id: leccion11
lesson_number: '11'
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

<h1>11.3 · Código limpio, JSDoc y responsabilidades</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/02-excepciones-y-validacion/' | relative_url }}">← 11.2 Excepciones y validación</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/04-pruebas-unitarias-con-vitest/' | relative_url }}">11.4 Pruebas unitarias con Vitest →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Los nombres deben explicar intención; una función pequeña realiza una tarea. La documentación explica contrato, parámetros, retorno y decisiones, no repite cada instrucción. JSDoc y TSDoc facilitan ayuda del editor; la documentación no sustituye pruebas.

**Sintaxis y herramientas:** /** ... @param ... @returns ... */ documenta una función. Usa nombres precisos, elimina duplicación, separa formato y cálculo.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion11/11-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion11/11-03.svg' | relative_url }}" alt="Ejemplo visual: Código limpio, JSDoc y responsabilidades" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Código limpio, JSDoc y responsabilidades</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
/** Calcula el total sin modificar sus argumentos.
 * @param precio Precio unitario.
 * @param cantidad Unidades.
 * @returns Importe total.
 */
function calcularTotal(precio: number, cantidad: number): number { return precio * cantidad; }
console.log(calcularTotal(5, 3));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/11-03/ejemplo.js
```

**Resultado esperado:**


```text
15
```

**Cómo interpretar el resultado:**

- Nombres y pureza: 15
- JSDoc: Ayuda al lector y editor.
- Responsabilidad única: 15

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Nombres y pureza:** Un nombre concreto explica la intención; una función pura no modifica sus entradas ni depende de estado externo.
- **JSDoc:** /** */ documenta la intención; @param explica entradas y @returns la salida; las anotaciones TS definen los tipos.
- **Responsabilidad única:** El cálculo devuelve el importe; imprimir la salida es responsabilidad de quien llama.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No documentes una restricción que el código no cumple. Mantén ejemplos y documentación coherentes.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Documenta una función que calcule una media y trate una lista vacía con null.

**Resultado que debes alcanzar:**


```text
3 null
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
/** Calcula la media o null cuando no hay valores.
 * @param valores Puntuaciones.
 * @returns Media o ausencia.
 */
function media(valores: number[]): number | null {
  return valores.length ? valores.reduce((suma, n) => suma + n, 0) / valores.length : null;
}
console.log(media([2, 4]), media([]));
```


```bash
npm run compilar
node salida/11-03/solucion.js
```

**Resultado:**


```text
3 null
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="11-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="11-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/02-excepciones-y-validacion/' | relative_url }}">← 11.2 Excepciones y validación</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/04-pruebas-unitarias-con-vitest/' | relative_url }}">11.4 Pruebas unitarias con Vitest →</a></div>
