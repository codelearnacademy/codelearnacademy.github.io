---
layout: lesson
route: typescript
title: 08.3 · Uniones, intersecciones, literales y tuplas
search_title: TypeScript · 08.3 · Uniones, intersecciones, literales y tuplas
search_description: Una unión admite alternativas; una intersección exige ambas estructuras.
  Un literal limita valores exactos. Una tupla tipa posiciones. Un discriminante permite
  elegir variantes excluyentes.
permalink: /typescript/leccion08/03-uniones-intersecciones-literales-y-tuplas/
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

<h1>08.3 · Uniones, intersecciones, literales y tuplas</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/02-opcionales-readonly-y-compatibilidad-estructural/' | relative_url }}">← 08.2 Opcionales, readonly y compatibilidad estructural</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/04-narrowing-unknown-y-guardas/' | relative_url }}">08.4 Narrowing, unknown y guardas →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una unión admite alternativas; una intersección exige ambas estructuras. Un literal limita valores exactos. Una tupla tipa posiciones. Un discriminante permite elegir variantes excluyentes.

**Sintaxis y herramientas:** type Estado = &quot;carga&quot; | &quot;exito&quot;; type Ficha = Identidad &amp; Precio; type Par = [string,number]; switch sobre un discriminante.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion08/08-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion08/08-03.svg' | relative_url }}" alt="Ejemplo visual: Uniones, intersecciones, literales y tuplas" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Uniones, intersecciones, literales y tuplas</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
type Identidad = { id: number };
type Precio = { precio: number };
const ficha: Identidad & Precio = { id: 1, precio: 5 };
type Estado = "carga" | "exito";
const estado: Estado = "exito";
const par: [string, number] = ["Rally", ficha.precio];
console.log(estado, par[0], par[1]);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/08-03/ejemplo.js
```

**Resultado esperado:**


```text
exito Rally 5
```

**Cómo interpretar el resultado:**

- Unión: "exito" es válido; "otro" no.
- Intersección: id=1 y precio=5
- Tupla: par[0] = Rally; par[1] = 5

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Unión:** A | B admite cualquiera de los tipos; los literales limitan a valores concretos.
- **Intersección:** A &amp; B requiere satisfacer simultáneamente ambos contratos.
- **Tupla:** Un array con cantidad y tipos de posiciones conocidos de forma estática.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No accedas a total sin estrechar la unión. El compilador reconoce la rama del if.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Define una unión discriminada con carga y exito (total), e imprime el total solo en la variante correcta.

**Resultado que debes alcanzar:**


```text
3
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
type Estado = { tipo: "carga" } | { tipo: "exito"; total: number };
function mensaje(e: Estado): string {
  if (e.tipo === "exito") return String(e.total);
  return "Cargando";
}
console.log(mensaje({ tipo: "exito", total: 3 }));
```


```bash
npm run compilar
node salida/08-03/solucion.js
```

**Resultado:**


```text
3
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="08-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="08-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/02-opcionales-readonly-y-compatibilidad-estructural/' | relative_url }}">← 08.2 Opcionales, readonly y compatibilidad estructural</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/04-narrowing-unknown-y-guardas/' | relative_url }}">08.4 Narrowing, unknown y guardas →</a></div>
