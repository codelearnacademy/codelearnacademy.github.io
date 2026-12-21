---
layout: lesson
route: typescript
title: 04.2 · switch y casos
search_title: TypeScript · 04.2 · switch y casos
search_description: switch compara la expresión con cada case mediante igualdad estricta.
  break termina la selección; sin break continúa el caso siguiente. default cubre
  los restantes.
permalink: /typescript/leccion04/02-switch-y-casos/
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

<h1>04.2 · switch y casos</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion04/01-if-else-if-y-else/' | relative_url }}">← 04.1 if, else if y else</a><a href="{{ '/typescript/leccion04/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion04/03-bucles-for-while-y-do-while/' | relative_url }}">04.3 Bucles for, while y do while →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

switch compara la expresión con cada case mediante igualdad estricta. break termina la selección; sin break continúa el caso siguiente. default cubre los restantes.

**Sintaxis y herramientas:** switch (opcion) { case &quot;a&quot;: ...; break; default: ...; }. Útil para alternativas discretas.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion04/04-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion04/04-02.svg' | relative_url }}" alt="Ejemplo visual: switch y casos" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: switch y casos</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/04-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const genero: string = "Carreras";
switch (genero) {
  case "Carreras": console.log("Motor"); break;
  case "Rol": console.log("Aventura"); break;
  default: console.log("Otro");
}
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/04-02/ejemplo.js
```

**Resultado esperado:**


```text
Motor
```

**Cómo interpretar el resultado:**

- switch y case: Entra en Carreras.
- break: Motor
- default: No se ejecuta para Carreras.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **switch y case:** Comparan una expresión con casos por igualdad estricta. El primer caso que coincide comienza a ejecutarse.
- **break:** Sale del switch; sin break podría continuar al siguiente caso (fall-through).
- **default:** Rama de respaldo cuando no coincide ningún caso.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No olvides break cuando no quieras caer al caso siguiente.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Añade el caso Puzles que imprima Logica; comprueba el resultado.

**Resultado que debes alcanzar:**


```text
Logica
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/04-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const genero: string = "Puzles";
switch (genero) {
  case "Carreras": console.log("Motor"); break;
  case "Rol": console.log("Aventura"); break;
  case "Puzles": console.log("Logica"); break;
  default: console.log("Otro");
}
```


```bash
npm run compilar
node salida/04-02/solucion.js
```

**Resultado:**


```text
Logica
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="04-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="04-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion04/01-if-else-if-y-else/' | relative_url }}">← 04.1 if, else if y else</a><a href="{{ '/typescript/leccion04/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion04/03-bucles-for-while-y-do-while/' | relative_url }}">04.3 Bucles for, while y do while →</a></div>
