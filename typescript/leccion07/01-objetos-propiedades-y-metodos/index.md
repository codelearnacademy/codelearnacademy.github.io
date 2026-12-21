---
layout: lesson
route: typescript
title: 07.1 · Objetos, propiedades y métodos
search_title: TypeScript · 07.1 · Objetos, propiedades y métodos
search_description: Un objeto agrupa pares clave-valor; las propiedades se leen con
  punto o corchetes. Un método es una función asociada al objeto. El objeto puede
  almacenar otros objetos y arrays.
permalink: /typescript/leccion07/01-objetos-propiedades-y-metodos/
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

<h1>07.1 · Objetos, propiedades y métodos</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/04-sort-reduce-set-y-map/' | relative_url }}">← 06.4 sort, reduce, Set y Map</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/02-desestructuracion-y-spread/' | relative_url }}">07.2 Desestructuración y spread →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un objeto agrupa pares clave-valor; las propiedades se leen con punto o corchetes. Un método es una función asociada al objeto. El objeto puede almacenar otros objetos y arrays.

**Sintaxis y herramientas:** const juego = { titulo: &quot;Rally&quot;, precio: 5 }; juego.titulo; juego[&quot;precio&quot;]. Un método puede devolver un dato calculado.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion07/07-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion07/07-01.svg' | relative_url }}" alt="Ejemplo visual: Objetos, propiedades y métodos" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Objetos, propiedades y métodos</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = { titulo: "Rally", precio: 5, disponible: true, etiqueta() { return this.titulo + " EUR " + this.precio; } };
console.log(juego.titulo);
console.log(juego["precio"]);
console.log(juego.etiqueta());
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/07-01/ejemplo.js
```

**Resultado esperado:**


```text
Rally
5
Rally EUR 5
```

**Cómo interpretar el resultado:**

- Objeto y propiedad: Rally
- Acceso con corchetes: 5
- Método y this: Rally EUR 5

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Objeto y propiedad:** Un objeto agrupa datos de una entidad mediante claves con valores.
- **Acceso con corchetes:** Permite acceder a una propiedad conocida o a una clave calculada con tipo adecuado.
- **Método y this:** Un método es una función asociada al objeto; cuando se llama como juego.etiqueta(), this refiere a juego.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>this depende de cómo se llama un método. Las propiedades de una const pueden modificarse.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea un objeto Prisma con precio 0 y un método etiqueta que devuelva su nombre.

**Resultado que debes alcanzar:**


```text
Prisma 0
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/07-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = { titulo: "Prisma", precio: 0, etiqueta() { return this.titulo; } };
console.log(juego.etiqueta(), juego.precio);
```


```bash
npm run compilar
node salida/07-01/solucion.js
```

**Resultado:**


```text
Prisma 0
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="07-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="07-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion06/04-sort-reduce-set-y-map/' | relative_url }}">← 06.4 sort, reduce, Set y Map</a><a href="{{ '/typescript/leccion07/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion07/02-desestructuracion-y-spread/' | relative_url }}">07.2 Desestructuración y spread →</a></div>
