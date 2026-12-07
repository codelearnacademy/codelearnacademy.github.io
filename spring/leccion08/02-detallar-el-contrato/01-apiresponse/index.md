---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "`@ApiResponse` para cada código"
search_title: "Spring · Nivel 08.2.1 · `@ApiResponse` para cada código"
search_description: "Cada @ApiResponse documenta un código que la operación puede devolver; en los errores, el cuerpo es un ProblemDetail."
permalink: /spring/leccion08/02-detallar-el-contrato/01-apiresponse/
lessons:
  - id: que-vas-a-conseguir
    title: "Qué vas a conseguir"
  - id: punto-de-partida
    title: "Punto de partida"
  - id: mapa-visual
    title: "Mapa visual"
  - id: ejemplo-guiado
    title: "Ejemplo guiado"
  - id: comprobacion-y-errores-habituales
    title: "Comprobación y errores habituales"
  - id: ejercicios-propuestos
    title: "Ejercicios propuestos"
  - id: que-debes-recordar
    title: "Qué debes recordar"
---

# `@ApiResponse` para cada código

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.2 · Detallar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Documentar los códigos de una operación.
- Indicar que el error es un ProblemDetail.
- Completar los TODO 2 y 3.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 08.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Cada <strong><code>@ApiResponse</code></strong> documenta un código que la operación puede devolver; en los errores, el cuerpo es un <code>ProblemDetail</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Éxito: El código que responde si va bien; 2, Errores: Cada código de error que puede salir; 3, Forma: ProblemDetail en los errores. A la derecha, qué comprobar: Respuestas del POST en Swagger UI → 201, 400; Respuestas de GET /{id} → 200 y 404. Debajo: cada código posible, documentado." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Éxito: El código que responde si va bien; 2, Errores: Cada código de error que puede salir; 3, Forma: ProblemDetail en los errores. A la derecha, qué comprobar: Respuestas del POST en Swagger UI → 201, 400; Respuestas de GET /{id} → 200 y 404. Debajo: cada código posible, documentado.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>responseCode = "201"</code>: el código, como texto.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El código que responde si va bien. Cada código de error que puede salir. ProblemDetail en los errores.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Respuestas del POST en Swagger UI: 201, 400 y 409 con sus descripciones.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> cada código posible, documentado.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** POST /api/juegos con un JuegoRequest en el cuerpo */
@PostMapping
@Operation(summary = "Crea un juego")
@ApiResponse(responseCode = "201", description = "Juego creado; la cabecera Location indica su URL")
@ApiResponse(responseCode = "400", description = "Algún campo no es válido",
        content = @Content(schema = @Schema(implementation = ProblemDetail.class)))
@ApiResponse(responseCode = "409", description = "Ya existe un juego con ese título",
        content = @Content(schema = @Schema(implementation = ProblemDetail.class)))
```

Completa los TODO 2 y 3 y despliega el POST en Swagger UI.

### Línea a línea

1. `responseCode = "201"`: el código, como texto.
2. `content = @Content(schema = @Schema(implementation = ProblemDetail.class))`: el cuerpo del error tiene la forma de ProblemDetail.
3. Varias `@ApiResponse`: se pueden repetir: una por código.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Documentar códigos que la API no devuelve</strong><p>El contrato miente al cliente.</p><p><strong>Solución:</strong> Documenta solo lo que pasa de verdad.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar el 400 en el POST</strong><p>El cliente no sabe que puede fallar la validación.</p><p><strong>Solución:</strong> Documenta los errores además del éxito.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Respuestas del POST en Swagger UI

<details markdown="1">
<summary>Ver respuesta</summary>

201, 400 y 409 con sus descripciones

</details>

**2.** Respuestas de `GET /{id}`

<details markdown="1">
<summary>Ver respuesta</summary>

200 y 404

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la `@ApiResponse` del 409.

<details markdown="1">
<summary>Ver solución</summary>

```java
@ApiResponse(responseCode = "409", description = "Ya existe un juego con ese título",
        content = @Content(schema = @Schema(implementation = ProblemDetail.class)))
```

</details>

**B2.** ¿Cuántas `@ApiResponse` lleva el POST?

<details markdown="1">
<summary>Ver solución</summary>

Tres.

</details>

### Estándar

**E1.** ¿Qué códigos debería documentar DELETE?

<details markdown="1">
<summary>Ver solución</summary>

204 y 404 (y 400 por un id no positivo).

</details>

### Reto (opcional)

Documenta el 404 y el 409 del PUT y comprueba los dos con Swagger UI.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-2-1-1" data-grupo="spring-08-2-1"><span>Sé documentar un código.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-1-2" data-grupo="spring-08-2-1"><span>Sé indicar el cuerpo de un error.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-1-3" data-grupo="spring-08-2-1"><span>He completado los TODO 2 y 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-1-4" data-grupo="spring-08-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-1-5" data-grupo="spring-08-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/02-schema-y-ejemplos/' | relative_url }}">08.2.2 · <code>@Schema</code> y ejemplos →</a>
</div>
