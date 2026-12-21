---
layout: lesson
route: typescript
title: 16.5 · Cliente HTTP genérico con validación
search_title: TypeScript · 16.5 · Cliente HTTP genérico con validación
search_description: Centraliza URL base, cabeceras, transporte, errores HTTP y lectura
  de JSON. El genérico T expresa el retorno; un decodificador convierte unknown en
  un valor validado. La inyección de transporte facilita probar sin servidor.
permalink: /typescript/leccion16/05-cliente-http-generico-con-validacion/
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

<h1>16.5 · Cliente HTTP genérico con validación</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/04-validar-contratos-json-con-zod/' | relative_url }}">← 16.4 Validar contratos JSON con Zod</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/06-apierror-y-pruebas-de-errores-http/' | relative_url }}">16.6 ApiError y pruebas de errores HTTP →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Centraliza URL base, cabeceras, transporte, errores HTTP y lectura de JSON. El genérico T expresa el retorno; un decodificador convierte unknown en un valor validado. La inyección de transporte facilita probar sin servidor.

**Sintaxis y herramientas:** crearCliente(base, transporte); httpClient&lt;T&gt;(endpoint, decodificar, opciones); Headers; Response.ok.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion16/16-05.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion16/16-05.svg' | relative_url }}" alt="Ejemplo visual: Cliente HTTP genérico con validación" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Cliente HTTP genérico con validación</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-05/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { crearCliente } from "./cliente.js";
import { z } from "zod";
const esquema = z.object({ id: z.number(), titulo: z.string() });
const http = crearCliente("https://ejemplo.test", async () =>
  Response.json({ id: 1, titulo: "Rally" }));
const juego = await http("/juegos/1", dato => esquema.parse(dato));
console.log(juego.id, juego.titulo);
```

**Archivo `cliente.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-05/cliente.ts' | relative_url }}" download>Descargar archivo</a>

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
npm run compilar
node salida/16-05/ejemplo.js
```

**Resultado esperado:**


```text
1 Rally
```

**Cómo interpretar el resultado:**

- crearCliente recibe un transporte simulado para no depender de una red real.
- El cliente comprueba Response.ok, lee JSON como unknown y lo entrega al decodificador.
- Zod devuelve un objeto con id y titulo válidos: se imprime 1 Rally.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>El transporte simulado no conecta a una web real. Una API autenticada puede requerir Authorization: Bearer, pero no se incorporan tokens reales ni autenticación a la API de aula.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Simula una colección de dos juegos y valida el array antes de mostrar su longitud.

**Resultado que debes alcanzar:**


```text
2
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-05/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { crearCliente } from "./cliente.js";
import { z } from "zod";
const esquema = z.array(z.object({ id: z.number(), titulo: z.string() }));
const http = crearCliente("https://ejemplo.test", async () =>
  Response.json([{ id: 1, titulo: "Rally" }, { id: 2, titulo: "Prisma" }]));
const juegos = await http("/juegos", dato => esquema.parse(dato));
console.log(juegos.length);
```

**Archivo `cliente.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-05/cliente.ts' | relative_url }}" download>Descargar archivo</a>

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
npm run compilar
node salida/16-05/solucion.js
```

**Resultado:**


```text
2
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="16-05-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="16-05-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/04-validar-contratos-json-con-zod/' | relative_url }}">← 16.4 Validar contratos JSON con Zod</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/06-apierror-y-pruebas-de-errores-http/' | relative_url }}">16.6 ApiError y pruebas de errores HTTP →</a></div>
