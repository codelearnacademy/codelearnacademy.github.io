---
layout: lesson
route: typescript
title: 10.5 · DTO de creación, actualización y resumen
search_title: TypeScript · 10.5 · DTO de creación, actualización y resumen
search_description: DTO es el contrato de datos que se transmite. Omit excluye identificadores
  generados por el servidor, Partial permite actualizar campos de forma parcial y
  Pick selecciona campos para una vista. Las utilidades transforman tipos, no objetos
  en ejecución.
permalink: /typescript/leccion10/05-dto-de-creacion-actualizacion-y-resumen/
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

<h1>10.5 · DTO de creación, actualización y resumen</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/04-genericos-paginacion-y-diccionarios/' | relative_url }}">← 10.4 Genéricos, paginación y diccionarios</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/01-modulos-es-import-y-export/' | relative_url }}">11.1 Módulos ES: import y export →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

DTO es el contrato de datos que se transmite. Omit excluye identificadores generados por el servidor, Partial permite actualizar campos de forma parcial y Pick selecciona campos para una vista. Las utilidades transforman tipos, no objetos en ejecución.

**Sintaxis y herramientas:** type CrearJuegoDto = Omit&lt;Juego, &quot;id&quot;&gt;; type CambiarJuegoDto = Partial&lt;CrearJuegoDto&gt;; type ResumenJuego = Pick&lt;Juego, &quot;id&quot; | &quot;titulo&quot;&gt;.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion10/10-05.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion10/10-05.svg' | relative_url }}" alt="Ejemplo visual: DTO de creación, actualización y resumen" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: DTO de creación, actualización y resumen</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-05/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { readonly id: number; titulo: string; precio: number; genero: string; desarrolladora: string }
type CrearJuegoDto = Omit<Juego, "id">;
type CambiarJuegoDto = Partial<CrearJuegoDto>;
type ResumenJuego = Pick<Juego, "id" | "titulo">;
const alta: CrearJuegoDto = { titulo: "Rally", precio: 5, genero: "Aventura", desarrolladora: "Pixel" };
const cambio: CambiarJuegoDto = { precio: 0 };
const resumen: ResumenJuego = { id: 1, titulo: alta.titulo };
console.log(JSON.stringify(cambio));
console.log(resumen.id, resumen.titulo);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/10-05/ejemplo.js
```

**Resultado esperado:**


```text
{"precio":0}
1 Rally
```

**Cómo interpretar el resultado:**

- Omit elimina id del tipo de alta, pero no elimina propiedades en ejecución.
- Partial permite proporcionar únicamente precio; JSON.stringify genera {"precio":0}.
- Pick limita el resumen a id y titulo, que se construyen explícitamente.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Omit no elimina campos del objeto real. Construye el DTO explícitamente; PUT exige todos los campos editables y PATCH solo los que cambian. createdAt es común en otras APIs, no en este contrato.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea Prisma y un DTO parcial que actualice el género a Carreras. Muestra el cambio y el resumen.

**Resultado que debes alcanzar:**


```text
{"genero":"Carreras"}
2 Prisma
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-05/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { readonly id: number; titulo: string; precio: number; genero: string; desarrolladora: string }
type CrearJuegoDto = Omit<Juego, "id">;
type CambiarJuegoDto = Partial<CrearJuegoDto>;
type ResumenJuego = Pick<Juego, "id" | "titulo">;
const alta: CrearJuegoDto = { titulo: "Prisma", precio: 4, genero: "Aventura", desarrolladora: "Pixel" };
const cambio: CambiarJuegoDto = { genero: "Carreras" };
const resumen: ResumenJuego = { id: 2, titulo: alta.titulo };
console.log(JSON.stringify(cambio));
console.log(resumen.id, resumen.titulo);
```


```bash
npm run compilar
node salida/10-05/solucion.js
```

**Resultado:**


```text
{"genero":"Carreras"}
2 Prisma
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="10-05-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="10-05-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/04-genericos-paginacion-y-diccionarios/' | relative_url }}">← 10.4 Genéricos, paginación y diccionarios</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/01-modulos-es-import-y-export/' | relative_url }}">11.1 Módulos ES: import y export →</a></div>
