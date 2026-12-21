---
layout: lesson
route: typescript
title: 18.2 · Pruebas de transporte y regresión
search_title: TypeScript · 18.2 · Pruebas de transporte y regresión
search_description: Una prueba unitaria sustituye fetch por una función controlada,
  no llama a la API. Una integración atraviesa HTTP real; E2E usa navegador y flujo
  de usuario. Un mock comprueba que la lógica maneja estados, no que la red funcione.
permalink: /typescript/leccion18/02-pruebas-de-transporte-y-regresion/
lesson_id: leccion18
lesson_number: '18'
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

<h1>18.2 · Pruebas de transporte y regresión</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion18/01-gateway-y-separacion-de-responsabilidades/' | relative_url }}">← 18.1 Gateway y separación de responsabilidades</a><a href="{{ '/typescript/leccion18/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion18/03-construccion-variables-de-entorno-y-entrega/' | relative_url }}">18.3 Construcción, variables de entorno y entrega →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una prueba unitaria sustituye fetch por una función controlada, no llama a la API. Una integración atraviesa HTTP real; E2E usa navegador y flujo de usuario. Un mock comprueba que la lógica maneja estados, no que la red funcione.

**Sintaxis y herramientas:** vi.fn crea un doble y registra invocaciones; expect(...).rejects.toThrow; resolves.toEqual. Las pruebas asíncronas se esperan con await.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion18/18-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion18/18-02.svg' | relative_url }}" alt="Ejemplo visual: Pruebas de transporte y regresión" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Pruebas de transporte y regresión</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.test.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-02/ejemplo.test.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { it, expect, vi } from "vitest";
import { consultar } from "./http.js";
it("404", async () => {
  const doble = vi.fn(async () => new Response(null, {status:404}));
  await expect(consultar(doble,"https://ejemplo.test")).rejects.toThrow("HTTP 404");
  expect(doble).toHaveBeenCalledOnce();
});
```

**Archivo `http.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-02/http.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export async function consultar(pedir:(url:string)=>Promise<Response>,url:string):Promise<unknown>{ const r=await pedir(url); if(!r.ok) throw new Error("HTTP "+r.status); return r.json(); }
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm test -- niveles/18-02/ejemplo.test.ts
```

**Resultado esperado:**

1 prueba superada.

**Cómo interpretar el resultado:**

- Doble de prueba: Respuesta de error simulada.
- Prueba de rechazo: Comportamiento comprobado.
- Regresión: 1 prueba superada.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Doble de prueba:** vi.fn registra invocaciones y permite simular una respuesta sin usar la red real.
- **Prueba de rechazo:** await expect(...).rejects.toThrow verifica que la promesa rechaza con el mensaje esperado.
- **Regresión:** Verifica nuevamente el contrato tras modificaciones; toHaveBeenCalledOnce exige una llamada exacta al transporte.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>El doble no valida CORS ni persistencia real.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Añade un caso 200 con JSON y un rechazo de red.

**Resultado que debes alcanzar:**

2 pruebas superadas.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.test.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-02/solucion.test.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { it, expect, vi } from "vitest";
import { consultar } from "./http.js";
it("200", async () => {
  const doble = vi.fn(async () => new Response(JSON.stringify(["Rally"]),{status:200}));
  await expect(consultar(doble,"https://ejemplo.test")).resolves.toEqual(["Rally"]);
});
it("red",async()=>{
  const doble = vi.fn(async()=>{throw new Error("Red");});
  await expect(consultar(doble,"https://ejemplo.test")).rejects.toThrow("Red");
});
```

**Archivo `http.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-02/http.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export async function consultar(pedir:(url:string)=>Promise<Response>,url:string):Promise<unknown>{ const r=await pedir(url); if(!r.ok) throw new Error("HTTP "+r.status); return r.json(); }
```


```bash
npm test -- niveles/18-02/solucion.test.ts
```

**Resultado:**

2 pruebas superadas.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="18-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="18-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion18/01-gateway-y-separacion-de-responsabilidades/' | relative_url }}">← 18.1 Gateway y separación de responsabilidades</a><a href="{{ '/typescript/leccion18/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion18/03-construccion-variables-de-entorno-y-entrega/' | relative_url }}">18.3 Construcción, variables de entorno y entrega →</a></div>
