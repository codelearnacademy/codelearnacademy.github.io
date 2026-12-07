---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "POST para crear"
search_title: "Spring · Nivel 06.2.1 · POST para crear"
search_description: "@PostMapping en la colección crea un recurso nuevo; el servicio lo guarda y el repositorio le pone el id."
permalink: /spring/leccion06/02-responder-bien/01-post-para-crear/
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

# POST para crear

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.2 · Responder bien</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Asociar un método a POST.
- Llamar al servicio con el juego del mapper.
- Explicar quién asigna el id.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 06.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@PostMapping</code></strong> en la colección crea un recurso nuevo; el servicio lo guarda y el repositorio le pone el id.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Petición: POST /api/juegos con JSON; 2, Servicio: Guarda un juego sin id; 3, Repositorio: Le asigna el siguiente id. A la derecha, qué comprobar: Primer POST → id 4; Segundo POST → id 5; Reinicia la API y repite → id 4 otra vez. Debajo: el cliente propone; la API asigna el id." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Petición: POST /api/juegos con JSON; 2, Servicio: Guarda un juego sin id; 3, Repositorio: Le asigna el siguiente id. A la derecha, qué comprobar: Primer POST → id 4; Segundo POST → id 5; Reinicia la API y repite → id 4 otra vez. Debajo: el cliente propone; la API asigna el id.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@PostMapping</code>: <code>POST /api/juegos</code>: en la colección, no en <code>/{id}</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>POST /api/juegos</code> con JSON. Guarda un juego sin id. Le asigna el siguiente id.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Primer POST: id 4.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el cliente propone; la API asigna el id.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
public Juego crear(Juego nuevo) {
    return repositorio.create(nuevo);
}
```

**src/main/java/aula/juegos/persistencia/memoria/JuegoMemoriaRepository.java**

```java
@Override
public Juego create(Juego juego) {
    Juego conId = juego.conId(secuencia.incrementAndGet());
    juegos.put(conId.getId(), conId);
    return conId;
}
```

Envía dos POST con títulos distintos y mira el id de cada respuesta.

### Línea a línea

1. `@PostMapping`: `POST /api/juegos`: en la colección, no en `/{id}`.
2. `servicio.crear(...)`: recibe un `Juego` sin id.
3. `secuencia.incrementAndGet()`: el repositorio da el siguiente id: 4, 5, 6…

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>POST /api/juegos/4</code></pre><p>No hay <code>@PostMapping("/{id}")</code>.</p><p><strong>Solución:</strong> Se crea en la colección: <code>POST /api/juegos</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Esperar que el cliente mande el id</strong><p>Lo asigna la API.</p><p><strong>Solución:</strong> <code>JuegoRequest</code> no tiene id.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Primer POST

<details markdown="1">
<summary>Ver respuesta</summary>

id 4

</details>

**2.** Segundo POST

<details markdown="1">
<summary>Ver respuesta</summary>

id 5

</details>

**3.** Reinicia la API y repite

<details markdown="1">
<summary>Ver respuesta</summary>

id 4 otra vez: los juegos están en memoria

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿En qué URL se hace el POST?

<details markdown="1">
<summary>Ver solución</summary>

`/api/juegos`.

</details>

**B2.** ¿Quién asigna el id?

<details markdown="1">
<summary>Ver solución</summary>

El repositorio.

</details>

### Estándar

**E1.** Tras crear dos juegos, ¿cuántos devuelve `GET /api/juegos`?

<details markdown="1">
<summary>Ver solución</summary>

Cinco.

</details>

### Reto (opcional)

Envía 50 POST seguidos con un bucle de la terminal. ¿Qué responde `GET /api/juegos` sin `limite`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-2-1-1" data-grupo="spring-06-2-1"><span>Sé usar <code>@PostMapping</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-1-2" data-grupo="spring-06-2-1"><span>Sé por dónde pasa el juego nuevo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-1-3" data-grupo="spring-06-2-1"><span>Sé quién asigna el id.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-1-4" data-grupo="spring-06-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-1-5" data-grupo="spring-06-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/02-responder-bien/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/02-responder-bien/02-responseentity/' | relative_url }}">06.2.2 · <code>ResponseEntity</code> →</a>
</div>
