---
layout: lesson
route: typescript
title: 10.4 · Genéricos, paginación y diccionarios
search_title: TypeScript · 10.4 · Genéricos, paginación y diccionarios
search_description: Una restricción genérica exige una propiedad id y conserva el
  tipo completo del elemento. Pagina<T> representa un contrato habitual de listas
  paginadas. Una firma de índice o Record<string, string> describe un diccionario
  dinámico.
permalink: /typescript/leccion10/04-genericos-paginacion-y-diccionarios/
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

<h1>10.4 · Genéricos, paginación y diccionarios</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/03-partial-pick-omit-y-record/' | relative_url }}">← 10.3 Partial, Pick, Omit y Record</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/05-dto-de-creacion-actualizacion-y-resumen/' | relative_url }}">10.5 DTO de creación, actualización y resumen →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una restricción genérica exige una propiedad id y conserva el tipo completo del elemento. Pagina&lt;T&gt; representa un contrato habitual de listas paginadas. Una firma de índice o Record&lt;string, string&gt; describe un diccionario dinámico.

**Sintaxis y herramientas:** T extends { id: number }; interface Pagina&lt;T&gt;; { [clave: string]: string }; Record&lt;string, string&gt;.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion10/10-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion10/10-04.svg' | relative_url }}" alt="Ejemplo visual: Genéricos, paginación y diccionarios" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Genéricos, paginación y diccionarios</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { id: number; titulo: string }
interface Pagina<T> { data: T[]; total: number; page: number }
function buscar<T extends { id: number }>(lista: T[], id: number): T | undefined {
  return lista.find(x => x.id === id);
}
const pagina: Pagina<Juego> = { data: [{ id: 1, titulo: "Rally" }], total: 3, page: 1 };
const cabeceras: Record<string, string> = { Accept: "application/json" };
const filtros: { [clave: string]: string } = { genero: "Aventura" };
console.log(buscar(pagina.data, 1)?.titulo);
console.log(pagina.total, pagina.page);
console.log(cabeceras["Accept"], filtros["genero"]);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/10-04/ejemplo.js
```

**Resultado esperado:**


```text
Rally
3 1
application/json Aventura
```

**Cómo interpretar el resultado:**

- Pagina&lt;Juego&gt; conserva el contrato de un juego dentro de data. total representa el número de registros del ejemplo, no el tamaño del array local.
- buscar exige elementos con id y encuentra el id 1; devuelve el tipo concreto Juego o undefined.
- Record y la firma de índice permiten consultar Accept y genero por su clave.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Este contrato paginado es una simulación local. La API PIXEL PLAY devuelve un array y admite limite, genero y desarrolladora; no tiene total, page ni ordenamiento remoto.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Modela una página con Prisma, id 2, total 5, página 2, y filtro Carreras. Busca el identificador 2.

**Resultado que debes alcanzar:**


```text
Prisma
5 2
Carreras
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { id: number; titulo: string }
interface Pagina<T> { data: T[]; total: number; page: number }
function buscar<T extends { id: number }>(lista: T[], id: number): T | undefined {
  return lista.find(x => x.id === id);
}
const pagina: Pagina<Juego> = { data: [{ id: 2, titulo: "Prisma" }], total: 5, page: 2 };
const filtros: { [clave: string]: string } = { genero: "Carreras" };
console.log(buscar(pagina.data, 2)?.titulo);
console.log(pagina.total, pagina.page);
console.log(filtros["genero"]);
```


```bash
npm run compilar
node salida/10-04/solucion.js
```

**Resultado:**


```text
Prisma
5 2
Carreras
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="10-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="10-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/03-partial-pick-omit-y-record/' | relative_url }}">← 10.3 Partial, Pick, Omit y Record</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/05-dto-de-creacion-actualizacion-y-resumen/' | relative_url }}">10.5 DTO de creación, actualización y resumen →</a></div>
