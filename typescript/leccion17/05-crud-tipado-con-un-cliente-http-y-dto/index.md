---
layout: lesson
route: typescript
title: 17.5 · CRUD tipado con un cliente HTTP y DTO
search_title: TypeScript · 17.5 · CRUD tipado con un cliente HTTP y DTO
search_description: El cliente genérico y el esquema centralizan el contrato. GET
  de colección valida Juego[]; GET por id y escrituras validan Juego. POST y PUT envían
  DTO con campos editables, PATCH un DTO parcial. DELETE acepta 204. Se crea y limpia
  un juego de laboratorio.
permalink: /typescript/leccion17/05-crud-tipado-con-un-cliente-http-y-dto/
lesson_id: leccion17
lesson_number: '17'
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

<h1>17.5 · CRUD tipado con un cliente HTTP y DTO</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/04-delete-204-y-resenas-relacionadas/' | relative_url }}">← 17.4 DELETE, 204 y reseñas relacionadas</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion18/01-gateway-y-separacion-de-responsabilidades/' | relative_url }}">18.1 Gateway y separación de responsabilidades →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El cliente genérico y el esquema centralizan el contrato. GET de colección valida Juego[]; GET por id y escrituras validan Juego. POST y PUT envían DTO con campos editables, PATCH un DTO parcial. DELETE acepta 204. Se crea y limpia un juego de laboratorio.

**Sintaxis y herramientas:** http(consulta(filtros), esquemaJuego.array().parse); JSON.stringify; Omit; Partial; ApiError.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion17/17-05.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion17/17-05.svg' | relative_url }}" alt="Ejemplo visual: CRUD tipado con un cliente HTTP y DTO" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: CRUD tipado con un cliente HTTP y DTO</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-05/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { crearCliente, sinContenido, ApiError } from "./cliente.js";
import { esquemaJuego, consulta, type CrearJuegoDto, type CambiarJuegoDto } from "./modelo.js";
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio y --escritura");
const http = crearCliente("http://127.0.0.1:8000");
const leer = (dato: unknown) => esquemaJuego.parse(dato);
const lista = await http(consulta({ limite: 2 }), dato => esquemaJuego.array().parse(dato));
console.log("GET", lista.length <= 2);
const alta: CrearJuegoDto = { titulo: "Lab " + crypto.randomUUID(), precio: 5, genero: "Aventura", desarrolladora: "Aula" };
const json = (method: string, body: unknown): RequestInit => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const creado = await http("/api/juegos", leer, json("POST", alta));
const ruta = "/api/juegos/" + creado.id;
try {
  console.log("POST", creado.id > 0);
  const individual = await http(ruta, leer);
  console.log("READ", individual.titulo === alta.titulo);
  const completo: CrearJuegoDto = { ...alta, precio: 10 };
  const sustituido = await http(ruta, leer, json("PUT", completo));
  console.log("PUT", sustituido.precio);
  const cambio: CambiarJuegoDto = { precio: 0 };
  const actualizado = await http(ruta, leer, json("PATCH", cambio));
  console.log("PATCH", actualizado.precio);
} finally {
  await http(ruta, sinContenido, { method: "DELETE" });
  console.log("DELETE 204");
}
try { await http(ruta, leer); }
catch (error: unknown) {
  if (!(error instanceof ApiError)) throw error;
  console.log("HTTP", error.status);
}
```

**Archivo `cliente.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-05/cliente.ts' | relative_url }}" download>Descargar archivo</a>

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

**Archivo `modelo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-05/modelo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { z } from "zod";
export const esquemaJuego = z.object({
  id: z.number().int().positive(),
  titulo: z.string(), precio: z.number().nonnegative(),
  genero: z.string(), desarrolladora: z.string()
});
export type Juego = z.infer<typeof esquemaJuego>;
export type CrearJuegoDto = Omit<Juego, "id">;
export type CambiarJuegoDto = Partial<CrearJuegoDto>;
export type Filtros = { genero?: string; desarrolladora?: string; limite?: number };
export function consulta(filtros: Filtros): string {
  const params = new URLSearchParams();
  if (filtros.genero !== undefined) params.set("genero", filtros.genero);
  if (filtros.desarrolladora !== undefined) params.set("desarrolladora", filtros.desarrolladora);
  if (filtros.limite !== undefined) params.set("limite", String(filtros.limite));
  return "/api/juegos?" + params.toString();
}
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-05/ejemplo.js --escritura
```

**Resultado esperado:**


