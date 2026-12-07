---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "A3.3 · Contenedores"
search_title: "Spring · A3.3 · Contenedores"
search_description: "Empaquetar la API en una imagen y levantarla con PostgreSQL en Docker Compose."
permalink: /spring/leccionA3/03-contenedores/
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

# A3.3 · Contenedores

<div class="cla-badges"><span class="cla-badge">Lección A3 · sublección 3 de 4</span><span class="cla-badge">3 niveles</span><span class="cla-badge">3 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Empaquetar la API en una imagen y levantarla con PostgreSQL en Docker Compose.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }}">A3-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA3/03-contenedores/01-dockerfile-en-dos-etapas/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>Dockerfile en dos etapas</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccionA3/03-contenedores/02-compose-y-postgresql/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Docker Compose y PostgreSQL</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccionA3/03-contenedores/03-healthcheck/' | relative_url }}"><span aria-hidden="true">3.3</span><strong>Healthchecks: arrancar en orden</strong><em>20 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Docker Compose</strong><em>30 min</em></a>
</div>

En total, unos 110 minutos: 3 sesiónes de 55 minutos.

## Práctica breve · Docker Compose
{: #practica-breve }

Completa los TODO 5 y 6 y, si tienes Docker, levanta todo.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-3-practica-1" data-grupo="spring-A3-3-practica"><span><code>docker build -t pixelplay .</code> termina bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-practica-2" data-grupo="spring-A3-3-practica"><span><code>docker compose up --build</code> deja db Healthy y api Started.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-practica-3" data-grupo="spring-A3-3-practica"><span><code>curl http://localhost:8080/actuator/health</code> responde UP.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-3-cierre-1" data-grupo="spring-A3-3-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-cierre-2" data-grupo="spring-A3-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-cierre-3" data-grupo="spring-A3-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/02-observar/03-metricas-con-micrometer/' | relative_url }}">← A3.2.3 · Métricas con Micrometer</a>
  <a href="{{ '/spring/leccionA3/03-contenedores/01-dockerfile-en-dos-etapas/' | relative_url }}">A3.3.1 · Dockerfile en dos etapas →</a>
</div>
