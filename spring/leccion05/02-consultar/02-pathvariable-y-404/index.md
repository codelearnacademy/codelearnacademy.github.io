---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "`@PathVariable` y el 404"
search_title: "Spring · Nivel 05.2.2 · `@PathVariable` y el 404"
search_description: "@PathVariable lee el {id} de la ruta; si el juego no existe, el servicio lanza RecursoNoEncontradoException, marcada con @ResponseStatus(NOT_FOUND)."
permalink: /spring/leccion05/02-consultar/02-pathvariable-y-404/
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

# `@PathVariable` y el 404

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 4</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">05.2 · Consultar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el id de la ruta con `@PathVariable`.
- Lanzar una excepción si el juego no existe.
- Convertir la excepción en un 404.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@PathVariable</code></strong> lee el <code>{id}</code> de la ruta; si el juego no existe, el servicio lanza <strong><code>RecursoNoEncontradoException</code></strong>, marcada con <code>@ResponseStatus(NOT_FOUND)</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/05-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/05-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Leer: @PathVariable convierte el {id}; 2, Buscar: El servicio usa findById y orElseThrow; 3, Responder: @ResponseStatus convierte la excepción en 404. A la derecha, qué comprobar: GET /api/juegos/2 → 200 con «Castillo de Bits»; GET /api/juegos/99 → 404; Sin el TODO 4 → 500: el servicio lanza TODO 4 sin hacer. Debajo: si no existe, excepción; Spring la traduce a 404." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Leer: @PathVariable convierte el {id}; 2, Buscar: El servicio usa findById y orElseThrow; 3, Responder: @ResponseStatus convierte la excepción en 404. A la derecha, qué comprobar: GET /api/juegos/2 → 200 con «Castillo de Bits»; GET /api/juegos/99 → 404; Sin el TODO 4 → 500: el servicio lanza TODO 4 sin hacer. Debajo: si no existe, excepción; Spring la traduce a 404.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@PathVariable long id</code>: convierte el texto de la URL en un <code>long</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@PathVariable</code> convierte el <code>{id}</code>. El servicio usa <code>findById</code> y <code>orElseThrow</code>. <code>@ResponseStatus</code> convierte la excepción en 404.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>GET /api/juegos/2</code>: <code>200</code> con «Castillo de Bits».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> si no existe, excepción; Spring la traduce a 404.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** GET /api/juegos/3 */
@GetMapping("/{id}")
public Juego buscar(@PathVariable long id) {
    return servicio.buscar(id);
}
```

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
public Juego buscar(long id) {
    return repositorio.findById(id).orElseThrow(() -> noEncontrado(id));
}
```

**src/main/java/aula/juegos/error/RecursoNoEncontradoException.java**

```java
/** Se lanza cuando se pide un juego que no existe. Se convierte en un 404. */
@ResponseStatus(HttpStatus.NOT_FOUND)
public class RecursoNoEncontradoException extends RuntimeException {
    public RecursoNoEncontradoException(String mensaje) {
        super(mensaje);
    }
}
```

Completa los TODO 3 y 4 y prueba:

```sh
curl -i http://localhost:8080/api/juegos/2
curl -i http://localhost:8080/api/juegos/99
```

### Línea a línea

1. `@PathVariable long id`: convierte el texto de la URL en un `long`.
2. `orElseThrow(() -> noEncontrado(id))`: si el `Optional` está vacío, lanza la excepción.
3. `@ResponseStatus(HttpStatus.NOT_FOUND)`: Spring responde 404 cuando la excepción sale del controlador.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver <code>null</code> si no existe</strong><p>El cliente recibe 200 sin cuerpo.</p><p><strong>Solución:</strong> Lanza la excepción: el código tiene que ser 404.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Name for argument of type long not specified</code></pre><p>Se ha compilado sin la opción <code>-parameters</code>.</p><p><strong>Solución:</strong> Compila con Maven o escribe <code>@PathVariable("id")</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `GET /api/juegos/2`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con «Castillo de Bits»

</details>

**2.** `GET /api/juegos/99`

<details markdown="1">
<summary>Ver respuesta</summary>

`404`

</details>

**3.** Sin el TODO 4

<details markdown="1">
<summary>Ver respuesta</summary>

`500`: el servicio lanza `TODO 4 sin hacer`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe `buscar` del servicio.

<details markdown="1">
<summary>Ver solución</summary>

```java
public Juego buscar(long id) {
    return repositorio.findById(id).orElseThrow(() -> noEncontrado(id));
}
```

</details>

**B2.** ¿Qué código produce `RecursoNoEncontradoException`?

<details markdown="1">
<summary>Ver solución</summary>

404.

</details>

### Estándar

**E1.** ¿Qué responde `GET /api/juegos/0`?

<details markdown="1">
<summary>Ver solución</summary>

404: el id 0 no existe (en la lección 06 será 400 con `@Positive`).

</details>

### Reto (opcional)

Cambia `@ResponseStatus` a `HttpStatus.GONE` y predice qué responde `GET /api/juegos/99`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-2-2-1" data-grupo="spring-05-2-2"><span>Sé leer el id con <code>@PathVariable</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-2-2" data-grupo="spring-05-2-2"><span>Sé lanzar la excepción en el servicio.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-2-3" data-grupo="spring-05-2-2"><span>Sé de dónde sale el 404.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-2-4" data-grupo="spring-05-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-2-5" data-grupo="spring-05-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/02-consultar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion05/02-consultar/03-requestparam/' | relative_url }}">05.2.3 · Filtrar con <code>@RequestParam</code> →</a>
</div>
