---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "A3.1 · Configuración externa"
search_title: "Spring · A3.1 · Configuración externa"
search_description: "Sacar la configuración y las claves del código."
permalink: /spring/leccionA3/01-configuracion-externa/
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

# A3.1 · Configuración externa

<div class="cla-badges"><span class="cla-badge">Lección A3 · sublección 1 de 4</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Sacar la configuración y las claves del código.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }}">A3-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/01-de-donde-sale-la-configuracion/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>De dónde sale la configuración</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/02-variables-de-entorno-y-secretos/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>Variables de entorno y secretos</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/03-configurationproperties/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>`@ConfigurationProperties`</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Claves fuera del código</strong><em>20 min</em></a>
</div>

En total, unos 90 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Claves fuera del código
{: #practica-breve }

Completa los TODO 1 y 2.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-1-practica-1" data-grupo="spring-A3-1-practica"><span>La aplicación arranca con <code>UsuariosProperties</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-practica-2" data-grupo="spring-A3-1-practica"><span>Con <code>PIXELPLAY_ADMIN_CLAVE=otra mvn spring-boot:run</code>, admin entra con <code>otra</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-1-cierre-1" data-grupo="spring-A3-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-cierre-2" data-grupo="spring-A3-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-cierre-3" data-grupo="spring-A3-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/' | relative_url }}">← Lección A3</a>
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/01-de-donde-sale-la-configuracion/' | relative_url }}">A3.1.1 · De dónde sale la configuración →</a>
</div>
