---
layout: lesson
route: typescript
title: 07.4 · Objetos anidados y contratos de datos
search_title: TypeScript · 07.4 · Objetos anidados y contratos de datos
search_description: Un objeto puede contener otros objetos y arrays. Un contrato JSON
  describe la estructura transmitida, no los métodos de una clase. Antes de recibir
  datos reales, modelamos un juego y sus reseñas con datos locales.
permalink: /typescript/leccion07/04-objetos-anidados-y-contratos-de-datos/
lesson_id: leccion07
lesson_number: '07'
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

<h1>07.4 · Objetos anidados y contratos de datos</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/03-identidad-mutabilidad-y-copias-profundas/' | relative_url }}">← 07.3 Identidad, mutabilidad y copias profundas</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/01-interface-y-type/' | relative_url }}">08.1 interface y type →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un objeto puede contener otros objetos y arrays. Un contrato JSON describe la estructura transmitida, no los métodos de una clase. Antes de recibir datos reales, modelamos un juego y sus reseñas con datos locales.

**Sintaxis y herramientas:** Acceso mediante juego.estudio.nombre; array de reseñas con length; ?. y ?? para valores opcionales.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion07/07-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion07/07-04.svg' | relative_url }}" alt="Ejemplo visual: Objetos anidados y contratos de datos" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Objetos anidados y contratos de datos</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = {
  titulo: "Rally",
  estudio: { nombre: "Pixel" },
  resenias: [{ puntuacion: 5 }, { puntuacion: 3 }]
};
console.log(juego.estudio.nombre);
console.log(juego.resenias.length);
console.log(juego.resenias[0]?.puntuacion ?? 0);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/07-04/ejemplo.js
```

**Resultado esperado:**


```text
Pixel
2
5
```

**Cómo interpretar el resultado:**

- estudio es un objeto contenido dentro de juego; su propiedad nombre vale Pixel.
- resenias es un array de dos elementos. Su propiedad length devuelve 2.
- El acceso al índice 0 encuentra la primera puntuación (5). Si no existe, ?. y ?? producen la alternativa 0.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Este modelo es un ejemplo local. La API educativa presenta juegos y reseñas en recursos diferentes; no supongas que GET /api/juegos/{id} incluye las reseñas.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea Prisma con estudio Arcade y una reseña de 4. Muestra estudio, cantidad y primera puntuación.

**Resultado que debes alcanzar:**


```text
Arcade
1
4
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = {
  titulo: "Prisma",
  estudio: { nombre: "Arcade" },
  resenias: [{ puntuacion: 4 }]
};
console.log(juego.estudio.nombre);
console.log(juego.resenias.length);
console.log(juego.resenias[0]?.puntuacion ?? 0);
```


```bash
npm run compilar
node salida/07-04/solucion.js
```

**Resultado:**


```text
Arcade
1
4
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="07-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="07-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/03-identidad-mutabilidad-y-copias-profundas/' | relative_url }}">← 07.3 Identidad, mutabilidad y copias profundas</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/01-interface-y-type/' | relative_url }}">08.1 interface y type →</a></div>
