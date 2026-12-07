---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "`@RestControllerAdvice` y ProblemDetail"
search_title: "Spring · Nivel 07.2.2 · `@RestControllerAdvice` y ProblemDetail"
search_description: "@RestControllerAdvice reúne los manejadores de toda la API y cada @ExceptionHandler devuelve un ProblemDetail."
permalink: /spring/leccion07/02-errores-coherentes/02-restcontrolleradvice-y-problemdetail/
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

# `@RestControllerAdvice` y ProblemDetail

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.2 · Errores coherentes</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer `ErroresRest`.
- Escribir un `@ExceptionHandler` que devuelve ProblemDetail.
- Completar el TODO 4.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@RestControllerAdvice</code></strong> reúne los manejadores de toda la API y cada <strong><code>@ExceptionHandler</code></strong> devuelve un <strong>ProblemDetail</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Qué atiende ErroresRest. En el centro, qué pasa en tres pasos: 1, Lanzar: El servicio lanza la excepción; 2, Atender: El @ExceptionHandler la recibe; 3, Responder: ProblemDetail con código y detalle. A la derecha, qué comprobar: curl -i …/api/juegos/99 → HTTP/1.1 404
Content-Type; Content-Type de la respuesta → application/problem+json. Debajo: un sitio, un formato, todos los errores." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Qué atiende ErroresRest. En el centro, qué pasa en tres pasos: 1, Lanzar: El servicio lanza la excepción; 2, Atender: El @ExceptionHandler la recibe; 3, Responder: ProblemDetail con código y detalle. A la derecha, qué comprobar: curl -i …/api/juegos/99 → HTTP/1.1 404
Content-Type; Content-Type de la respuesta → application/problem+json. Debajo: un sitio, un formato, todos los errores.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@ExceptionHandler(RecursoNoEncontradoException.class)</code>: este método atiende esa excepción venga de donde venga.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El servicio lanza la excepción. El <code>@ExceptionHandler</code> la recibe. ProblemDetail con código y detalle.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>curl -i …/api/juegos/99</code>: HTTP/1.1 404
Content-Type: application/problem+json

{"type":"about:blank","title":"Not Found","status":404,
 "detail":"No existe ningún juego con id 99.",
 "instance":"/api/juegos/99"}.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> un sitio, un formato, todos los errores.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Qué atiende ErroresRest**

```text
Controlador / servicio            ErroresRest (@RestControllerAdvice)
lanza RecursoNoEncontradoException ─▶ @ExceptionHandler → 404 ProblemDetail
lanza ConflictoException          ─▶ @ExceptionHandler → 409 ProblemDetail
@Valid falla                      ─▶ handleMethodArgumentNotValid → 400 + errores
verbo o Content-Type no admitidos ─▶ ResponseEntityExceptionHandler → 405 / 415
```

**src/main/java/aula/juegos/error/ErroresRest.java**

```java
@RestControllerAdvice
public class ErroresRest extends ResponseEntityExceptionHandler {

    @ExceptionHandler(RecursoNoEncontradoException.class)
    ProblemDetail noEncontrado(RecursoNoEncontradoException error) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, error.getMessage());
    }

    @ExceptionHandler(ConflictoException.class)
    ProblemDetail conflicto(ConflictoException error) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, error.getMessage());
    }
```

Completa el TODO 4 y pide el juego 99.

### Línea a línea

1. `@ExceptionHandler(RecursoNoEncontradoException.class)`: este método atiende esa excepción venga de donde venga.
2. `ProblemDetail.forStatusAndDetail(...)`: código y texto; Spring añade `title` e `instance`.
3. `extends ResponseEntityExceptionHandler`: los errores de Spring (400, 405, 415) salen también como ProblemDetail.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: El manejador no se ejecuta</strong><p>La clase no está en un paquete que se escanea o le falta <code>@RestControllerAdvice</code>.</p><p><strong>Solución:</strong> Déjala en <code>aula.juegos.error</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver un <code>String</code> con el error</strong><p>El cliente recibe texto sin formato.</p><p><strong>Solución:</strong> Devuelve <code>ProblemDetail</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `curl -i …/api/juegos/99`

<details markdown="1">
<summary>Ver respuesta</summary>

HTTP/1.1 404
Content-Type: application/problem+json

{"type":"about:blank","title":"Not Found","status":404,
 "detail":"No existe ningún juego con id 99.",
 "instance":"/api/juegos/99"}

</details>

**2.** `Content-Type` de la respuesta

<details markdown="1">
<summary>Ver respuesta</summary>

`application/problem+json`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el manejador del 404.

<details markdown="1">
<summary>Ver solución</summary>

```java
@ExceptionHandler(RecursoNoEncontradoException.class)
ProblemDetail noEncontrado(RecursoNoEncontradoException error) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, error.getMessage());
}
```

</details>

**B2.** ¿De dónde sale el `detail`?

<details markdown="1">
<summary>Ver solución</summary>

Del mensaje de la excepción.

</details>

### Estándar

**E1.** Copia la respuesta de `GET /api/juegos/99`.

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 404
Content-Type: application/problem+json

{"type":"about:blank","title":"Not Found","status":404,
 "detail":"No existe ningún juego con id 99.",
 "instance":"/api/juegos/99"}
```

</details>

### Reto (opcional)

Añade al ProblemDetail del 404 una propiedad `id` con el número pedido (pista: guárdalo en la excepción).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-2-2-1" data-grupo="spring-07-2-2"><span>Sé qué hace <code>@RestControllerAdvice</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-2-2" data-grupo="spring-07-2-2"><span>Sé devolver ProblemDetail.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-2-3" data-grupo="spring-07-2-2"><span>He completado el TODO 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-2-4" data-grupo="spring-07-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-2-5" data-grupo="spring-07-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/02-errores-coherentes/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/02-errores-coherentes/03-el-campo-que-ha-fallado/' | relative_url }}">07.2.3 · El campo que ha fallado →</a>
</div>
