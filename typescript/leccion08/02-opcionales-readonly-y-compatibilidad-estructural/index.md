---
layout: lesson
route: typescript
title: 08.2 · Opcionales, readonly y compatibilidad estructural
search_title: TypeScript · 08.2 · Opcionales, readonly y compatibilidad estructural
search_description: '? permite que una propiedad no exista. readonly limita asignar
  desde esa referencia tipada, pero no congela el objeto. TypeScript compara estructura,
  no exige que un objeto haya sido creado con un nombre de tipo.'
permalink: /typescript/leccion08/02-opcionales-readonly-y-compatibilidad-estructural/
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

<h1>08.2 · Opcionales, readonly y compatibilidad estructural</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/01-interface-y-type/' | relative_url }}">← 08.1 interface y type</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/03-uniones-intersecciones-literales-y-tuplas/' | relative_url }}">08.3 Uniones, intersecciones, literales y tuplas →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

? permite que una propiedad no exista. readonly limita asignar desde esa referencia tipada, pero no congela el objeto. TypeScript compara estructura, no exige que un objeto haya sido creado con un nombre de tipo.

**Sintaxis y herramientas:** interface Juego { readonly id:number; titulo:string; descripcion?:string }. ?. permite acceso seguro si existe; ?? aporta alternativa.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion08/08-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion08/08-02.svg' | relative_url }}" alt="Ejemplo visual: Opcionales, readonly y compatibilidad estructural" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Opcionales, readonly y compatibilidad estructural</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { readonly id: number; titulo: string; descripcion?: string; }
const original = { id: 1, titulo: "Rally", extra: true };
const lectura: Juego = original;
original.id = 2;
console.log(lectura.id, lectura.descripcion ?? "Sin descripcion");
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/08-02/ejemplo.js
```

**Resultado esperado:**


```text
2 Sin descripcion
```

**Cómo interpretar el resultado:**

- Propiedad opcional: Sin descripcion
- readonly: lectura.id también vale 2.
- Compatibilidad estructural: Válido aunque original tiene extra.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Propiedad opcional:** descripcion?: string permite omitir la propiedad; al leerla puede ser undefined.
- **readonly:** Impide asignar por esa referencia tipada durante la compilación, pero no congela el objeto en ejecución.
- **Compatibilidad estructural:** Un valor es compatible si contiene las propiedades requeridas con tipos compatibles; una variable puede tener propiedades extra.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>readonly no impide modificar el mismo objeto por otra referencia mutable.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea un objeto Juego con descripcion y muestra su longitud.

**Resultado que debes alcanzar:**


```text
8
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { readonly id: number; titulo: string; descripcion?: string; }
const juego: Juego = { id: 1, titulo: "Rally", descripcion: "Carreras" };
console.log(juego.descripcion?.length ?? 0);
```


```bash
npm run compilar
node salida/08-02/solucion.js
```

**Resultado:**


```text
8
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="08-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="08-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/01-interface-y-type/' | relative_url }}">← 08.1 interface y type</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/03-uniones-intersecciones-literales-y-tuplas/' | relative_url }}">08.3 Uniones, intersecciones, literales y tuplas →</a></div>
