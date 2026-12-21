---
layout: lesson
route: typescript
title: 01.3 · Configuración y depuración inicial
search_title: TypeScript · 01.3 · Configuración y depuración inicial
search_description: tsconfig.json agrupa opciones del compilador. strict establece
  comprobaciones; target elige el nivel de sintaxis; outDir dirige la salida; noEmit
  comprueba sin escribir JS; sourceMap relaciona líneas del JS con TS. Un diagnóstico
  indica ubicación y causa.
permalink: /typescript/leccion01/03-configuracion-y-depuracion-inicial/
lesson_id: leccion01
lesson_number: '01'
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

<h1>01.3 · Configuración y depuración inicial</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion01/02-compilar-typescript-a-javascript/' | relative_url }}">← 01.2 Compilar TypeScript a JavaScript</a><a href="{{ '/typescript/leccion01/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/01-declarar-variables-let-y-const/' | relative_url }}">02.1 Declarar variables: let y const →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

tsconfig.json agrupa opciones del compilador. strict establece comprobaciones; target elige el nivel de sintaxis; outDir dirige la salida; noEmit comprueba sin escribir JS; sourceMap relaciona líneas del JS con TS. Un diagnóstico indica ubicación y causa.

**Sintaxis y herramientas:** npm run typecheck usa tsconfig.json; npm run compilar usa una configuración de emisión. En el laboratorio individual, --sourceMap genera .js.map. El inspector permite observar valores y avanzar por instrucciones.

| Opción | Función |
|---|---|
| `strict: true` | Activa el conjunto de comprobaciones estrictas, incluido noImplicitAny. |
| `noImplicitAny` | Detecta parámetros implícitamente any. |
| `target: ES2022` | Selecciona la sintaxis JavaScript de salida. |
| `module: ESNext` | Mantiene los módulos ES. |
| `moduleResolution: Bundler` | Resuelve dependencias de acuerdo con el uso de Vite en este proyecto. |
| `noEmit` | Comprueba sin emitir archivos. |
| `noUncheckedIndexedAccess` | Obliga a considerar undefined en accesos por índice. |
| `sourceMap` | Relaciona el JS emitido con el código TS. |

Ejecuta `npm run typecheck`, y luego `npm run compilar` para ver la diferencia. Usa una copia con `const titulo: string = undefined;` para observar el diagnóstico de strictNullChecks; restaura el ejemplo antes de compilar.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion01/01-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion01/01-03.svg' | relative_url }}" alt="Ejemplo visual: Configuración y depuración inicial" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Configuración y depuración inicial</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/01-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const unidades: number = 2;
const precio: number = 5;
console.log(unidades * precio);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/01-03/ejemplo.js
```

**Resultado esperado:**


```text
10
```

**Cómo interpretar el resultado:**

- tsconfig.json: Comprueba sin emitir.
- sourceMap: JS y mapas .js.map.
- Depuración: 2 * 5 = 10

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **tsconfig.json:** Agrupa opciones del compilador: strict comprueba tipos, target elige sintaxis de salida y outDir define destino.
- **sourceMap:** Relaciona posiciones del JavaScript emitido con el TypeScript original; el depurador puede mostrar la línea fuente.
- **Depuración:** Un punto de interrupción permite examinar variables antes de evaluar una expresión; no altera su valor por sí mismo.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>El análisis de tipos no ejecuta el programa. En Node puedes usar node --inspect-brk --enable-source-maps ruta.js y conectar chrome://inspect localmente.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Compila con --sourceMap, abre el mapa y ejecuta el JS. Cambia las unidades a 3.

**Resultado que debes alcanzar:**


```text
15
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/01-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const unidades: number = 3;
const precio: number = 5;
console.log(unidades * precio);
```


```bash
npm run compilar
node salida/01-03/solucion.js
```

**Resultado:**


```text
15
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="01-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="01-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion01/02-compilar-typescript-a-javascript/' | relative_url }}">← 01.2 Compilar TypeScript a JavaScript</a><a href="{{ '/typescript/leccion01/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion02/01-declarar-variables-let-y-const/' | relative_url }}">02.1 Declarar variables: let y const →</a></div>
