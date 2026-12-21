---
layout: lesson
route: typescript
title: 08.1 · interface y type
search_title: TypeScript · 08.1 · interface y type
search_description: Una interfaz describe propiedades requeridas; un alias type puede
  expresar objetos, uniones y otros tipos. Se verifican al compilar y se eliminan
  del JavaScript emitido. Un array tipado admite cero elementos.
permalink: /typescript/leccion08/01-interface-y-type/
lesson_id: leccion08
lesson_number: 08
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

<h1>08.1 · interface y type</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/04-objetos-anidados-y-contratos-de-datos/' | relative_url }}">← 07.4 Objetos anidados y contratos de datos</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/02-opcionales-readonly-y-compatibilidad-estructural/' | relative_url }}">08.2 Opcionales, readonly y compatibilidad estructural →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una interfaz describe propiedades requeridas; un alias type puede expresar objetos, uniones y otros tipos. Se verifican al compilar y se eliminan del JavaScript emitido. Un array tipado admite cero elementos.

**Sintaxis y herramientas:** interface Resenia { id: number; puntuacion: number }. function obtenerResenias(): Resenia[]; type Estado = &quot;activo&quot; | &quot;baja&quot;.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion08/08-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion08/08-01.svg' | relative_url }}" alt="Ejemplo visual: interface y type" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: interface y type</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Resenia {
  id: number;
  puntuacion: number;
}
function obtenerResenias(): Resenia[] {
  return [];
}
const lista = obtenerResenias();
console.log(lista.length);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/08-01/ejemplo.js
```

**Resultado esperado:**


```text
0
```

**Cómo interpretar el resultado:**

- interface: Contrato estático de Resenia.
- type: Id representa number.
- Array de objetos y retorno: lista.length = 0

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **interface:** Describe la forma de un objeto: propiedades obligatorias y sus tipos. Desaparece del JavaScript emitido.
- **type:** Crea un alias de tipo; permite nombrar objetos, uniones y otros tipos.
- **Array de objetos y retorno:** Resenia[] define una colección de reseñas; : Resenia[] obliga a devolver un array compatible.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>La interfaz no valida un objeto recibido de una API. En un array vacío, lista[0] puede ser undefined.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Devuelve una reseña con id 1 y puntuacion 5, e imprime su puntuación con acceso seguro.

**Resultado que debes alcanzar:**


```text
5
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Resenia { id: number; puntuacion: number; }
function obtenerResenias(): Resenia[] { return [{ id: 1, puntuacion: 5 }]; }
const lista = obtenerResenias();
console.log(lista[0]?.puntuacion);
```


```bash
npm run compilar
node salida/08-01/solucion.js
```

**Resultado:**


```text
5
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="08-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="08-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion07/04-objetos-anidados-y-contratos-de-datos/' | relative_url }}">← 07.4 Objetos anidados y contratos de datos</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/02-opcionales-readonly-y-compatibilidad-estructural/' | relative_url }}">08.2 Opcionales, readonly y compatibilidad estructural →</a></div>
