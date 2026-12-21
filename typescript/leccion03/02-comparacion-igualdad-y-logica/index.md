---
layout: lesson
route: typescript
title: 03.2 · Comparación, igualdad y lógica
search_title: TypeScript · 03.2 · Comparación, igualdad y lógica
search_description: Una comparación produce boolean. === compara sin coerción; ==
  permite ciertas conversiones. && requiere condiciones verdaderas, || admite al menos
  una; ! niega. Los operadores cortocircuitan.
permalink: /typescript/leccion03/02-comparacion-igualdad-y-logica/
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

<h1>03.2 · Comparación, igualdad y lógica</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion03/01-aritmetica-asignacion-y-precedencia/' | relative_url }}">← 03.1 Aritmética, asignación y precedencia</a><a href="{{ '/typescript/leccion03/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion03/03-operador-ternario-ausencia-y-cadenas/' | relative_url }}">03.3 Operador ternario, ausencia y cadenas →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una comparación produce boolean. === compara sin coerción; == permite ciertas conversiones. &amp;&amp; requiere condiciones verdaderas, || admite al menos una; ! niega. Los operadores cortocircuitan.

**Sintaxis y herramientas:** &lt;, &lt;=, &gt;, &gt;= comparan cantidades; !== comprueba desigualdad estricta. Boolean(valor) muestra la conversión lógica.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion03/03-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion03/03-02.svg' | relative_url }}" alt="Ejemplo visual: Comparación, igualdad y lógica" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Comparación, igualdad y lógica</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/03-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precio = 5;
const stock = 2;
console.log(precio <= 10 && stock > 0);
console.log(Number("5") === precio);
console.log(Boolean("false"));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/03-02/ejemplo.js
```

**Resultado esperado:**


```text
true
true
true
```

**Cómo interpretar el resultado:**

- Comparación: true
- Lógica: true
- Truthiness: true

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Comparación:** &lt;, &lt;=, &gt; y &gt;= comparan valores; === y !== comparan sin convertir tipos.
- **Lógica:** &amp;&amp; exige dos operandos verdaderos; || acepta alguno; ! niega. También aplican cortocircuito y pueden devolver operandos.
- **Truthiness:** Boolean convierte según las reglas de JavaScript. Una cadena no vacía, incluso "false", es verdadera.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No confundas = con ===. &quot;false&quot; es texto y se convierte a true.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Determina si un juego de 12 euros y stock 0 es comprable con presupuesto de 15.

**Resultado que debes alcanzar:**


```text
false
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/03-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precio = 12;
const stock = 0;
const presupuesto = 15;
console.log(precio <= presupuesto && stock > 0);
```


```bash
npm run compilar
node salida/03-02/solucion.js
```

**Resultado:**


```text
false
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="03-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="03-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion03/01-aritmetica-asignacion-y-precedencia/' | relative_url }}">← 03.1 Aritmética, asignación y precedencia</a><a href="{{ '/typescript/leccion03/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion03/03-operador-ternario-ausencia-y-cadenas/' | relative_url }}">03.3 Operador ternario, ausencia y cadenas →</a></div>
