---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "405 y 415"
search_title: "Spring · Nivel 07.3.1 · 405 y 415"
search_description: "405 dice que el verbo no existe en esa ruta y 415 que el formato del cuerpo no se admite; los genera Spring y ErroresRest los devuelve como ProblemDetail."
permalink: /spring/leccion07/03-errores-del-cliente-y-reglas/01-405-y-415/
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

# 405 y 415

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.3 · Errores del cliente y reglas</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Provocar un 405 y un 415.
- Explicar quién los genera.
- Leer su ProblemDetail.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 07.2 terminada.

<div class="cla-note"><strong>En una frase</strong><p><strong>405</strong> dice que el verbo no existe en esa ruta y <strong>415</strong> que el formato del cuerpo no se admite; los genera Spring y <code>ErroresRest</code> los devuelve como ProblemDetail.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Peticiones. En el centro, qué pasa en tres pasos: 1, Verbo: No existe en esa ruta: 405; 2, Formato: No se admite: 415; 3, Formato común: Ambos salen como ProblemDetail. A la derecha, qué comprobar: DELETE /api/juegos → 405 con Allow: GET,POST; POST con text/plain → 415. Debajo: Spring los detecta; ErroresRest les da formato." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Peticiones. En el centro, qué pasa en tres pasos: 1, Verbo: No existe en esa ruta: 405; 2, Formato: No se admite: 415; 3, Formato común: Ambos salen como ProblemDetail. A la derecha, qué comprobar: DELETE /api/juegos → 405 con Allow: GET,POST; POST con text/plain → 415. Debajo: Spring los detecta; ErroresRest les da formato.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>405: la ruta <code>/api/juegos</code> existe, pero no con DELETE.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>No existe en esa ruta: 405. No se admite: 415. Ambos salen como ProblemDetail.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>DELETE /api/juegos</code>: <code>405</code> con <code>Allow: GET,POST</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Spring los detecta; ErroresRest les da formato.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Peticiones**

```sh
curl -i -X DELETE http://localhost:8080/api/juegos
→ 405 Method Not Allowed   (cabecera Allow: GET,POST)

curl -i -X POST http://localhost:8080/api/juegos -H "Content-Type: text/plain" -d "hola"
→ 415 Unsupported Media Type
```

Lanza las dos peticiones y mira la cabecera `Allow` del 405.

### Línea a línea

1. 405: la ruta `/api/juegos` existe, pero no con DELETE.
2. Cabecera `Allow`: lista los verbos que sí se admiten.
3. 415: la API solo lee `application/json`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Crear un <code>@DeleteMapping</code> en la colección para evitar el 405</strong><p>Borrar todos los juegos con una petición es peligroso.</p><p><strong>Solución:</strong> El 405 es lo correcto.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que el 415 es un fallo de validación</strong><p>No se ha llegado a leer el cuerpo.</p><p><strong>Solución:</strong> Revisa la cabecera <code>Content-Type</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `DELETE /api/juegos`

<details markdown="1">
<summary>Ver respuesta</summary>

`405` con `Allow: GET,POST`

</details>

**2.** POST con `text/plain`

<details markdown="1">
<summary>Ver respuesta</summary>

`415`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué cabecera acompaña al 405?

<details markdown="1">
<summary>Ver solución</summary>

`Allow`.

</details>

**B2.** ¿Qué código da un cuerpo XML?

<details markdown="1">
<summary>Ver solución</summary>

415.

</details>

### Estándar

**E1.** ¿Qué responde `PUT /api/juegos` (sin id)?

<details markdown="1">
<summary>Ver solución</summary>

405: en la colección solo hay GET y POST.

</details>

### Reto (opcional)

Pide la colección con `Accept: application/xml`. ¿Qué código devuelve? ¿En qué se diferencia del 415?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-3-1-1" data-grupo="spring-07-3-1"><span>Sé provocar un 405 y un 415.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-1-2" data-grupo="spring-07-3-1"><span>Sé quién los genera.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-1-3" data-grupo="spring-07-3-1"><span>Sé leer la cabecera <code>Allow</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-1-4" data-grupo="spring-07-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-1-5" data-grupo="spring-07-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/02-409-conflict/' | relative_url }}">07.3.2 · 409: una regla de la plataforma →</a>
</div>