```text
GET true
POST true
READ true
PUT 10
PATCH 0
DELETE 204
HTTP 404
```

**Cómo interpretar el resultado:**

- GET comprueba la colección (máximo dos); POST crea un registro nuevo y READ comprueba el título.
- PUT envía el DTO completo y modifica precio a 10; PATCH cambia solo precio a 0.
- finally ejecuta DELETE, no intenta analizar JSON en 204, y la consulta posterior comprueba HTTP 404.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>La API local admite genero, desarrolladora y limite (1–50), no pagina ni orden. Usa una base desechable; finally limpia el recurso creado. No se envían tokens a un servidor real.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Modifica el precio del PUT a 12 y el PATCH a 3. Comprueba los resultados, siempre con una base desechable y el argumento --escritura.

**Resultado que debes alcanzar:**


```text
GET true
POST true
READ true
PUT 12
PATCH 3
DELETE 204
HTTP 404
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-05/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { crearCliente, sinContenido, ApiError } from "./cliente.js";
import { esquemaJuego, consulta, type CrearJuegoDto, type CambiarJuegoDto } from "./modelo.js";
if (!process.argv.includes("--escritura")) throw new Error("Usa BD de laboratorio y --escritura");
const http = crearCliente("http://127.0.0.1:8000");
const leer = (dato: unknown) => esquemaJuego.parse(dato);
const lista = await http(consulta({ limite: 2 }), dato => esquemaJuego.array().parse(dato));
console.log("GET", lista.length <= 2);
const alta: CrearJuegoDto = { titulo: "Lab " + crypto.randomUUID(), precio: 5, genero: "Aventura", desarrolladora: "Aula" };
const json = (method: string, body: unknown): RequestInit => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const creado = await http("/api/juegos", leer, json("POST", alta));
const ruta = "/api/juegos/" + creado.id;
try {
  console.log("POST", creado.id > 0);
  const individual = await http(ruta, leer);
  console.log("READ", individual.titulo === alta.titulo);
  const completo: CrearJuegoDto = { ...alta, precio: 12 };
  const sustituido = await http(ruta, leer, json("PUT", completo));
  console.log("PUT", sustituido.precio);
  const cambio: CambiarJuegoDto = { precio: 3 };
  const actualizado = await http(ruta, leer, json("PATCH", cambio));
  console.log("PATCH", actualizado.precio);
} finally {
  await http(ruta, sinContenido, { method: "DELETE" });
  console.log("DELETE 204");
}
try { await http(ruta, leer); }
catch (error: unknown) {
  if (!(error instanceof ApiError)) throw error;
  console.log("HTTP", error.status);
}
```

**Archivo `cliente.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-05/cliente.ts' | relative_url }}" download>Descargar archivo</a>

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

**Archivo `modelo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/17-05/modelo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { z } from "zod";
export const esquemaJuego = z.object({
  id: z.number().int().positive(),
  titulo: z.string(), precio: z.number().nonnegative(),
  genero: z.string(), desarrolladora: z.string()
});
export type Juego = z.infer<typeof esquemaJuego>;
export type CrearJuegoDto = Omit<Juego, "id">;
export type CambiarJuegoDto = Partial<CrearJuegoDto>;
export type Filtros = { genero?: string; desarrolladora?: string; limite?: number };
export function consulta(filtros: Filtros): string {
  const params = new URLSearchParams();
  if (filtros.genero !== undefined) params.set("genero", filtros.genero);
  if (filtros.desarrolladora !== undefined) params.set("desarrolladora", filtros.desarrolladora);
  if (filtros.limite !== undefined) params.set("limite", String(filtros.limite));
  return "/api/juegos?" + params.toString();
}
```

Descarga la <a href="{{ '/assets/proyectos/typescript/api-pixel-play.zip' | relative_url }}">API educativa</a> y, en otra terminal dentro de su carpeta api, ejecuta `python pixel_play.py --db laboratorio.db --port 8000`. Usa una base desechable.


```bash
npm run compilar
node salida/17-05/solucion.js --escritura
```

**Resultado:**


```text
GET true
POST true
READ true
PUT 12
PATCH 3
DELETE 204
HTTP 404
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="17-05-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="17-05-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/04-delete-204-y-resenas-relacionadas/' | relative_url }}">← 17.4 DELETE, 204 y reseñas relacionadas</a><a href="{{ '/typescript/leccion17/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion18/01-gateway-y-separacion-de-responsabilidades/' | relative_url }}">18.1 Gateway y separación de responsabilidades →</a></div>
