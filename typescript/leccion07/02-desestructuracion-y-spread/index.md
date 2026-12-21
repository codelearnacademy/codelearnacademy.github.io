---
layout: lesson
route: typescript
title: 07.2 · Desestructuración y spread
search_title: TypeScript · 07.2 · Desestructuración y spread
search_description: Desestructurar extrae propiedades a nombres locales. Spread expande
  propiedades en un objeto nuevo; las últimas propiedades repetidas prevalecen. No
  copia de forma recursiva.
permalink: /typescript/leccion07/02-desestructuracion-y-spread/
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

<h1>07.2 · Desestructuración y spread</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/01-objetos-propiedades-y-metodos/' | relative_url }}">← 07.1 Objetos, propiedades y métodos</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/03-identidad-mutabilidad-y-copias-profundas/' | relative_url }}">07.3 Identidad, mutabilidad y copias profundas →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Desestructurar extrae propiedades a nombres locales. Spread expande propiedades en un objeto nuevo; las últimas propiedades repetidas prevalecen. No copia de forma recursiva.

**Sintaxis y herramientas:** const { titulo, precio } = juego; const oferta = { ...juego, precio: 0 }; [...lista] copia el contenedor.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion07/07-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion07/07-02.svg' | relative_url }}" alt="Ejemplo visual: Desestructuración y spread" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Desestructuración y spread</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = { titulo: "Rally", precio: 10 };
const { titulo } = juego;
const oferta = { ...juego, precio: 5 };
console.log(titulo, juego.precio, oferta.precio);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/07-02/ejemplo.js
```

**Resultado esperado:**


```text
Rally 10 5
```

**Cómo interpretar el resultado:**

- Desestructuración: titulo = Rally
- Spread: oferta.precio = 5
- Sobrescritura: Rally 10 5

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Desestructuración:** Extrae propiedades de un objeto en variables con una declaración abreviada.
- **Spread:** ...juego copia las propiedades propias enumerables a otro objeto (copia superficial).
- **Sobrescritura:** La propiedad posterior prevalece. Crear oferta no reasigna juego.precio.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>{ precio:5, ...juego } deja precio del original; el orden importa.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una copia cambiando el título a Prisma y conserva el precio.

**Resultado que debes alcanzar:**


```text
Rally Prisma 10
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = { titulo: "Rally", precio: 10 };
const copia = { ...juego, titulo: "Prisma" };
console.log(juego.titulo, copia.titulo, copia.precio);
```


```bash
npm run compilar
node salida/07-02/solucion.js
```

**Resultado:**


```text
Rally Prisma 10
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="07-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="07-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/01-objetos-propiedades-y-metodos/' | relative_url }}">← 07.1 Objetos, propiedades y métodos</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/03-identidad-mutabilidad-y-copias-profundas/' | relative_url }}">07.3 Identidad, mutabilidad y copias profundas →</a></div>
