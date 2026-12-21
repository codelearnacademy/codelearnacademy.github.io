---
layout: lesson
route: typescript
title: 06.3 · map y filter
search_title: TypeScript · 06.3 · map y filter
search_description: map aplica una función a cada elemento y recoge sus retornos.
  filter conserva los elementos cuyo predicado es verdadero. Ambas crean arrays nuevos;
  un callback todavía puede mutar objetos compartidos.
permalink: /typescript/leccion06/03-map-y-filter/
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

<h1>06.3 · map y filter</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/02-modificar-buscar-y-comprobar/' | relative_url }}">← 06.2 Modificar, buscar y comprobar</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/04-sort-reduce-set-y-map/' | relative_url }}">06.4 sort, reduce, Set y Map →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

map aplica una función a cada elemento y recoge sus retornos. filter conserva los elementos cuyo predicado es verdadero. Ambas crean arrays nuevos; un callback todavía puede mutar objetos compartidos.

**Sintaxis y herramientas:** map((valor,indice) =&gt; resultado); filter(valor =&gt; condicion). Compara primero con un bucle for...of.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion06/06-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion06/06-03.svg' | relative_url }}" alt="Ejemplo visual: map y filter" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: map y filter</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios = [0, 5, 10];
const dobles: number[] = [];
for (const p of precios) dobles.push(p * 2);
console.log(dobles.join(","));
console.log(precios.map((p) => p * 2).join(","));
console.log(precios.filter((p) => p <= 5).join(","));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/06-03/ejemplo.js
```

**Resultado esperado:**


```text
0,10,20
0,10,20
0,5
```

**Cómo interpretar el resultado:**

- map: [0,10,20]
- filter: [0,5]
- Comparación con un bucle: [0,10,20]

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **map:** Transforma cada elemento y crea un nuevo array con la misma cantidad de elementos.
- **filter:** Conserva únicamente los valores cuyo callback devuelve true; el array original no cambia automáticamente.
- **Comparación con un bucle:** Un for...of junto con push puede realizar la misma transformación; map expresa la intención directamente.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>map no filtra por sí solo; filter no transforma valores.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Filtra los precios mayores que cero y aplica descuento del 20%.

**Resultado que debes alcanzar:**


```text
4,8
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios = [0, 5, 10];
const ofertas = precios.filter((p) => p > 0).map((p) => p * 0.8);
console.log(ofertas.join(","));
```


```bash
npm run compilar
node salida/06-03/solucion.js
```

**Resultado:**


```text
4,8
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="06-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="06-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/02-modificar-buscar-y-comprobar/' | relative_url }}">← 06.2 Modificar, buscar y comprobar</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/04-sort-reduce-set-y-map/' | relative_url }}">06.4 sort, reduce, Set y Map →</a></div>
