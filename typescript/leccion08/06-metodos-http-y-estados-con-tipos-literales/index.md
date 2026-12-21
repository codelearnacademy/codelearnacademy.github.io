---
layout: lesson
route: typescript
title: 08.6 · Métodos HTTP y estados con tipos literales
search_title: TypeScript · 08.6 · Métodos HTTP y estados con tipos literales
search_description: Los tipos literales restringen cadenas a valores conocidos. Una
  unión discriminada distingue estados de una vista y permite comprobar qué datos
  están disponibles en cada uno. Aún no hacemos peticiones.
permalink: /typescript/leccion08/06-metodos-http-y-estados-con-tipos-literales/
lesson_id: leccion08
lesson_number: 08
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

<h1>08.6 · Métodos HTTP y estados con tipos literales</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/05-afirmaciones-de-tipo-y-datos-sin-validar/' | relative_url }}">← 08.5 Afirmaciones de tipo y datos sin validar</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion09/01-clases-constructores-e-instancias/' | relative_url }}">09.1 Clases, constructores e instancias →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Los tipos literales restringen cadenas a valores conocidos. Una unión discriminada distingue estados de una vista y permite comprobar qué datos están disponibles en cada uno. Aún no hacemos peticiones.

**Sintaxis y herramientas:** type Metodo = &quot;GET&quot; | &quot;POST&quot; | &quot;PUT&quot; | &quot;PATCH&quot; | &quot;DELETE&quot;; estado.tipo discrimina la unión.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion08/08-06.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion08/08-06.svg' | relative_url }}" alt="Ejemplo visual: Métodos HTTP y estados con tipos literales" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Métodos HTTP y estados con tipos literales</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-06/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
type Metodo = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Estado = { tipo: "idle" | "loading" }
  | { tipo: "success"; cantidad: number }
  | { tipo: "error"; mensaje: string };
function mensaje(estado: Estado): string {
  switch (estado.tipo) {
    case "idle": return "Listo";
    case "loading": return "Cargando";
    case "success": return "Juegos: " + estado.cantidad;
    case "error": return estado.mensaje;
  }
}
const metodo: Metodo = "GET";
console.log(metodo, mensaje({ tipo: "success", cantidad: 2 }));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/08-06/ejemplo.js
```

**Resultado esperado:**


```text
GET Juegos: 2
```

**Cómo interpretar el resultado:**

- Metodo restringe el valor a uno de cinco literales; GET es válido.
- El discriminante tipo selecciona la rama success, que dispone de cantidad = 2.
- El texto resultante es Juegos: 2; no se ha enviado ninguna petición.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Un estado success con cantidad ausente no cumple el tipo. Los literales no verifican por sí solos valores externos.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Representa un POST y un estado error con mensaje Fallo HTTP. Muestra ambos sin usar any.

**Resultado que debes alcanzar:**


```text
POST Fallo HTTP
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-06/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
type Metodo = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Estado = { tipo: "idle" | "loading" }
  | { tipo: "success"; cantidad: number }
  | { tipo: "error"; mensaje: string };
function mensaje(estado: Estado): string {
  switch (estado.tipo) {
    case "idle": return "Listo";
    case "loading": return "Cargando";
    case "success": return "Juegos: " + estado.cantidad;
    case "error": return estado.mensaje;
  }
}
const metodo: Metodo = "POST";
console.log(metodo, mensaje({ tipo: "error", mensaje: "Fallo HTTP" }));
```


```bash
npm run compilar
node salida/08-06/solucion.js
```

**Resultado:**


```text
POST Fallo HTTP
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="08-06-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="08-06-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/05-afirmaciones-de-tipo-y-datos-sin-validar/' | relative_url }}">← 08.5 Afirmaciones de tipo y datos sin validar</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion09/01-clases-constructores-e-instancias/' | relative_url }}">09.1 Clases, constructores e instancias →</a></div>
