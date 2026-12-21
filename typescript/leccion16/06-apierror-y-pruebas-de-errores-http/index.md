---
layout: lesson
route: typescript
title: 16.6 · ApiError y pruebas de errores HTTP
search_title: TypeScript · 16.6 · ApiError y pruebas de errores HTTP
search_description: fetch no rechaza automáticamente por 400, 401, 404 o 500. ApiError
  conserva el estado HTTP; catch recibe unknown y permite distinguir errores de HTTP,
  red o validación. Un 204 sin cuerpo no se analiza como JSON.
permalink: /typescript/leccion16/06-apierror-y-pruebas-de-errores-http/
lesson_id: leccion16
lesson_number: '16'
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

<h1>16.6 · ApiError y pruebas de errores HTTP</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/05-cliente-http-generico-con-validacion/' | relative_url }}">← 16.5 Cliente HTTP genérico con validación</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/01-get-parametros-y-busquedas/' | relative_url }}">17.1 GET, parámetros y búsquedas →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

fetch no rechaza automáticamente por 400, 401, 404 o 500. ApiError conserva el estado HTTP; catch recibe unknown y permite distinguir errores de HTTP, red o validación. Un 204 sin cuerpo no se analiza como JSON.

**Sintaxis y herramientas:** error instanceof ApiError; respuesta.ok; respuesta.status === 204; sinContenido; Vitest rejects.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion16/16-06.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion16/16-06.svg' | relative_url }}" alt="Ejemplo visual: ApiError y pruebas de errores HTTP" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: ApiError y pruebas de errores HTTP</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.test.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-06/ejemplo.test.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { it, expect } from "vitest";
import { crearCliente, ApiError, sinContenido } from "./cliente.js";
it("maneja cuatro estados de error simulados", async () => {
  for (const status of [400, 401, 404, 500]) {
    const http = crearCliente("https://ejemplo.test", async () => new Response(null, { status }));
    try {
      await http("/juegos", dato => dato);
      throw new Error("No hubo error HTTP");
    } catch (error: unknown) {
      expect(error).toBeInstanceOf(ApiError);
      if (error instanceof ApiError) expect(error.status).toBe(status);
    }
  }
});
it("acepta 204 sin intentar leer JSON", async () => {
  const http = crearCliente("https://ejemplo.test", async () => new Response(null, { status: 204 }));
  await expect(http("/juegos/1", sinContenido, { method: "DELETE" })).resolves.toBeUndefined();
});
```

**Archivo `cliente.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-06/cliente.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export class ApiError extends Error {
  constructor(public readonly status: number) {
    super("HTTP " + status);
    this.name = "ApiError";
  }
}
type Transporte = (input: string, init?: RequestInit) => Promise<Response>;
type Decodificar<T> = (dato: unknown) => T;
export function crearCliente(base: string, transporte: Transporte = fetch) {
  const origen = new URL(base).origin;
  return async function httpClient<T>(
    endpoint: string,
    decodificar: Decodificar<T>,
    opciones: RequestInit = {},
    token?: string
  ): Promise<T> {
    const url = new URL(endpoint, base);
    if (url.origin !== origen) throw new Error("Origen no permitido");
    const headers = new Headers(opciones.headers);
    headers.set("Accept", "application/json");
    if (token) headers.set("Authorization", "Bearer " + token);
    const respuesta = await transporte(url.toString(), { ...opciones, headers });
    if (!respuesta.ok) throw new ApiError(respuesta.status);
    const dato: unknown = respuesta.status === 204 ? undefined : await respuesta.json();
    return decodificar(dato);
  };
}
export function sinContenido(dato: unknown): void {
  if (dato !== undefined) throw new Error("Se esperaba 204");
}
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm test -- niveles/16-06/ejemplo.test.ts
```

**Resultado esperado:**

2 pruebas superadas.

**Cómo interpretar el resultado:**

- Las cuatro respuestas HTTP de error provocan ApiError y la prueba comprueba su código.
- La respuesta 204 no contiene cuerpo. sinContenido recibe undefined y la promesa se resuelve.
- Los fallos de red no se confunden con códigos HTTP; aquí los errores son simulados.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>401/500 son simulados. Un 400 indica petición incorrecta, 401 falta de autenticación válida, 404 recurso ausente y 500 fallo interno. Nunca provoques errores de producción para probar.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Escribe una prueba que simule 404 y otra que compruebe el fallo de transporte. No uses la API real para provocar errores.

**Resultado que debes alcanzar:**

2 pruebas superadas.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.test.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-06/solucion.test.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { it, expect } from "vitest";
import { crearCliente, ApiError } from "./cliente.js";
it("404", async () => {
  const http = crearCliente("https://ejemplo.test", async () => new Response(null, { status: 404 }));
  await expect(http("/juegos/1", dato => dato)).rejects.toBeInstanceOf(ApiError);
});
it("error de red", async () => {
  const http = crearCliente("https://ejemplo.test", async () => { throw new TypeError("Red"); });
  await expect(http("/juegos", dato => dato)).rejects.toThrow("Red");
});
```

**Archivo `cliente.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-06/cliente.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
export class ApiError extends Error {
  constructor(public readonly status: number) {
    super("HTTP " + status);
    this.name = "ApiError";
  }
}
type Transporte = (input: string, init?: RequestInit) => Promise<Response>;
type Decodificar<T> = (dato: unknown) => T;
export function crearCliente(base: string, transporte: Transporte = fetch) {
  const origen = new URL(base).origin;
  return async function httpClient<T>(
    endpoint: string,
    decodificar: Decodificar<T>,
    opciones: RequestInit = {},
    token?: string
  ): Promise<T> {
    const url = new URL(endpoint, base);
    if (url.origin !== origen) throw new Error("Origen no permitido");
    const headers = new Headers(opciones.headers);
    headers.set("Accept", "application/json");
    if (token) headers.set("Authorization", "Bearer " + token);
    const respuesta = await transporte(url.toString(), { ...opciones, headers });
    if (!respuesta.ok) throw new ApiError(respuesta.status);
    const dato: unknown = respuesta.status === 204 ? undefined : await respuesta.json();
    return decodificar(dato);
  };
}
export function sinContenido(dato: unknown): void {
  if (dato !== undefined) throw new Error("Se esperaba 204");
}
```


```bash
npm test -- niveles/16-06/solucion.test.ts
```

**Resultado:**

2 pruebas superadas.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="16-06-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="16-06-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/05-cliente-http-generico-con-validacion/' | relative_url }}">← 16.5 Cliente HTTP genérico con validación</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion17/01-get-parametros-y-busquedas/' | relative_url }}">17.1 GET, parámetros y búsquedas →</a></div>
