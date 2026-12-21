---
layout: lesson
route: typescript
title: 06.4 · sort, reduce, Set y Map
search_title: TypeScript · 06.4 · sort, reduce, Set y Map
search_description: sort modifica su receptor; por defecto compara como texto. reduce
  pasa un acumulador de una iteración a otra. Set evita duplicados según identidad;
  Map asocia claves a valores y permite consultar por clave.
permalink: /typescript/leccion06/04-sort-reduce-set-y-map/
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

<h1>06.4 · sort, reduce, Set y Map</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/03-map-y-filter/' | relative_url }}">← 06.3 map y filter</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/01-objetos-propiedades-y-metodos/' | relative_url }}">07.1 Objetos, propiedades y métodos →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

sort modifica su receptor; por defecto compara como texto. reduce pasa un acumulador de una iteración a otra. Set evita duplicados según identidad; Map asocia claves a valores y permite consultar por clave.

**Sintaxis y herramientas:** [...lista].sort((a,b) =&gt; a-b); reduce((ac,p) =&gt; ac+p, 0); new Set(lista); new Map([[clave,valor]]); .get(clave).

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion06/06-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion06/06-04.svg' | relative_url }}" alt="Ejemplo visual: sort, reduce, Set y Map" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: sort, reduce, Set y Map</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios = [10, 2, 2];
console.log([...precios].sort((a, b) => a - b).join(","));
console.log(precios.reduce((suma, p) => suma + p, 0));
console.log(new Set(precios).size);
const juegos = new Map([[1, "Rally"], [2, "Prisma"]]);
console.log(juegos.get(2));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/06-04/ejemplo.js
```

**Resultado esperado:**


```text
2,2,10
14
2
Prisma
```

**Cómo interpretar el resultado:**

- sort: [2,2,10]
- reduce: 14
- Set: 2
- Map: Prisma

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **sort:** Ordena en el propio array; copia primero con spread para no modificar el original. (a,b) =&gt; a-b ordena números ascendentemente.
- **reduce:** Acumula valores empezando por el inicial; el acumulador se pasa a la siguiente iteración.
- **Set:** Colección de valores únicos; size es su cantidad de elementos.
- **Map:** Relaciona claves y valores; get busca una clave (undefined si no existe); set permite actualizar.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>reduce sin valor inicial falla con lista vacía. La media de una lista vacía debe tratarse aparte.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Calcula suma y precio medio de [4,8,12] y comprueba que el orden original no cambia.

**Resultado que debes alcanzar:**


```text
24 8
4,8,12
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios = [4, 8, 12];
const total = precios.reduce((suma, p) => suma + p, 0);
console.log(total, total / precios.length);
console.log(precios.join(","));
```


```bash
npm run compilar
node salida/06-04/solucion.js
```

**Resultado:**


```text
24 8
4,8,12
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="06-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="06-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/03-map-y-filter/' | relative_url }}">← 06.3 map y filter</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/01-objetos-propiedades-y-metodos/' | relative_url }}">07.1 Objetos, propiedades y métodos →</a></div>
