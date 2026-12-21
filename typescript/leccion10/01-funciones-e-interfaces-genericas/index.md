---
layout: lesson
route: typescript
title: 10.1 · Funciones e interfaces genéricas
search_title: TypeScript · 10.1 · Funciones e interfaces genéricas
search_description: 'Un parámetro T representa un tipo que se concreta por uso. El
  genérico conserva relaciones: la función recibe T[] y retorna T | undefined. No
  realiza validaciones de datos externos.'
permalink: /typescript/leccion10/01-funciones-e-interfaces-genericas/
lesson_id: leccion10
lesson_number: '10'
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

<h1>10.1 · Funciones e interfaces genéricas</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion09/03-herencia-interfaces-y-composicion/' | relative_url }}">← 09.3 Herencia, interfaces y composición</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/02-restricciones-keyof-y-typeof/' | relative_url }}">10.2 Restricciones, keyof y typeof →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un parámetro T representa un tipo que se concreta por uso. El genérico conserva relaciones: la función recibe T[] y retorna T | undefined. No realiza validaciones de datos externos.

**Sintaxis y herramientas:** function primero&lt;T&gt;(lista: T[]): T | undefined. interface Caja&lt;T&gt; { valor:T }. La inferencia suele evitar escribir el argumento explícito.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion10/10-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion10/10-01.svg' | relative_url }}" alt="Ejemplo visual: Funciones e interfaces genéricas" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Funciones e interfaces genéricas</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function primero<T>(lista: T[]): T | undefined { return lista[0]; }
interface Caja<T> { valor: T }
const caja: Caja<number> = { valor: 5 };
console.log(primero(["Rally", "Prisma"]), primero([10, 20]), caja.valor);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/10-01/ejemplo.js
```

**Resultado esperado:**


```text
Rally 10 5
```

**Cómo interpretar el resultado:**

- Parámetro genérico: Rally (string o undefined).
- Retorno seguro: undefined
- Interfaz genérica: caja.valor = 5

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Parámetro genérico:** T es una variable de tipo que se infiere o elige al llamar; conserva la relación entre entrada y salida.
- **Retorno seguro:** Un array puede estar vacío; se incluye undefined como posible retorno.
- **Interfaz genérica:** Caja&lt;T&gt; reutiliza una forma para distintos tipos sin recurrir a any.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>T no indica que exista un elemento ni que el dato real coincida con el tipo.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una función ultimo&lt;T&gt; y prueba un array de precios y uno vacío.

**Resultado que debes alcanzar:**


```text
5 undefined
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function ultimo<T>(lista: T[]): T | undefined { return lista[lista.length - 1]; }
console.log(ultimo([2, 5]), ultimo<number>([]));
```


```bash
npm run compilar
node salida/10-01/solucion.js
```

**Resultado:**


```text
5 undefined
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="10-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="10-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion09/03-herencia-interfaces-y-composicion/' | relative_url }}">← 09.3 Herencia, interfaces y composición</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/02-restricciones-keyof-y-typeof/' | relative_url }}">10.2 Restricciones, keyof y typeof →</a></div>
