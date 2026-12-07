---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "06.2 · Responder bien"
search_title: "Spring · 06.2 · Responder bien"
search_description: "Responder al POST con el código 201, la cabecera Location y el juego creado."
permalink: /spring/leccion06/02-responder-bien/
lessons:
  - id: objetivo
    title: "Objetivo"
  - id: niveles
    title: "Niveles"
  - id: practica-breve
    title: "Práctica breve"
  - id: cierre
    title: "Cierre"
---

# 06.2 · Responder bien

<div class="cla-badges"><span class="cla-badge">Lección 06 · sublección 2 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Responder al POST con el código 201, la cabecera `Location` y el juego creado.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/06-juegos-inicio.zip' | relative_url }}">06-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion06/02-responder-bien/01-post-para-crear/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>POST para crear</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion06/02-responder-bien/02-responseentity/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>`ResponseEntity`</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion06/02-responder-bien/03-201-y-location/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>201 Created y `Location`</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · POST completo</strong><em>15 min</em></a>
</div>

En total, unos 80 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · POST completo
{: #practica-breve }

Completa el TODO 3 y crea un juego con curl y con el comprobador.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-2-practica-1" data-grupo="spring-06-2-practica"><span>El POST responde 201.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-practica-2" data-grupo="spring-06-2-practica"><span>La cabecera <code>Location</code> es <code>/api/juegos/4</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-practica-3" data-grupo="spring-06-2-practica"><span><code>GET /api/juegos/4</code> devuelve el juego creado.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarLeccion06
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-2-cierre-1" data-grupo="spring-06-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-cierre-2" data-grupo="spring-06-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-cierre-3" data-grupo="spring-06-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/01-recibir-datos/03-records-como-dto/' | relative_url }}">← 06.1.3 · Records como DTO</a>
  <a href="{{ '/spring/leccion06/02-responder-bien/01-post-para-crear/' | relative_url }}">06.2.1 · POST para crear →</a>
</div>
