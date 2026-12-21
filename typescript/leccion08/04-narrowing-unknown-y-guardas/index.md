---
layout: lesson
route: typescript
title: 08.4 · Narrowing, unknown y guardas
search_title: TypeScript · 08.4 · Narrowing, unknown y guardas
search_description: unknown representa un valor que debe comprobarse. typeof, in,
  instanceof y comparaciones reducen alternativas. Un predicado x is Juego comunica
  al compilador el resultado de comprobaciones reales; as solo afirma un tipo.
permalink: /typescript/leccion08/04-narrowing-unknown-y-guardas/
lesson_id: leccion08
lesson_number: 08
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

<h1>08.4 · Narrowing, unknown y guardas</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/03-uniones-intersecciones-literales-y-tuplas/' | relative_url }}">← 08.3 Uniones, intersecciones, literales y tuplas</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/05-afirmaciones-de-tipo-y-datos-sin-validar/' | relative_url }}">08.5 Afirmaciones de tipo y datos sin validar →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

unknown representa un valor que debe comprobarse. typeof, in, instanceof y comparaciones reducen alternativas. Un predicado x is Juego comunica al compilador el resultado de comprobaciones reales; as solo afirma un tipo.

**Sintaxis y herramientas:** function esJuego(x: unknown): x is Juego { ... }. Verifica objeto no nulo, campos y límites. No uses as para validar.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion08/08-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion08/08-04.svg' | relative_url }}" alt="Ejemplo visual: Narrowing, unknown y guardas" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Narrowing, unknown y guardas</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { titulo: string; precio: number }
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null && "titulo" in x && typeof x.titulo === "string" && "precio" in x && typeof x.precio === "number" && Number.isFinite(x.precio) && x.precio >= 0;
}
console.log(esJuego({ titulo: "Rally", precio: 0 }));
console.log(esJuego({ titulo: "Rally", precio: "0" }));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/08-04/ejemplo.js
```

**Resultado esperado:**


```text
true
false
```

**Cómo interpretar el resultado:**

- unknown: Recibe cualquier valor.
- Narrowing: Permite examinar propiedades si es objeto.
- Guarda de tipo: true
- Dato incorrecto: false

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **unknown:** Un dato no fiable se mantiene sin asumir su forma hasta validarlo.
- **Narrowing:** typeof, in y comprobación de null reducen los tipos posibles al recorrer una rama.
- **Guarda de tipo:** x is Juego informa al compilador del tipo si la función devuelve true; debe realizar verificaciones reales.
- **Dato incorrecto:** Una cadena "0" no es un número y no cumple el contrato. La guarda no convierte valores.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>typeof null es object. No uses una aserción como sustituto de la verificación.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una guarda para Resenia con puntuacion entera entre 1 y 5. Prueba 5 y 6.

**Resultado que debes alcanzar:**


```text
true false
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Resenia { puntuacion: number }
function esResenia(x: unknown): x is Resenia {
  return typeof x === "object" && x !== null && "puntuacion" in x && typeof x.puntuacion === "number" && Number.isInteger(x.puntuacion) && x.puntuacion >= 1 && x.puntuacion <= 5;
}
console.log(esResenia({ puntuacion: 5 }), esResenia({ puntuacion: 6 }));
```


```bash
npm run compilar
node salida/08-04/solucion.js
```

**Resultado:**


```text
true false
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="08-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="08-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/03-uniones-intersecciones-literales-y-tuplas/' | relative_url }}">← 08.3 Uniones, intersecciones, literales y tuplas</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/05-afirmaciones-de-tipo-y-datos-sin-validar/' | relative_url }}">08.5 Afirmaciones de tipo y datos sin validar →</a></div>
