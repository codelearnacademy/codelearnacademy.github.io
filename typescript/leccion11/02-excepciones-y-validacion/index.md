---
layout: lesson
route: typescript
title: 11.2 · Excepciones y validación
search_title: TypeScript · 11.2 · Excepciones y validación
search_description: throw interrumpe el flujo normal; catch permite tratar un fallo
  y finally se ejecuta tanto en éxito como en error. En modo estricto catch recibe
  unknown. instanceof Error permite acceder al mensaje. Valida en los límites del
  programa.
permalink: /typescript/leccion11/02-excepciones-y-validacion/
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

<h1>11.2 · Excepciones y validación</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/01-modulos-es-import-y-export/' | relative_url }}">← 11.1 Módulos ES: import y export</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/03-codigo-limpio-jsdoc-y-responsabilidades/' | relative_url }}">11.3 Código limpio, JSDoc y responsabilidades →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

throw interrumpe el flujo normal; catch permite tratar un fallo y finally se ejecuta tanto en éxito como en error. En modo estricto catch recibe unknown. instanceof Error permite acceder al mensaje. Valida en los límites del programa.

**Sintaxis y herramientas:** try { ... } catch (error) { ... } finally { ... }; throw new Error(&quot;mensaje&quot;).

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion11/11-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion11/11-02.svg' | relative_url }}" alt="Ejemplo visual: Excepciones y validación" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Excepciones y validación</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function validarPrecio(precio: number): number {
  if (!Number.isFinite(precio) || precio < 0) throw new Error("Precio invalido");
  return precio;
}
try {
  console.log(validarPrecio(-1));
} catch (error) {
  console.log(error instanceof Error ? error.message : "Desconocido");
} finally { console.log("Fin"); }
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/11-02/ejemplo.js
```

**Resultado esperado:**


```text
Precio invalido
Fin
```

**Cómo interpretar el resultado:**

- throw y Error: Salta al catch.
- try y catch: Precio invalido
- finally: Fin

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **throw y Error:** Lanzar una excepción interrumpe el flujo normal cuando no se puede completar la operación.
- **try y catch:** try delimita instrucciones que pueden fallar; catch recibe el error; instanceof permite comprobar su forma antes de leer message.
- **finally:** Ejecuta el bloque después del try/catch, tanto si hubo error como si no; evita olvidar la limpieza.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No silencies el error ni asumas error.message sin comprobar su tipo.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Prueba un precio válido y después NaN; cada llamada debe manejar su propio error.

**Resultado que debes alcanzar:**


```text
0
Precio invalido
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/11-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function validarPrecio(precio: number): number {
  if (!Number.isFinite(precio) || precio < 0) throw new Error("Precio invalido");
  return precio;
}
for (const precio of [0, NaN]) {
  try { console.log(validarPrecio(precio)); }
  catch (error) { console.log(error instanceof Error ? error.message : "Desconocido"); }
}
```


```bash
npm run compilar
node salida/11-02/solucion.js
```

**Resultado:**


```text
0
Precio invalido
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="11-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="11-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion11/01-modulos-es-import-y-export/' | relative_url }}">← 11.1 Módulos ES: import y export</a><a href="{{ '/typescript/leccion11/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion11/03-codigo-limpio-jsdoc-y-responsabilidades/' | relative_url }}">11.3 Código limpio, JSDoc y responsabilidades →</a></div>
