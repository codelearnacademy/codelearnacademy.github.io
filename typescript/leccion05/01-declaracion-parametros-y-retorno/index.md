---
layout: lesson
route: typescript
title: 05.1 · Declaración, parámetros y retorno
search_title: TypeScript · 05.1 · Declaración, parámetros y retorno
search_description: Una función permite reutilizar un cálculo. Los parámetros tienen
  ámbito local; los argumentos son los valores proporcionados al invocar. return termina
  la función y entrega un valor; void indica que no se utiliza un retorno útil.
permalink: /typescript/leccion05/01-declaracion-parametros-y-retorno/
lesson_id: leccion05
lesson_number: '05'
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

<h1>05.1 · Declaración, parámetros y retorno</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion04/03-bucles-for-while-y-do-while/' | relative_url }}">← 04.3 Bucles for, while y do while</a><a href="{{ '/typescript/leccion05/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion05/02-parametros-opcionales-y-predeterminados/' | relative_url }}">05.2 Parámetros opcionales y predeterminados →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una función permite reutilizar un cálculo. Los parámetros tienen ámbito local; los argumentos son los valores proporcionados al invocar. return termina la función y entrega un valor; void indica que no se utiliza un retorno útil.

**Sintaxis y herramientas:** function calcularPrecio(precio: number, cantidad: number): number { return precio * cantidad; }. Invoca con argumentos en orden.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion05/05-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion05/05-01.svg' | relative_url }}" alt="Ejemplo visual: Declaración, parámetros y retorno" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Declaración, parámetros y retorno</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/05-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function calcularPrecio(precio: number, cantidad: number): number {
  return precio * cantidad;
}
const total = calcularPrecio(19.99, 2);
console.log(total.toFixed(2));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/05-01/ejemplo.js
```

**Resultado esperado:**


```text
39.98
```

**Cómo interpretar el resultado:**

- Declaración: Recibe dos números.
- Parámetros y argumentos: precio=19.99; cantidad=2
- return: 39.98

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Declaración:** function da nombre a un bloque reutilizable. El cuerpo no se ejecuta hasta llamar a la función.
- **Parámetros y argumentos:** Los parámetros son nombres de entrada; los argumentos son los valores de una llamada.
- **return:** Devuelve el resultado y termina la función; : number describe el tipo del valor devuelto.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Una función no se ejecuta al declararla. No substituyas return por console.log si otro código necesita el resultado.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Implementa calcularDescuento(precio, porcentaje) que devuelva precio final. Prueba 20 y 25.

**Resultado que debes alcanzar:**


```text
15
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/05-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function calcularDescuento(precio: number, porcentaje: number): number {
  return precio * (1 - porcentaje / 100);
}
console.log(calcularDescuento(20, 25));
```


```bash
npm run compilar
node salida/05-01/solucion.js
```

**Resultado:**


```text
15
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="05-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="05-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion04/03-bucles-for-while-y-do-while/' | relative_url }}">← 04.3 Bucles for, while y do while</a><a href="{{ '/typescript/leccion05/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion05/02-parametros-opcionales-y-predeterminados/' | relative_url }}">05.2 Parámetros opcionales y predeterminados →</a></div>
