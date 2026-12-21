---
layout: lesson
route: typescript
title: 06.2 · Modificar, buscar y comprobar
search_title: TypeScript · 06.2 · Modificar, buscar y comprobar
search_description: splice modifica el array y devuelve elementos eliminados; slice
  produce una copia parcial. includes prueba presencia. find retorna primera coincidencia
  o undefined; some comprueba alguna y every todas.
permalink: /typescript/leccion06/02-modificar-buscar-y-comprobar/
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

<h1>06.2 · Modificar, buscar y comprobar</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/01-arrays-indices-y-recorrido/' | relative_url }}">← 06.1 Arrays, índices y recorrido</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/03-map-y-filter/' | relative_url }}">06.3 map y filter →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

splice modifica el array y devuelve elementos eliminados; slice produce una copia parcial. includes prueba presencia. find retorna primera coincidencia o undefined; some comprueba alguna y every todas.

**Sintaxis y herramientas:** splice(inicio,cantidad,...nuevos); slice(inicio,finExcluido); find(callback); includes(valor); some(callback); every(callback).

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion06/06-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion06/06-02.svg' | relative_url }}" alt="Ejemplo visual: Modificar, buscar y comprobar" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Modificar, buscar y comprobar</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios = [5, 10, 0];
console.log(precios.find((p) => p > 5));
console.log(precios.some((p) => p === 0), precios.every((p) => p >= 0));
console.log(precios.includes(5));
console.log(precios.slice(0, 2).join(","));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/06-02/ejemplo.js
```

**Resultado esperado:**


```text
10
true true
true
5,10
```

**Cómo interpretar el resultado:**

- find: 10
- some y every: true; true
- includes: true
- slice y join: 5,10

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **find:** Devuelve el primer elemento que satisface la condición o undefined si no existe.
- **some y every:** some comprueba si alguno cumple; every si todos cumplen. Un array vacío devuelve false y true respectivamente.
- **includes:** Busca si existe un valor en la colección, sin necesitar callback.
- **slice y join:** slice copia un intervalo sin incluir el límite final; join convierte elementos en texto con separador.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>find puede devolver undefined. every sobre lista vacía devuelve true.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Reemplaza el segundo valor por 7 y comprueba que existe 7 y que todos los precios son no negativos.

**Resultado que debes alcanzar:**


```text
5,7,0
true true
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/06-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const precios = [5, 10, 0];
precios.splice(1, 1, 7);
console.log(precios.join(","));
console.log(precios.includes(7), precios.every((p) => p >= 0));
```


```bash
npm run compilar
node salida/06-02/solucion.js
```

**Resultado:**


```text
5,7,0
true true
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="06-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="06-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/01-arrays-indices-y-recorrido/' | relative_url }}">← 06.1 Arrays, índices y recorrido</a><a href="{{ '/typescript/leccion06/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/03-map-y-filter/' | relative_url }}">06.3 map y filter →</a></div>
