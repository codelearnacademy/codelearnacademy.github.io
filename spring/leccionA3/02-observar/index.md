---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "A3.2 · Observar"
search_title: "Spring · A3.2 · Observar"
search_description: "Saber qué pasa dentro de la API: registros, salud y métricas."
permalink: /spring/leccionA3/02-observar/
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

# A3.2 · Observar

<div class="cla-badges"><span class="cla-badge">Lección A3 · sublección 2 de 4</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Saber qué pasa dentro de la API: registros, salud y métricas.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }}">A3-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA3/02-observar/01-registros/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>Registros con SLF4J</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccionA3/02-observar/02-actuator-y-health/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>Actuator y `/actuator/health`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccionA3/02-observar/03-metricas-con-micrometer/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>Métricas con Micrometer</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · La API habla</strong><em>20 min</em></a>
</div>

En total, unos 90 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · La API habla
{: #practica-breve }

Completa los TODO 3 y 4.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-2-practica-1" data-grupo="spring-A3-2-practica"><span><code>/actuator/health</code> responde UP.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-practica-2" data-grupo="spring-A3-2-practica"><span><code>/actuator/metrics/pixelplay.juegos</code> vale 3 con el perfil memoria.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-practica-3" data-grupo="spring-A3-2-practica"><span>Al crear un juego aparece una línea INFO en el registro.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-2-cierre-1" data-grupo="spring-A3-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-cierre-2" data-grupo="spring-A3-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-cierre-3" data-grupo="spring-A3-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/03-configurationproperties/' | relative_url }}">← A3.1.3 · <code>@ConfigurationProperties</code></a>
  <a href="{{ '/spring/leccionA3/02-observar/01-registros/' | relative_url }}">A3.2.1 · Registros con SLF4J →</a>
</div>
