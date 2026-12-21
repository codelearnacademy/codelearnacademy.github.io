---
layout: lesson
route: typescript
title: 01.2 · Compilar TypeScript a JavaScript
search_title: TypeScript · 01.2 · Compilar TypeScript a JavaScript
search_description: 'El compilador comprueba el código y emite JavaScript. La anotación
  : string y : number desaparece; no convierte valores. Los navegadores ejecutan JavaScript.
  El fichero .js se genera en salida.'
permalink: /typescript/leccion01/02-compilar-typescript-a-javascript/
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

<h1>01.2 · Compilar TypeScript a JavaScript</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion01/01-primer-programa-y-comentarios/' | relative_url }}">← 01.1 Primer programa y comentarios</a><a href="{{ '/typescript/leccion01/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion01/03-configuracion-y-depuracion-inicial/' | relative_url }}">01.3 Configuración y depuración inicial →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El compilador comprueba el código y emite JavaScript. La anotación : string y : number desaparece; no convierte valores. Los navegadores ejecutan JavaScript. El fichero .js se genera en salida.

**Sintaxis y herramientas:** const nombre: string = &quot;Rally&quot; declara un valor de texto; npx tsc archivo.ts --target ES2022 --strict --noEmitOnError --outDir salida emite si no hay errores. node salida/archivo.js ejecuta el JS generado.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion01/01-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion01/01-02.svg' | relative_url }}" alt="Ejemplo visual: Compilar TypeScript a JavaScript" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Compilar TypeScript a JavaScript</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/01-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo: string = "Rally";
const precio: number = 19.99;
console.log(titulo, precio);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/01-02/ejemplo.js
```

**Resultado esperado:**


```text
Rally 19.99
```

TypeScript se compila, no se interpreta como JavaScript sin transformar. Este es el JavaScript que emite el laboratorio para el ejemplo:

```javascript
const titulo = "Rally";
const precio = 19.99;
console.log(titulo, precio);
export {};
```

Las anotaciones desaparecen; `export {}` marca el módulo. Comprueba el fichero `salida/01-02/ejemplo.js`. Cambia el tipo de precio por una cadena en una copia y vuelve a comprobar: el compilador detecta el error antes de emitir.

**Cómo interpretar el resultado:**

- Anotación estática: Variable numérica válida.
- Compilación: JavaScript emitido.
- Ejecución: Rally 19.99

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Anotación estática:** La anotación indica el tipo que el compilador debe comprobar; no convierte el valor.
- **Compilación:** tsc verifica tipos y emite JavaScript; elimina las anotaciones. --noEmitOnError evita nueva emisión si hay error.
- **Ejecución:** Node ejecuta el fichero .js. console.log recibe los dos valores en orden.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No ejecutes un JS antiguo tras un error: usa una carpeta de salida nueva o comprueba su fecha. noEmitOnError impide nueva emisión, no borra archivos existentes.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Cambia el precio por 9.99 y compila. Después, en una copia, intenta asignar &quot;9.99&quot; al tipo number; observa el diagnóstico y restaura.

**Resultado que debes alcanzar:**


```text
Rally 9.99
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/01-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const titulo: string = "Rally";
const precio: number = 9.99;
console.log(titulo, precio);
```


```bash
npm run compilar
node salida/01-02/solucion.js
```

**Resultado:**


```text
Rally 9.99
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="01-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="01-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion01/01-primer-programa-y-comentarios/' | relative_url }}">← 01.1 Primer programa y comentarios</a><a href="{{ '/typescript/leccion01/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion01/03-configuracion-y-depuracion-inicial/' | relative_url }}">01.3 Configuración y depuración inicial →</a></div>
