---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "Peticiones que no encajan"
search_title: "Spring · Nivel 05.2.4 · Peticiones que no encajan"
search_description: "Si la petición no encaja con ningún método, Spring responde solo: 400 si un dato no se puede convertir y 405 si el verbo no existe en esa ruta."
permalink: /spring/leccion05/02-consultar/04-peticiones-que-no-encajan/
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

# Peticiones que no encajan

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 4</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">05.2 · Consultar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Reconocer el 400 por tipo incorrecto.
- Reconocer el 405 por verbo no admitido.
- Distinguir 400, 404 y 405.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Si la petición <strong>no encaja</strong> con ningún método, Spring responde solo: <strong>400</strong> si un dato no se puede convertir y <strong>405</strong> si el verbo no existe en esa ruta.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/05-2-4.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/05-2-4.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Qué responde la API ahora. En el centro, qué pasa en tres pasos: 1, No se convierte: 400; 2, No existe: 404; 3, Verbo no admitido: 405. A la derecha, qué comprobar: curl -i …/api/juegos/abc → 400; curl -i -X POST …/api/juegos → 405; Comprobador completo → === COMPROBADOR LECCIÓN 05 · Consultar…. Debajo: Spring rechaza solo lo que no encaja; tú decides el 404." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Qué responde la API ahora. En el centro, qué pasa en tres pasos: 1, No se convierte: 400; 2, No existe: 404; 3, Verbo no admitido: 405. A la derecha, qué comprobar: curl -i …/api/juegos/abc → 400; curl -i -X POST …/api/juegos → 405; Comprobador completo → === COMPROBADOR LECCIÓN 05 · Consultar…. Debajo: Spring rechaza solo lo que no encaja; tú decides el 404.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>400: la forma de la petición está mal: el cliente tiene que cambiarla.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>400. 404. 405.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>curl -i …/api/juegos/abc</code>: <code>400</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Spring rechaza solo lo que no encaja; tú decides el 404.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Qué responde la API ahora**

```text
GET    /api/juegos/2      200  existe
GET    /api/juegos/99     404  bien formada, pero no existe
GET    /api/juegos/abc    400  abc no se convierte a long
POST   /api/juegos        405  todavía no hay @PostMapping
GET    /api/jugadores     404  ninguna ruta coincide
```

Prueba las peticiones de la tabla con curl.

### Línea a línea

1. 400: la forma de la petición está mal: el cliente tiene que cambiarla.
2. 404: la forma está bien, pero no hay nada ahí.
3. 405: la ruta existe, pero no con ese verbo (lo resolverás en la lección 06).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que un 400 es un fallo de tu código</strong><p>Es la API rechazando una petición incorrecta.</p><p><strong>Solución:</strong> Es lo que debe pasar.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que un 404 siempre es «ruta mal escrita»</strong><p>También es «ese juego no existe».</p><p><strong>Solución:</strong> Lee el cuerpo de la respuesta.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `curl -i …/api/juegos/abc`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`

</details>

**2.** `curl -i -X POST …/api/juegos`

<details markdown="1">
<summary>Ver respuesta</summary>

`405`

</details>

**3.** Comprobador completo

<details markdown="1">
<summary>Ver respuesta</summary>

=== COMPROBADOR LECCIÓN 05 · Consultar juegos ===
[ OK ]   GET /api/juegos responde 200 con JSON (TODO 1)
[ OK ]   GET /api/juegos devuelve los tres juegos de ejemplo (TODO 2)
[ OK ]   GET /api/juegos/2 devuelve «Castillo de Bits» (TODO 3 y 4)
[ OK ]   GET /api/juegos/99 responde 404 (TODO 4)
[ OK ]   GET /api/juegos?genero=aventura devuelve solo «Castillo de Bits» (TODO 5)
[ OK ]   GET /api/juegos?genero=Deportes devuelve una lista vacía, no un error
[ OK ]   GET /api/juegos/abc responde 400: el id tiene que ser un número
PRUEBAS SUPERADAS: 7 / 7

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué responde `GET /api/juegos/abc`?

<details markdown="1">
<summary>Ver solución</summary>

400.

</details>

**B2.** ¿Y `POST /api/juegos` en esta lección?

<details markdown="1">
<summary>Ver solución</summary>

405.

</details>

### Estándar

**E1.** Clasifica: `DELETE /api/juegos/2` en esta lección.

<details markdown="1">
<summary>Ver solución</summary>

405: la ruta existe, pero no hay `@DeleteMapping`.

</details>

### Reto (opcional)

Pide `GET /api/juegos/2.5`. Predice el código y explica por qué.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-2-4-1" data-grupo="spring-05-2-4"><span>Sé reconocer un 400.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-4-2" data-grupo="spring-05-2-4"><span>Sé reconocer un 405.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-4-3" data-grupo="spring-05-2-4"><span>Sé distinguirlos del 404.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-4-4" data-grupo="spring-05-2-4"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-4-5" data-grupo="spring-05-2-4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-2-4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/02-consultar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion05/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
