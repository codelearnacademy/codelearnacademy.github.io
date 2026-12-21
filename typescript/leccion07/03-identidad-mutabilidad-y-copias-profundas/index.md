---
layout: lesson
route: typescript
title: 07.3 · Identidad, mutabilidad y copias profundas
search_title: TypeScript · 07.3 · Identidad, mutabilidad y copias profundas
search_description: Asignar un objeto a otra variable copia una referencia. Spread
  crea otro objeto exterior, pero los valores anidados pueden seguir compartidos.
  structuredClone crea copias profundas de datos compatibles, no de todas las funciones
  u objetos.
permalink: /typescript/leccion07/03-identidad-mutabilidad-y-copias-profundas/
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

<h1>07.3 · Identidad, mutabilidad y copias profundas</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/02-desestructuracion-y-spread/' | relative_url }}">← 07.2 Desestructuración y spread</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/04-objetos-anidados-y-contratos-de-datos/' | relative_url }}">07.4 Objetos anidados y contratos de datos →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Asignar un objeto a otra variable copia una referencia. Spread crea otro objeto exterior, pero los valores anidados pueden seguir compartidos. structuredClone crea copias profundas de datos compatibles, no de todas las funciones u objetos.

**Sintaxis y herramientas:** === compara identidad de objetos; structuredClone(objeto). Para actualizar una rama, copia también el objeto anidado.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion07/07-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion07/07-03.svg' | relative_url }}" alt="Ejemplo visual: Identidad, mutabilidad y copias profundas" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Identidad, mutabilidad y copias profundas</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const original = { titulo: "Rally", estudio: { nombre: "Pixel" } };
const copia = { ...original };
copia.estudio.nombre = "Arcade";
console.log(original.estudio.nombre, original === copia);
const profunda = structuredClone(original);
profunda.estudio.nombre = "Otro";
console.log(original.estudio.nombre, profunda.estudio.nombre);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/07-03/ejemplo.js
```

**Resultado esperado:**


```text
Arcade false
Arcade Otro
```

**Cómo interpretar el resultado:**

- Identidad: false
- Copia superficial: original.estudio.nombre = Arcade
- Copia profunda: Arcade Otro

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Identidad:** === entre objetos compara si son la misma referencia, no sus propiedades.
- **Copia superficial:** Spread crea objeto nuevo, pero conserva referencias a objetos anidados.
- **Copia profunda:** structuredClone crea copias recursivas de datos compatibles; una modificación anidada no se propaga al original.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No confundas identidad con igualdad de propiedades. Una copia superficial no garantiza inmutabilidad.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Copia solo la rama estudio usando spread anidado y demuestra que cambiarla no modifica el original.

**Resultado que debes alcanzar:**


```text
Pixel Arcade
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const original = { titulo: "Rally", estudio: { nombre: "Pixel" } };
const copia = { ...original, estudio: { ...original.estudio } };
copia.estudio.nombre = "Arcade";
console.log(original.estudio.nombre, copia.estudio.nombre);
```


```bash
npm run compilar
node salida/07-03/solucion.js
```

**Resultado:**


```text
Pixel Arcade
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="07-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="07-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/02-desestructuracion-y-spread/' | relative_url }}">← 07.2 Desestructuración y spread</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/04-objetos-anidados-y-contratos-de-datos/' | relative_url }}">07.4 Objetos anidados y contratos de datos →</a></div>
