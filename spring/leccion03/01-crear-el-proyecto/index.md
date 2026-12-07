---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "03.1 · Crear el proyecto"
search_title: "Spring · 03.1 · Crear el proyecto"
search_description: "Crear el proyecto juegos y entender qué trae cada parte del pom.xml."
permalink: /spring/leccion03/01-crear-el-proyecto/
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

# 03.1 · Crear el proyecto

<div class="cla-badges"><span class="cla-badge">Lección 03 · sublección 1 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Crear el proyecto `juegos` y entender qué trae cada parte del `pom.xml`.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/01-que-resuelve-spring-boot/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>Qué resuelve Spring Boot</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/02-spring-initializr/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>Crear el proyecto con Spring Initializr</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/03-pom-parent-bom-y-starters/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>El `pom.xml`: parent, BOM y starters</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Initializr y pom</strong><em>15 min</em></a>
</div>

En total, unos 85 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Initializr y pom
{: #practica-breve }

Genera el proyecto en Initializr y compáralo con el ZIP de inicio.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-1-practica-1" data-grupo="spring-03-1-practica"><span>He generado <code>juegos</code> en start.spring.io con Java 21 y Spring Web.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-practica-2" data-grupo="spring-03-1-practica"><span>He localizado el parent, el starter web y el plugin en el <code>pom.xml</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-practica-3" data-grupo="spring-03-1-practica"><span>He abierto el ZIP de inicio en el IDE y compila con <code>mvn compile</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-1-cierre-1" data-grupo="spring-03-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-cierre-2" data-grupo="spring-03-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-cierre-3" data-grupo="spring-03-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/' | relative_url }}">← Lección 03</a>
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/01-que-resuelve-spring-boot/' | relative_url }}">03.1.1 · Qué resuelve Spring Boot →</a>
</div>
