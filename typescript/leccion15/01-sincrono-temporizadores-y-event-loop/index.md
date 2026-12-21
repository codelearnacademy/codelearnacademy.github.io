---
layout: lesson
route: typescript
title: 15.1 · Síncrono, temporizadores y Event Loop
search_title: TypeScript · 15.1 · Síncrono, temporizadores y Event Loop
search_description: El código síncrono se ejecuta hasta devolver el control; los temporizadores
  programan tareas. Un callback es una función entregada a una API, no implica simultaneidad.
  El Event Loop permite ejecutar callbacks cuando corresponde; un temporizador no
  garantiza tiempo exacto.
permalink: /typescript/leccion15/01-sincrono-temporizadores-y-event-loop/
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

<h1>15.1 · Síncrono, temporizadores y Event Loop</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion14/03-localstorage-y-crud-local/' | relative_url }}">← 14.3 localStorage y CRUD local</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/02-promesas-then-catch-y-finally/' | relative_url }}">15.2 Promesas, then, catch y finally →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El código síncrono se ejecuta hasta devolver el control; los temporizadores programan tareas. Un callback es una función entregada a una API, no implica simultaneidad. El Event Loop permite ejecutar callbacks cuando corresponde; un temporizador no garantiza tiempo exacto.

**Sintaxis y herramientas:** setTimeout(callback, milisegundos): programa una tarea. clearTimeout cancela un temporizador pendiente. console.log permite observar el orden.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion15/15-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion15/15-01.svg' | relative_url }}" alt="Ejemplo visual: Síncrono, temporizadores y Event Loop" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Síncrono, temporizadores y Event Loop</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
console.log("1. Inicio");
setTimeout(() => console.log("3. Temporizador"), 0);
console.log("2. Fin sincrono");
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/15-01/ejemplo.js
```

**Resultado esperado:**


```text
1. Inicio
2. Fin sincrono
3. Temporizador
```

**Cómo interpretar el resultado:**

- Código síncrono: 1. Inicio
- setTimeout y cola: Callback queda pendiente.
- Event Loop: 2. Fin sincrono → 3. Temporizador

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Código síncrono:** Las instrucciones normales ocupan la pila y se ejecutan inmediatamente en orden.
- **setTimeout y cola:** Solicita ejecutar un callback después de un retraso mínimo; 0 no implica ejecución inmediata.
- **Event Loop:** Cuando termina la tarea actual, el motor puede atender otras tareas; por eso la última instrucción síncrona sale antes del temporizador.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>0 ms no significa ejecutar inmediatamente; la pila debe quedar libre.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Programa dos temporizadores y cancela el primero. Muestra solo el segundo después del mensaje síncrono.

**Resultado que debes alcanzar:**


```text
Inicio
Segundo
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const primero = setTimeout(() => console.log("Primero"), 0);
clearTimeout(primero);
setTimeout(() => console.log("Segundo"), 0);
console.log("Inicio");
```


```bash
npm run compilar
node salida/15-01/solucion.js
```

**Resultado:**


```text
Inicio
Segundo
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="15-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="15-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion14/03-localstorage-y-crud-local/' | relative_url }}">← 14.3 localStorage y CRUD local</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion15/02-promesas-then-catch-y-finally/' | relative_url }}">15.2 Promesas, then, catch y finally →</a></div>
