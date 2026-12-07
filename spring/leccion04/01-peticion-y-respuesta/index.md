---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "04.1 · Petición y respuesta"
search_title: "Spring · 04.1 · Petición y respuesta"
search_description: "Desmontar un intercambio HTTP en sus partes y leer JSON."
permalink: /spring/leccion04/01-peticion-y-respuesta/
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

# 04.1 · Petición y respuesta

<div class="cla-badges"><span class="cla-badge">Lección 04 · sublección 1 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Desmontar un intercambio HTTP en sus partes y leer JSON.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/01-cliente-y-servidor/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>Cliente y servidor</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/02-partes-de-una-peticion-y-una-respuesta/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>Partes de una petición y una respuesta</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/03-json-y-content-type/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>JSON y `Content-Type`</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Primeras peticiones</strong><em>15 min</em></a>
</div>

En total, unos 85 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Primeras peticiones
{: #practica-breve }

Arranca la API del ZIP y lanza dos peticiones con curl.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-1-practica-1" data-grupo="spring-04-1-practica"><span><code>mvn spring-boot:run</code> muestra <code>Tomcat started on port 8080</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-practica-2" data-grupo="spring-04-1-practica"><span><code>curl -i http://localhost:8080/api/juegos/2</code> devuelve 200.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-practica-3" data-grupo="spring-04-1-practica"><span>He señalado la línea de estado, las cabeceras y el cuerpo de la respuesta.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-1-cierre-1" data-grupo="spring-04-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-cierre-2" data-grupo="spring-04-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-cierre-3" data-grupo="spring-04-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/' | relative_url }}">← Lección 04</a>
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/01-cliente-y-servidor/' | relative_url }}">04.1.1 · Cliente y servidor →</a>
</div>
