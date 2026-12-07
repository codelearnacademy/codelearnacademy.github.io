---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "A2.1 · Conceptos"
search_title: "Spring · A2.1 · Conceptos"
search_description: "Separar autenticación y autorización y ver qué hace Spring Security por defecto."
permalink: /spring/leccionA2/01-conceptos/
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

# A2.1 · Conceptos

<div class="cla-badges"><span class="cla-badge">Lección A2 · sublección 1 de 3</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Separar autenticación y autorización y ver qué hace Spring Security por defecto.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }}">A2-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA2/01-conceptos/01-autenticacion-y-autorizacion/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>Autenticación y autorización</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccionA2/01-conceptos/02-spring-security-por-defecto/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>Spring Security por defecto</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Seguridad por defecto</strong><em>15 min</em></a>
</div>

En total, unos 60 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Seguridad por defecto
{: #practica-breve }

Añade el starter (ya está en el `pom.xml`), completa el TODO 1 y observa la API.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-1-practica-1" data-grupo="spring-A2-1-practica"><span>La aplicación arranca tras el TODO 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-practica-2" data-grupo="spring-A2-1-practica"><span>He anotado qué responde <code>GET /api/juegos</code> sin credenciales antes de configurar nada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-practica-3" data-grupo="spring-A2-1-practica"><span>Sé explicar 401 y 403.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-1-cierre-1" data-grupo="spring-A2-1-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-cierre-2" data-grupo="spring-A2-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-cierre-3" data-grupo="spring-A2-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/' | relative_url }}">← Lección A2</a>
  <a href="{{ '/spring/leccionA2/01-conceptos/01-autenticacion-y-autorizacion/' | relative_url }}">A2.1.1 · Autenticación y autorización →</a>
</div>
