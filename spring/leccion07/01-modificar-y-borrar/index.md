---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "07.1 · Modificar y borrar"
search_title: "Spring · 07.1 · Modificar y borrar"
search_description: "Completar el CRUD con PUT, PATCH y DELETE."
permalink: /spring/leccion07/01-modificar-y-borrar/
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

# 07.1 · Modificar y borrar

<div class="cla-badges"><span class="cla-badge">Lección 07 · sublección 1 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Completar el CRUD con PUT, PATCH y DELETE.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/01-put-para-sustituir/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>PUT para sustituir</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/02-patch-con-cambiojuego/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>PATCH con `CambioJuego`</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/03-delete-y-204/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>DELETE y 204</strong><em>20 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · PUT, PATCH y DELETE</strong><em>15 min</em></a>
</div>

En total, unos 90 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · PUT, PATCH y DELETE
{: #practica-breve }

Completa los TODO 1, 2 y 3.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-1-practica-1" data-grupo="spring-07-1-practica"><span><code>PUT /api/juegos/2</code> responde 200 con los datos nuevos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-practica-2" data-grupo="spring-07-1-practica"><span><code>PATCH /api/juegos/1</code> con solo el precio deja el género igual.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-practica-3" data-grupo="spring-07-1-practica"><span><code>DELETE /api/juegos/3</code> responde 204.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-1-cierre-1" data-grupo="spring-07-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-cierre-2" data-grupo="spring-07-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-cierre-3" data-grupo="spring-07-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/' | relative_url }}">← Lección 07</a>
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/01-put-para-sustituir/' | relative_url }}">07.1.1 · PUT para sustituir →</a>
</div>
