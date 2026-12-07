---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "DELETE y 204"
search_title: "Spring · Nivel 07.1.3 · DELETE y 204"
search_description: "DELETE borra el juego y responde 204 No Content: ha ido bien y no hay nada que devolver."
permalink: /spring/leccion07/01-modificar-y-borrar/03-delete-y-204/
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

# DELETE y 204

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.1 · Modificar y borrar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Asociar un método a DELETE.
- Responder 204 sin cuerpo.
- Completar el TODO 3.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>DELETE</strong> borra el juego y responde <strong>204 No Content</strong>: ha ido bien y no hay nada que devolver.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Borrar: El servicio pide al repositorio que borre; 2, Comprobar: Si no existía, 404; 3, Responder: 204 sin cuerpo. A la derecha, qué comprobar: Primer DELETE del 3 → 204 y ningún cuerpo; Segundo DELETE del 3 → 404; GET /api/juegos después → Dos juegos. Debajo: DELETE: borrado y nada que contar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Borrar: El servicio pide al repositorio que borre; 2, Comprobar: Si no existía, 404; 3, Responder: 204 sin cuerpo. A la derecha, qué comprobar: Primer DELETE del 3 → 204 y ningún cuerpo; Segundo DELETE del 3 → 404; GET /api/juegos después → Dos juegos. Debajo: DELETE: borrado y nada que contar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@DeleteMapping("/{id}")</code>: borra un recurso, nunca la colección.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El servicio pide al repositorio que borre. Si no existía, 404. 204 sin cuerpo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Primer DELETE del 3: <code>204</code> y ningún cuerpo.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> DELETE: borrado y nada que contar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** DELETE /api/juegos/3 */
@DeleteMapping("/{id}")
public ResponseEntity<Void> eliminar(@Positive @PathVariable long id) {
    servicio.eliminar(id);
    return ResponseEntity.noContent().build();
}
```

Completa el TODO 3 y borra dos veces el mismo juego.

### Línea a línea

1. `@DeleteMapping("/{id}")`: borra un recurso, nunca la colección.
2. `ResponseEntity<Void>`: respuesta sin cuerpo.
3. `noContent().build()`: 204.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver 200 con el juego borrado</strong><p>No es un error, pero el contrato de la API usa 204.</p><p><strong>Solución:</strong> Usa <code>noContent()</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Borrar sin comprobar si existe</strong><p>El cliente recibe 204 aunque no hubiera nada.</p><p><strong>Solución:</strong> El servicio lanza el 404 si <code>delete</code> devuelve <code>false</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Primer DELETE del 3

<details markdown="1">
<summary>Ver respuesta</summary>

`204` y ningún cuerpo

</details>

**2.** Segundo DELETE del 3

<details markdown="1">
<summary>Ver respuesta</summary>

`404`

</details>

**3.** `GET /api/juegos` después

<details markdown="1">
<summary>Ver respuesta</summary>

Dos juegos

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el cuerpo de `eliminar`.

<details markdown="1">
<summary>Ver solución</summary>

```java
servicio.eliminar(id);
return ResponseEntity.noContent().build();
```

</details>

**B2.** ¿Qué código responde el segundo DELETE?

<details markdown="1">
<summary>Ver solución</summary>

404.

</details>

### Estándar

**E1.** ¿Por qué DELETE es idempotente si la segunda vez responde 404?

<details markdown="1">
<summary>Ver solución</summary>

Porque el estado del servidor es el mismo: el juego no está.

</details>

### Reto (opcional)

Añade `DELETE /api/juegos?genero=Puzle` para borrar todos los de un género. ¿Qué código devolverías si no había ninguno?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-1-3-1" data-grupo="spring-07-1-3"><span>Sé usar <code>@DeleteMapping</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-3-2" data-grupo="spring-07-1-3"><span>Sé responder 204.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-3-3" data-grupo="spring-07-1-3"><span>He completado el TODO 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-3-4" data-grupo="spring-07-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-3-5" data-grupo="spring-07-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/02-errores-coherentes/' | relative_url }}">07.2 · Errores coherentes →</a>
</div>
