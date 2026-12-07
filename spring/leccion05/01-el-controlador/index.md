---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "05.1 · El controlador"
search_title: "Spring · 05.1 · El controlador"
search_description: "Crear JuegoController, enlazarlo a /api/juegos y conectarlo con el servicio."
permalink: /spring/leccion05/01-el-controlador/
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

# 05.1 · El controlador

<div class="cla-badges"><span class="cla-badge">Lección 05 · sublección 1 de 2</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Crear `JuegoController`, enlazarlo a `/api/juegos` y conectarlo con el servicio.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion05/01-el-controlador/01-restcontroller-y-controller/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>`@RestController` frente a `@Controller`</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion05/01-el-controlador/02-requestmapping/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>`@RequestMapping` y `@GetMapping`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion05/01-el-controlador/03-el-controlador-delega-en-el-servicio/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>El controlador delega en el servicio</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Primer GET</strong><em>15 min</em></a>
</div>

En total, unos 85 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Primer GET
{: #practica-breve }

Completa los TODO 1 y 2 y pide la colección.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-1-practica-1" data-grupo="spring-05-1-practica"><span><code>JuegoController</code> tiene <code>@RestController</code> y <code>@RequestMapping("/api/juegos")</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-practica-2" data-grupo="spring-05-1-practica"><span><code>listar()</code> devuelve <code>servicio.listar(genero)</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-practica-3" data-grupo="spring-05-1-practica"><span>http://localhost:8080/api/juegos muestra los tres juegos.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-1-cierre-1" data-grupo="spring-05-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-cierre-2" data-grupo="spring-05-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-cierre-3" data-grupo="spring-05-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/' | relative_url }}">← Lección 05</a>
  <a href="{{ '/spring/leccion05/01-el-controlador/01-restcontroller-y-controller/' | relative_url }}">05.1.1 · <code>@RestController</code> frente a <code>@Controller</code> →</a>
</div>
