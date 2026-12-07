---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "`ResponseEntity`"
search_title: "Spring · Nivel 06.2.2 · `ResponseEntity`"
search_description: "ResponseEntity representa la respuesta entera: código, cabeceras y cuerpo."
permalink: /spring/leccion06/02-responder-bien/02-responseentity/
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

# `ResponseEntity`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.2 · Responder bien</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué controla `ResponseEntity`.
- Construir respuestas con sus métodos.
- Saber cuándo devolver el objeto sin más.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>ResponseEntity</code></strong> representa la respuesta entera: código, cabeceras y cuerpo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Formas de construirla. En el centro, qué pasa en tres pasos: 1, Código: ok, created, noContent, status; 2, Cabeceras: created(uri) añade Location; 3, Cuerpo: body(..) o build() sin cuerpo. A la derecha, qué comprobar: ¿Qué código responde listar()? → 200; ¿Por qué crear() devuelve ResponseEntity? → Porque necesita 201…. Debajo: ResponseEntity cuando la respuesta no es un 200 simple." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Formas de construirla. En el centro, qué pasa en tres pasos: 1, Código: ok, created, noContent, status; 2, Cabeceras: created(uri) añade Location; 3, Cuerpo: body(..) o build() sin cuerpo. A la derecha, qué comprobar: ¿Qué código responde listar()? → 200; ¿Por qué crear() devuelve ResponseEntity? → Porque necesita 201…. Debajo: ResponseEntity cuando la respuesta no es un 200 simple.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Devolver el objeto: Spring responde 200: suficiente para los GET.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>ok</code>, <code>created</code>, <code>noContent</code>, <code>status</code>. <code>created(uri)</code> añade Location. <code>body(...)</code> o <code>build()</code> sin cuerpo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Qué código responde <code>listar()</code>?: 200.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>ResponseEntity</code> cuando la respuesta no es un 200 simple.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Formas de construirla**

```text
ResponseEntity.ok(cuerpo)                     200 con cuerpo
ResponseEntity.created(uri).body(cuerpo)      201 con Location
ResponseEntity.noContent().build()            204 sin cuerpo (lección 07)
ResponseEntity.status(409).body(cuerpo)       cualquier código

return juego;   ← sin ResponseEntity: 200 con el cuerpo
```

Compara la firma de `listar()` con la de `crear()`.

### Línea a línea

1. Devolver el objeto: Spring responde 200: suficiente para los GET.
2. `ResponseEntity`: cuando necesitas otro código o una cabecera.
3. `ResponseEntity<JuegoResponse>`: el tipo dice qué va en el cuerpo.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>ResponseEntity.ok</code> en el POST</strong><p>El cliente recibe 200 y no sabe la URL del juego nuevo.</p><p><strong>Solución:</strong> Usa <code>created(uri)</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver <code>ResponseEntity</code> en todos los métodos</strong><p>Funciona, pero añade ruido.</p><p><strong>Solución:</strong> Úsalo solo si cambias código o cabeceras.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Qué código responde `listar()`?

<details markdown="1">
<summary>Ver respuesta</summary>

200

</details>

**2.** ¿Por qué `crear()` devuelve `ResponseEntity`?

<details markdown="1">
<summary>Ver respuesta</summary>

Porque necesita 201 y la cabecera Location

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué método construye un 204?

<details markdown="1">
<summary>Ver solución</summary>

`ResponseEntity.noContent().build()`.

</details>

**B2.** ¿Qué código da devolver el objeto sin más?

<details markdown="1">
<summary>Ver solución</summary>

200.

</details>

### Estándar

**E1.** Escribe una respuesta 200 con el juego `r`.

<details markdown="1">
<summary>Ver solución</summary>

return ResponseEntity.ok(r);

</details>

### Reto (opcional)

Añade a la respuesta del POST la cabecera `X-PixelPlay: nuevo` con `.header(...)`. Compruébalo con `curl -i`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-2-2-1" data-grupo="spring-06-2-2"><span>Sé qué es <code>ResponseEntity</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-2-2" data-grupo="spring-06-2-2"><span>Sé construir 200, 201 y 204.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-2-3" data-grupo="spring-06-2-2"><span>Sé cuándo no hace falta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-2-4" data-grupo="spring-06-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-2-5" data-grupo="spring-06-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/02-responder-bien/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/02-responder-bien/03-201-y-location/' | relative_url }}">06.2.3 · 201 Created y <code>Location</code> →</a>
</div>
