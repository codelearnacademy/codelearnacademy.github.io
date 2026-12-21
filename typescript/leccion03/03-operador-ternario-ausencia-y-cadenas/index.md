---
layout: lesson
route: typescript
title: 03.3 · Operador ternario, ausencia y cadenas
search_title: TypeScript · 03.3 · Operador ternario, ausencia y cadenas
search_description: El ternario devuelve una de dos expresiones. || utiliza alternativa
  ante falsy; ?? solo ante null o undefined. Las cadenas tienen longitud y métodos;
  concatenar no convierte un número en valor numérico.
permalink: /typescript/leccion03/03-operador-ternario-ausencia-y-cadenas/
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

<h1>03.3 · Operador ternario, ausencia y cadenas</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion03/02-comparacion-igualdad-y-logica/' | relative_url }}">← 03.2 Comparación, igualdad y lógica</a><a href="{{ '/typescript/leccion03/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion04/01-if-else-if-y-else/' | relative_url }}">04.1 if, else if y else →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El ternario devuelve una de dos expresiones. || utiliza alternativa ante falsy; ?? solo ante null o undefined. Las cadenas tienen longitud y métodos; concatenar no convierte un número en valor numérico.

**Sintaxis y herramientas:** condicion ? valor1 : valor2; valor ?? alternativo; .trim() elimina espacios extremos; .toLowerCase() produce minúsculas; .includes(texto) comprueba coincidencia.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion03/03-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion03/03-03.svg' | relative_url }}" alt="Ejemplo visual: Operador ternario, ausencia y cadenas" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Operador ternario, ausencia y cadenas</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/03-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precio: number | null = 0;
const etiqueta = precio === 0 ? "Gratis" : "De pago";
console.log(etiqueta, precio ?? 99);
console.log(" Rally ".trim().toLowerCase().includes("ral"));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/03-03/ejemplo.js
```

**Resultado esperado:**


```text
Gratis 0
true
```

**Cómo interpretar el resultado:**

- Ternario: Gratis
- Ausencia: 0
- trim, toLowerCase, includes: true

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Ternario:** Escoge una de dos expresiones según una condición; resulta útil para obtener un valor.
- **Ausencia:** ?? aplica alternativa solo ante null o undefined; || también reemplaza 0, false o cadena vacía; ?. evita acceso si falta el receptor.
- **trim, toLowerCase, includes:** trim elimina espacio de los extremos, toLowerCase transforma a minúsculas e includes busca una subcadena.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>La unión number | null significa que se permite cualquiera de los dos tipos; las uniones se estudiarán en detalle en la lección 08. Aquí evita || con cero.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Comprueba que un juego de precio cero no se sustituye por 99. Usa una variable de precio ausente y muestra 99.

**Resultado que debes alcanzar:**


```text
0
99
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/03-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
let precio: number | null = 0;
console.log(precio ?? 99);
precio = null;
console.log(precio ?? 99);
```


```bash
npm run compilar
node salida/03-03/solucion.js
```

**Resultado:**


```text
0
99
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="03-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="03-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion03/02-comparacion-igualdad-y-logica/' | relative_url }}">← 03.2 Comparación, igualdad y lógica</a><a href="{{ '/typescript/leccion03/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion04/01-if-else-if-y-else/' | relative_url }}">04.1 if, else if y else →</a></div>
