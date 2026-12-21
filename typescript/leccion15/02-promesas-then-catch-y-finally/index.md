---
layout: lesson
route: typescript
title: 15.2 · Promesas, then, catch y finally
search_title: TypeScript · 15.2 · Promesas, then, catch y finally
search_description: Una promesa representa una operación pendiente que se cumple con
  un valor o se rechaza con un motivo. then registra una continuación que produce
  otra promesa; catch maneja rechazo; finally ejecuta limpieza. Las continuaciones
  de promesas son microtareas.
permalink: /typescript/leccion15/02-promesas-then-catch-y-finally/
lesson_id: leccion15
lesson_number: '15'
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

<h1>15.2 · Promesas, then, catch y finally</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/01-sincrono-temporizadores-y-event-loop/' | relative_url }}">← 15.1 Síncrono, temporizadores y Event Loop</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/03-async-await-y-excepciones/' | relative_url }}">15.3 async, await y excepciones →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una promesa representa una operación pendiente que se cumple con un valor o se rechaza con un motivo. then registra una continuación que produce otra promesa; catch maneja rechazo; finally ejecuta limpieza. Las continuaciones de promesas son microtareas.

**Sintaxis y herramientas:** new Promise&lt;number&gt;((resolve,reject) =&gt; {...}); Promise.resolve(valor); .then(callback).catch(callback).finally(callback).

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion15/15-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion15/15-02.svg' | relative_url }}" alt="Ejemplo visual: Promesas, then, catch y finally" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Promesas, then, catch y finally</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
console.log("Inicio");
const promesa = Promise.resolve(7);
promesa.then((n) => console.log(n)).finally(() => console.log("Fin promesa"));
setTimeout(() => console.log("Temporizador"), 0);
console.log("Fin sincrono");
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/15-02/ejemplo.js
```

**Resultado esperado:**


```text
Inicio
Fin sincrono
7
Fin promesa
Temporizador
```

**Cómo interpretar el resultado:**

- Promesa: Promesa cumplida con 7.
- then y catch: 7 después del código síncrono.
- finally: Fin promesa
- Orden de ejecución: Después Fin promesa y Temporizador.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Promesa:** Representa un resultado pendiente, cumplido o rechazado. resolve crea una promesa cumplida, reject una rechazada.
- **then y catch:** then registra una continuación que produce otra promesa; catch maneja rechazos. La continuación se ejecuta como microtarea.
- **finally:** Registra limpieza tanto en éxito como en rechazo, sin recibir el valor resuelto.
- **Orden de ejecución:** Las microtareas de promesas se procesan antes de la siguiente tarea del temporizador en este ejemplo.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No uses una promesa sin atender su posible rechazo. Un temporizador no es una promesa por sí mismo.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una promesa rechazada y maneja el error; muestra Fin en finally.

**Resultado que debes alcanzar:**


```text
Fallo
Fin
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
Promise.reject(new Error("Fallo"))
  .catch((error: unknown) => console.log(error instanceof Error ? error.message : "Desconocido"))
  .finally(() => console.log("Fin"));
```


```bash
npm run compilar
node salida/15-02/solucion.js
```

**Resultado:**


```text
Fallo
Fin
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="15-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="15-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/01-sincrono-temporizadores-y-event-loop/' | relative_url }}">← 15.1 Síncrono, temporizadores y Event Loop</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/03-async-await-y-excepciones/' | relative_url }}">15.3 async, await y excepciones →</a></div>
