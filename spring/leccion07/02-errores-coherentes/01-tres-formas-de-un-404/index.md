---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "Tres formas de producir un 404"
search_title: "Spring · Nivel 07.2.1 · Tres formas de producir un 404"
search_description: "Un 404 se puede producir marcando la excepción, lanzando ResponseStatusException o con un @ExceptionHandler central; la API elige el último para que todos los errores salgan igual."
permalink: /spring/leccion07/02-errores-coherentes/01-tres-formas-de-un-404/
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

# Tres formas de producir un 404

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.2 · Errores coherentes</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Conocer `@ResponseStatus`, `ResponseStatusException` y `@ExceptionHandler`.
- Elegir la que usa la API.
- Explicar por qué se centralizan.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 07.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Un 404 se puede producir marcando la excepción, lanzando <strong><code>ResponseStatusException</code></strong> o con un <strong><code>@ExceptionHandler</code></strong> central; la API elige el último para que todos los errores salgan igual.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Tres formas. En el centro, qué pasa en tres pasos: 1, Marcar: @ResponseStatus en la excepción; 2, Lanzar: ResponseStatusException; 3, Centralizar: @ExceptionHandler en un advice. A la derecha, qué comprobar: GET /api/juegos/99 sin el TODO 4 → 500; ¿Quién decide ahora el 404? → ErroresRest. Debajo: el dominio lanza; la capa web traduce." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Tres formas. En el centro, qué pasa en tres pasos: 1, Marcar: @ResponseStatus en la excepción; 2, Lanzar: ResponseStatusException; 3, Centralizar: @ExceptionHandler en un advice. A la derecha, qué comprobar: GET /api/juegos/99 sin el TODO 4 → 500; ¿Quién decide ahora el 404? → ErroresRest. Debajo: el dominio lanza; la capa web traduce.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@ResponseStatus</code>: sencillo, pero solo pone el código.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@ResponseStatus</code> en la excepción. <code>ResponseStatusException</code>. <code>@ExceptionHandler</code> en un advice.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>GET /api/juegos/99</code> sin el TODO 4: <code>500</code>: el manejador lanza <code>TODO 4 sin hacer</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el dominio lanza; la capa web traduce.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Tres formas**

```text
1. @ResponseStatus(NOT_FOUND) en la excepción        (lección 05 y 06)
2. throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe…")
3. @ExceptionHandler en una clase @RestControllerAdvice  (desde ahora)

1 y 2: el código está repartido por el proyecto.
3: un único sitio decide el código y el formato de todos los errores.
```

Abre `RecursoNoEncontradoException`: ya no tiene `@ResponseStatus`. Arranca la API sin completar el TODO 4 y pide el juego 99.

### Línea a línea

1. `@ResponseStatus`: sencillo, pero solo pone el código.
2. `ResponseStatusException`: útil para un caso suelto; mezcla HTTP en el servicio.
3. `@ExceptionHandler` central: el servicio lanza excepciones del dominio; la capa web decide el HTTP.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Lanzar <code>ResponseStatusException</code> desde el servicio</strong><p>El servicio queda atado a HTTP.</p><p><strong>Solución:</strong> Lanza una excepción propia y tradúcela en el advice.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Dos manejadores para la misma excepción</strong><p>Spring no sabe cuál usar.</p><p><strong>Solución:</strong> Uno por excepción.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `GET /api/juegos/99` sin el TODO 4

<details markdown="1">
<summary>Ver respuesta</summary>

`500`: el manejador lanza `TODO 4 sin hacer`

</details>

**2.** ¿Quién decide ahora el 404?

<details markdown="1">
<summary>Ver respuesta</summary>

`ErroresRest`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Nombra las tres formas.

<details markdown="1">
<summary>Ver solución</summary>

`@ResponseStatus`, `ResponseStatusException` y `@ExceptionHandler`.

</details>

**B2.** ¿Cuál usa la API?

<details markdown="1">
<summary>Ver solución</summary>

`@ExceptionHandler` en `ErroresRest`.

</details>

### Estándar

**E1.** ¿Por qué el servicio no debería conocer `HttpStatus`?

<details markdown="1">
<summary>Ver solución</summary>

Porque es la capa de reglas: podría usarse sin HTTP (desde otra interfaz o una prueba).

</details>

### Reto (opcional)

Cambia un método del controlador para lanzar `ResponseStatusException(HttpStatus.NOT_FOUND)` y compara su respuesta con la del advice.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-2-1-1" data-grupo="spring-07-2-1"><span>Conozco las tres formas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-1-2" data-grupo="spring-07-2-1"><span>Sé cuál usa la API.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-1-3" data-grupo="spring-07-2-1"><span>Sé por qué se centraliza.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-1-4" data-grupo="spring-07-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-1-5" data-grupo="spring-07-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/02-errores-coherentes/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/02-errores-coherentes/02-restcontrolleradvice-y-problemdetail/' | relative_url }}">07.2.2 · <code>@RestControllerAdvice</code> y ProblemDetail →</a>
</div>
