---
layout: lesson
route: typescript
title: 10.3 · Partial, Pick, Omit y Record
search_title: TypeScript · 10.3 · Partial, Pick, Omit y Record
search_description: Los tipos utilitarios transforman tipos, no objetos en ejecución.
  Partial hace opcionales propiedades; Pick selecciona claves, Omit excluye; Record
  construye un mapa de claves y valores.
permalink: /typescript/leccion10/03-partial-pick-omit-y-record/
lesson_id: leccion10
lesson_number: '10'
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

<h1>10.3 · Partial, Pick, Omit y Record</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/02-restricciones-keyof-y-typeof/' | relative_url }}">← 10.2 Restricciones, keyof y typeof</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/04-genericos-paginacion-y-diccionarios/' | relative_url }}">10.4 Genéricos, paginación y diccionarios →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Los tipos utilitarios transforman tipos, no objetos en ejecución. Partial hace opcionales propiedades; Pick selecciona claves, Omit excluye; Record construye un mapa de claves y valores.

**Sintaxis y herramientas:** type Alta = Omit&lt;Juego,&quot;id&quot;&gt;; type Cambio = Partial&lt;Pick&lt;Juego,&quot;precio&quot;&gt;&gt;; Record&lt;&quot;carga&quot;|&quot;error&quot;,string&gt;.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion10/10-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion10/10-03.svg' | relative_url }}" alt="Ejemplo visual: Partial, Pick, Omit y Record" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Partial, Pick, Omit y Record</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { id: number; titulo: string; precio: number }
type Alta = Omit<Juego, "id">;
type Cambio = Partial<Pick<Juego, "precio">>;
const alta: Alta = { titulo: "Rally", precio: 5 };
const cambio: Cambio = { precio: 0 };
const mensajes: Record<"carga" | "error", string> = { carga: "Cargando", error: "Fallo" };
console.log(alta.titulo, cambio.precio, mensajes.carga);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/10-03/ejemplo.js
```

**Resultado esperado:**


```text
Rally 0 Cargando
```

**Cómo interpretar el resultado:**

- Omit: Alta exige titulo y precio.
- Pick y Partial: { precio: 0 } es válido.
- Record: Cargando

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Omit:** Construye un tipo sin las claves indicadas; no borra propiedades de objetos en ejecución.
- **Pick y Partial:** Pick selecciona propiedades y Partial las hace opcionales; se combinan para cambios parciales.
- **Record:** Define un objeto de claves conocidas cuyo valor tiene el tipo indicado.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>const alta: Alta = juego puede conservar id en ejecución. Construye un objeto nuevo.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Construye un DTO de alta explícitamente partiendo de Juego, sin enviar id. Imprime JSON.

**Resultado que debes alcanzar:**


```text
{"titulo":"Rally","precio":5}
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { id: number; titulo: string; precio: number }
type Alta = Omit<Juego, "id">;
const juego: Juego = { id: 1, titulo: "Rally", precio: 5 };
const alta: Alta = { titulo: juego.titulo, precio: juego.precio };
console.log(JSON.stringify(alta));
```


```bash
npm run compilar
node salida/10-03/solucion.js
```

**Resultado:**


```text
{"titulo":"Rally","precio":5}
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="10-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="10-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/02-restricciones-keyof-y-typeof/' | relative_url }}">← 10.2 Restricciones, keyof y typeof</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/04-genericos-paginacion-y-diccionarios/' | relative_url }}">10.4 Genéricos, paginación y diccionarios →</a></div>
