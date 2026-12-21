---
layout: lesson
route: typescript
title: 02.4 · Ámbito de variables
search_title: TypeScript · 02.4 · Ámbito de variables
search_description: Un bloque delimitado por llaves crea ámbito para let y const.
  Una variable interna con el mismo nombre oculta la exterior; no la cambia. var no
  respeta el ámbito de bloque.
permalink: /typescript/leccion02/04-ambito-de-variables/
lesson_id: leccion02
lesson_number: '02'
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

<h1>02.4 · Ámbito de variables</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/03-inferencia-any-unknown-y-conversiones/' | relative_url }}">← 02.3 Inferencia, any, unknown y conversiones</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion03/01-aritmetica-asignacion-y-precedencia/' | relative_url }}">03.1 Aritmética, asignación y precedencia →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un bloque delimitado por llaves crea ámbito para let y const. Una variable interna con el mismo nombre oculta la exterior; no la cambia. var no respeta el ámbito de bloque.

**Sintaxis y herramientas:** Las llaves delimitan un bloque; un identificador local deja de estar disponible fuera. La declaración debe preceder a su uso.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion02/02-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion02/02-04.svg' | relative_url }}" alt="Ejemplo visual: Ámbito de variables" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Ámbito de variables</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
let precio = 10;
{
  const precio = 5;
  console.log("Dentro", precio);
}
console.log("Fuera", precio);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/02-04/ejemplo.js
```

**Resultado esperado:**


```text
Dentro 5
Fuera 10
```

**Cómo interpretar el resultado:**

- Ámbito de bloque: precio interno = 5
- Sombreado: Dentro 5
- Ámbito exterior: Fuera 10

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Ámbito de bloque:** let y const solo están disponibles dentro del bloque donde se declaran (y sus bloques internos).
- **Sombreado:** Una declaración del mismo nombre en un bloque interno oculta temporalmente la externa, sin cambiarla.
- **Ámbito exterior:** Al salir del bloque vuelve a estar visible la variable externa. var no aplica esta misma regla de bloque.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>El ámbito no significa que el programa se ejecute en dos procesos distintos.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una variable exterior stock = 8 y un stock interior 2. Muestra ambos.

**Resultado que debes alcanzar:**


```text
Dentro 2
Fuera 8
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/02-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
let stock = 8;
{
  const stock = 2;
  console.log("Dentro", stock);
}
console.log("Fuera", stock);
```


```bash
npm run compilar
node salida/02-04/solucion.js
```

**Resultado:**


```text
Dentro 2
Fuera 8
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="02-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="02-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion02/03-inferencia-any-unknown-y-conversiones/' | relative_url }}">← 02.3 Inferencia, any, unknown y conversiones</a><a href="{{ '/typescript/leccion02/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion03/01-aritmetica-asignacion-y-precedencia/' | relative_url }}">03.1 Aritmética, asignación y precedencia →</a></div>
