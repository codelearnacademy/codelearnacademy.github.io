---
layout: lesson
route: typescript
title: 06.1 · Arrays, índices y recorrido
search_title: TypeScript · 06.1 · Arrays, índices y recorrido
search_description: Un array es una colección ordenada de valores; los índices comienzan
  en 0. length mide tamaño, no último índice. Un acceso fuera de rango retorna undefined.
  for...of recorre valores; for...in enumera claves, no es la opción para recorrer
  valores de un array.
permalink: /typescript/leccion06/01-arrays-indices-y-recorrido/
lesson_id: leccion06
lesson_number: '06'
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

<h1>06.1 · Arrays, índices y recorrido</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion05/03-funciones-anonimas-flecha-y-callbacks/' | relative_url }}">← 05.3 Funciones anónimas, flecha y callbacks</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/02-modificar-buscar-y-comprobar/' | relative_url }}">06.2 Modificar, buscar y comprobar →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un array es una colección ordenada de valores; los índices comienzan en 0. length mide tamaño, no último índice. Un acceso fuera de rango retorna undefined. for...of recorre valores; for...in enumera claves, no es la opción para recorrer valores de un array.

**Sintaxis y herramientas:** number[] o Array&lt;number&gt;. push agrega al final y devuelve longitud; pop extrae último; shift extrae primero; unshift inserta al inicio.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion06/06-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion06/06-01.svg' | relative_url }}" alt="Ejemplo visual: Arrays, índices y recorrido" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Arrays, índices y recorrido</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios: number[] = [5, 10];
precios.push(0);
for (const precio of precios) { console.log(precio); }
console.log(precios.length, precios[9]);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/06-01/ejemplo.js
```

**Resultado esperado:**


```text
5
10
0
3 undefined
```

**Cómo interpretar el resultado:**

- Array tipado: precios[0] = 5
- push y length: 3
- for...of: 5, 10, 0
- Índice fuera de rango: undefined

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Array tipado:** number[] contiene números ordenados; el índice inicial es cero.
- **push y length:** push añade al final y devuelve la nueva longitud; length indica cuántos elementos contiene.
- **for...of:** Recorre directamente cada valor, en vez de sus índices.
- **Índice fuera de rango:** El acceso inexistente devuelve undefined; noUncheckedIndexedAccess obliga a considerar ese caso.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No asumas que precios[0] existe; comprueba undefined antes de operar.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una lista de tres precios, elimina el primero e imprime el resto y su longitud.

**Resultado que debes alcanzar:**


```text
10
0
2
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios: number[] = [5, 10, 0];
precios.shift();
for (const precio of precios) { console.log(precio); }
console.log(precios.length);
```


```bash
npm run compilar
node salida/06-01/solucion.js
```

**Resultado:**


```text
10
0
2
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="06-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="06-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion05/03-funciones-anonimas-flecha-y-callbacks/' | relative_url }}">← 05.3 Funciones anónimas, flecha y callbacks</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/02-modificar-buscar-y-comprobar/' | relative_url }}">06.2 Modificar, buscar y comprobar →</a></div>
