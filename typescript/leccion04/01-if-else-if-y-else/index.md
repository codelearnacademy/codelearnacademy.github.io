---
layout: lesson
route: typescript
title: 04.1 · if, else if y else
search_title: TypeScript · 04.1 · if, else if y else
search_description: Una condición se evalúa antes de ejecutar su bloque. En una cadena
  if/else if/else solo entra una rama. El orden importa si varias condiciones pueden
  cumplirse.
permalink: /typescript/leccion04/01-if-else-if-y-else/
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

<h1>04.1 · if, else if y else</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion03/03-operador-ternario-ausencia-y-cadenas/' | relative_url }}">← 03.3 Operador ternario, ausencia y cadenas</a><a href="{{ '/typescript/leccion04/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion04/02-switch-y-casos/' | relative_url }}">04.2 switch y casos →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una condición se evalúa antes de ejecutar su bloque. En una cadena if/else if/else solo entra una rama. El orden importa si varias condiciones pueden cumplirse.

**Sintaxis y herramientas:** if (condicion) { ... } else if (...) { ... } else { ... }. Usa llaves aunque haya una única instrucción.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion04/04-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion04/04-01.svg' | relative_url }}" alt="Ejemplo visual: if, else if y else" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: if, else if y else</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/04-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
let precio: number = 7;
if (precio === 0) {
  console.log("Gratis");
} else if (precio <= 10) {
  console.log("Oferta");
} else {
  console.log("Normal");
}
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/04-01/ejemplo.js
```

**Resultado esperado:**


```text
Oferta
```

**Cómo interpretar el resultado:**

- if: false para precio 7.
- else if: true para precio 7.
- else: Oferta (no imprime Normal).

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **if:** Ejecuta el bloque si su condición es verdadera.
- **else if:** Comprueba otra condición solo si las anteriores son falsas.
- **else:** Se ejecuta únicamente cuando no se cumplió ninguna condición anterior.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Si evalúas precio &lt;= 10 antes de precio === 0, clasificas gratis como oferta.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Clasifica precio 0 y 15 ejecutando sendas variantes. Entrega la solución para 15.

**Resultado que debes alcanzar:**


```text
Normal
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/04-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
let precio: number = 15;
if (precio === 0) {
  console.log("Gratis");
} else if (precio <= 10) {
  console.log("Oferta");
} else {
  console.log("Normal");
}
```


```bash
npm run compilar
node salida/04-01/solucion.js
```

**Resultado:**


```text
Normal
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="04-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="04-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion03/03-operador-ternario-ausencia-y-cadenas/' | relative_url }}">← 03.3 Operador ternario, ausencia y cadenas</a><a href="{{ '/typescript/leccion04/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion04/02-switch-y-casos/' | relative_url }}">04.2 switch y casos →</a></div>
