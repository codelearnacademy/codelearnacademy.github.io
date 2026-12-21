---
layout: lesson
route: typescript
title: 15.4 · Concurrencia y estado asíncrono
search_title: TypeScript · 15.4 · Concurrencia y estado asíncrono
search_description: Promise.all coordina varias promesas y rechaza si una falla; allSettled
  informa cada resultado. Promise.all no cancela operaciones restantes. Un estado
  de carga se representa antes de esperar; vacío, éxito y error se distinguen.
permalink: /typescript/leccion15/04-concurrencia-y-estado-asincrono/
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

<h1>15.4 · Concurrencia y estado asíncrono</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/03-async-await-y-excepciones/' | relative_url }}">← 15.3 async, await y excepciones</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/01-arquitectura-cliente-servidor-y-contrato/' | relative_url }}">16.1 Arquitectura cliente-servidor y contrato →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Promise.all coordina varias promesas y rechaza si una falla; allSettled informa cada resultado. Promise.all no cancela operaciones restantes. Un estado de carga se representa antes de esperar; vacío, éxito y error se distinguen.

**Sintaxis y herramientas:** Promise.all([p1,p2]); Promise.allSettled([...]); async/await con try/catch. Usa un discriminante para estados de vista.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion15/15-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion15/15-04.svg' | relative_url }}" alt="Ejemplo visual: Concurrencia y estado asíncrono" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Concurrencia y estado asíncrono</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
async function cargar(n: number): Promise<number> { return n; }
const [a, b] = await Promise.all([cargar(2), cargar(3)]);
console.log(a + b);
const estados = await Promise.allSettled([cargar(2), Promise.reject(new Error("Fallo"))]);
console.log(estados.map((x) => x.status).join(","));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/15-04/ejemplo.js
```

**Resultado esperado:**


```text
5
fulfilled,rejected
```

**Cómo interpretar el resultado:**

- Promise.all: [2,3]
- Promise.allSettled: fulfilled,rejected
- Estado de vista: Estado vacío.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Promise.all:** Espera todos los cumplimientos y devuelve resultados en el orden de entrada; rechaza si alguno falla, sin cancelar los demás.
- **Promise.allSettled:** Espera todos los resultados y devuelve estados fulfilled o rejected de cada operación.
- **Estado de vista:** Carga, éxito, vacío y error son estados distintos; una colección vacía no implica error.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Una lista vacía no es una excepción. No uses un único mensaje para estados distintos.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Simula proveedor vacío, exitoso y fallido; muestra Carga y el estado después de esperar.

**Resultado que debes alcanzar:**


```text
Carga
Exito
Carga
Vacio
Carga
Error
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/15-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
async function consultar(pedir: () => Promise<string[]>): Promise<void> {
  console.log("Carga");
  try { const lista = await pedir(); console.log(lista.length ? "Exito" : "Vacio"); }
  catch { console.log("Error"); }
}
await consultar(async () => ["Rally"]);
await consultar(async () => []);
await consultar(async () => { throw new Error("Fallo"); });
```


```bash
npm run compilar
node salida/15-04/solucion.js
```

**Resultado:**


```text
Carga
Exito
Carga
Vacio
Carga
Error
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="15-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="15-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion15/03-async-await-y-excepciones/' | relative_url }}">← 15.3 async, await y excepciones</a><a href="{{ '/typescript/leccion15/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/01-arquitectura-cliente-servidor-y-contrato/' | relative_url }}">16.1 Arquitectura cliente-servidor y contrato →</a></div>
