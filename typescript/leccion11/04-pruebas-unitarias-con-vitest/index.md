---
layout: lesson
route: typescript
title: 11.4 · Pruebas unitarias con Vitest
search_title: TypeScript · 11.4 · Pruebas unitarias con Vitest
search_description: Una prueba unitaria verifica una pequeña unidad aislada. Arrange
  prepara valores, Act llama a la función, Assert compara. Una prueba verde no demuestra
  todos los casos; usa límites, vacío y ausencia.
permalink: /typescript/leccion11/04-pruebas-unitarias-con-vitest/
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

<h1>11.4 · Pruebas unitarias con Vitest</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/03-codigo-limpio-jsdoc-y-responsabilidades/' | relative_url }}">← 11.3 Código limpio, JSDoc y responsabilidades</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion12/01-html-css-vite-y-documento/' | relative_url }}">12.1 HTML, CSS, Vite y documento →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una prueba unitaria verifica una pequeña unidad aislada. Arrange prepara valores, Act llama a la función, Assert compara. Una prueba verde no demuestra todos los casos; usa límites, vacío y ausencia.

**Sintaxis y herramientas:** import { describe,it,expect } from &quot;vitest&quot;; expect(actual).toBe(esperado); toEqual compara estructuras. npm test -- ruta ejecuta una prueba.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion11/11-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion11/11-04.svg' | relative_url }}" alt="Ejemplo visual: Pruebas unitarias con Vitest" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Pruebas unitarias con Vitest</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.test.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-04/ejemplo.test.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { describe, it, expect } from "vitest";
import { filtrar } from "./filtro.js";
describe("filtro", () => {
  it("incluye limite", () => {
    const entrada = [0, 5, 6];
    const resultado = filtrar(entrada, 5);
    expect(resultado).toEqual([0, 5]);
  });
});
```

**Archivo `filtro.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-04/filtro.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export function filtrar(precios: number[], maximo: number): number[] { return precios.filter((p) => p <= maximo); }
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm test -- niveles/11-04/ejemplo.test.ts
```

**Resultado esperado:**

1 prueba superada.

**Cómo interpretar el resultado:**

- describe e it: Caso identificable.
- Preparar y actuar: [0,5]
- expect y toEqual: 1 prueba superada.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **describe e it:** Agrupan pruebas y nombran el comportamiento concreto que debe cumplirse.
- **Preparar y actuar:** Se definen datos y luego se ejecuta la función real, sin sustituir el cálculo a probar.
- **expect y toEqual:** Comparan valores estructuralmente y fallan si el resultado no coincide; una prueba debe poder fallar.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No pruebes el propio mock ni cambies la expectativa para ocultar un bug.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Añade pruebas de lista vacía y no mutación. Provoca un fallo cambiando &lt;= por &lt;; restaura.

**Resultado que debes alcanzar:**

2 pruebas superadas.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.test.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-04/solucion.test.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { it, expect } from "vitest";
import { filtrar } from "./filtro.js";
it("vacio", () => expect(filtrar([], 5)).toEqual([]));
it("no muta", () => {
  const entrada = [5, 0, 6];
  expect(filtrar(entrada, 5)).toEqual([5, 0]);
  expect(entrada).toEqual([5, 0, 6]);
});
```

**Archivo `filtro.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-04/filtro.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export function filtrar(precios: number[], maximo: number): number[] { return precios.filter((p) => p <= maximo); }
```


```bash
npm test -- niveles/11-04/solucion.test.ts
```

**Resultado:**

2 pruebas superadas.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="11-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="11-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/03-codigo-limpio-jsdoc-y-responsabilidades/' | relative_url }}">← 11.3 Código limpio, JSDoc y responsabilidades</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion12/01-html-css-vite-y-documento/' | relative_url }}">12.1 HTML, CSS, Vite y documento →</a></div>
