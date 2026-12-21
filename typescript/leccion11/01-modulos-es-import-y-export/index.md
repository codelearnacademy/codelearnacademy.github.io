---
layout: lesson
route: typescript
title: '11.1 · Módulos ES: import y export'
search_title: 'TypeScript · 11.1 · Módulos ES: import y export'
search_description: Un módulo tiene ámbito propio y declara símbolos que otros módulos
  pueden importar. import type se elimina al compilar; import de valores permanece
  en ejecución. El grafo de módulos determina dependencias.
permalink: /typescript/leccion11/01-modulos-es-import-y-export/
lesson_id: leccion11
lesson_number: '11'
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

<h1>11.1 · Módulos ES: import y export</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/05-dto-de-creacion-actualizacion-y-resumen/' | relative_url }}">← 10.5 DTO de creación, actualización y resumen</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/02-excepciones-y-validacion/' | relative_url }}">11.2 Excepciones y validación →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un módulo tiene ámbito propio y declara símbolos que otros módulos pueden importar. import type se elimina al compilar; import de valores permanece en ejecución. El grafo de módulos determina dependencias.

**Sintaxis y herramientas:** export function ...; import { calcular } from &quot;./precio.js&quot;; con compilación ESM, usa extensión .js en el import TS para que el JS emitido funcione.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion11/11-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion11/11-01.svg' | relative_url }}" alt="Ejemplo visual: Módulos ES: import y export" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Módulos ES: import y export</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { calcular } from "./precio.js";
console.log(calcular(5, 2));
```

**Archivo `precio.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-01/precio.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export function calcular(precio: number, cantidad: number): number { return precio * cantidad; }
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/11-01/ejemplo.js
```

**Resultado esperado:**


```text
10
```

**Cómo interpretar el resultado:**

- Módulo ES: Función exportada.
- import: calcular disponible.
- Responsabilidad: 10

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Módulo ES:** Cada archivo es una unidad con sus propios nombres; export publica los que estarán disponibles fuera.
- **import:** Trae un nombre exportado desde otro módulo. La ruta .js coincide con el archivo emitido aunque se escriba .ts.
- **Responsabilidad:** Separar el cálculo del programa principal permite reutilizarlo y probarlo sin duplicar la fórmula.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Si compilas para Node ESM no importes una ruta sin extensión. Los nombres exportados deben coincidir.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Separa una función de descuento en un módulo y consúmela desde solucion.ts.

**Resultado que debes alcanzar:**


```text
15
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { descuento } from "./descuento.js";
console.log(descuento(20, 25));
```

**Archivo `descuento.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-01/descuento.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export function descuento(precio: number, porcentaje: number): number { return precio * (1 - porcentaje / 100); }
```

**Archivo `precio.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-01/precio.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export function calcular(precio: number, cantidad: number): number { return precio * cantidad; }
```


```bash
npm run compilar
node salida/11-01/solucion.js
```

**Resultado:**


```text
15
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="11-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="11-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/05-dto-de-creacion-actualizacion-y-resumen/' | relative_url }}">← 10.5 DTO de creación, actualización y resumen</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/02-excepciones-y-validacion/' | relative_url }}">11.2 Excepciones y validación →</a></div>
