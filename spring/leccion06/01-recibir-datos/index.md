---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "06.1 · Recibir datos"
search_title: "Spring · 06.1 · Recibir datos"
search_description: "Leer el JSON del cuerpo en un record y traducirlo al modelo con un mapper."
permalink: /spring/leccion06/01-recibir-datos/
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

# 06.1 · Recibir datos

<div class="cla-badges"><span class="cla-badge">Lección 06 · sublección 1 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Leer el JSON del cuerpo en un record y traducirlo al modelo con un mapper.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion06/01-recibir-datos/01-requestbody/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>`@RequestBody`</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion06/01-recibir-datos/02-el-dto-y-el-mapper/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>El DTO y el mapper</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion06/01-recibir-datos/03-records-como-dto/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>Records como DTO</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Del JSON al modelo</strong><em>15 min</em></a>
</div>

En total, unos 85 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Del JSON al modelo
{: #practica-breve }

Completa los TODO 1 y 2.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-1-practica-1" data-grupo="spring-06-1-practica"><span><code>crear</code> recibe el <code>JuegoRequest</code> con <code>@RequestBody</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-practica-2" data-grupo="spring-06-1-practica"><span><code>JuegoMapper.aDominio</code> crea el <code>Juego</code> con los datos de la petición.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-practica-3" data-grupo="spring-06-1-practica"><span>He explicado qué campos tiene <code>JuegoRequest</code> y por qué no tiene <code>id</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-1-cierre-1" data-grupo="spring-06-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-cierre-2" data-grupo="spring-06-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-cierre-3" data-grupo="spring-06-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/' | relative_url }}">← Lección 06</a>
  <a href="{{ '/spring/leccion06/01-recibir-datos/01-requestbody/' | relative_url }}">06.1.1 · <code>@RequestBody</code> →</a>
</div>
