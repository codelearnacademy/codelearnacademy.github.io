---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "02.1 · Spring con Maven"
search_title: "Spring · 02.1 · Spring con Maven"
search_description: "Meter Spring en el proyecto con Maven y pedirle al contenedor el catálogo ya montado."
permalink: /spring/leccion02/01-spring-con-maven/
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

# 02.1 · Spring con Maven

<div class="cla-badges"><span class="cla-badge">Lección 02 · sublección 1 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Meter Spring en el proyecto con Maven y pedirle al contenedor el catálogo ya montado.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion02/01-spring-con-maven/01-que-es-spring-y-su-ecosistema/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>Qué es Spring y su ecosistema</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion02/01-spring-con-maven/02-spring-context-y-dependencias-transitivas/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>`spring-context` y dependencias transitivas</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion02/01-spring-con-maven/03-pedir-objetos-al-applicationcontext/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>Pedir objetos al `ApplicationContext`</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Arrancar el contenedor</strong><em>15 min</em></a>
</div>

En total, unos 85 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Arrancar el contenedor
{: #practica-breve }

Descarga el proyecto de inicio, completa los TODO 1, 2 y 4 (son anotaciones y un método) y ejecuta el programa.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-1-practica-1" data-grupo="spring-02-1-practica"><span>He ejecutado <code>mvn dependency:tree</code> y he localizado <code>spring-core</code> y <code>spring-beans</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-practica-2" data-grupo="spring-02-1-practica"><span>He completado los TODO 1, 2 y 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-practica-3" data-grupo="spring-02-1-practica"><span><code>mvn compile exec:java</code> muestra los avisos del catálogo.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-1-cierre-1" data-grupo="spring-02-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-cierre-2" data-grupo="spring-02-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-cierre-3" data-grupo="spring-02-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/' | relative_url }}">← Lección 02</a>
  <a href="{{ '/spring/leccion02/01-spring-con-maven/01-que-es-spring-y-su-ecosistema/' | relative_url }}">02.1.1 · Qué es Spring y su ecosistema →</a>
</div>
