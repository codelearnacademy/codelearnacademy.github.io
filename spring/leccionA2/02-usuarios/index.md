---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "A2.2 · Usuarios"
search_title: "Spring · A2.2 · Usuarios"
search_description: "Guardar los usuarios con su hash BCrypt y cargarlos para Spring Security."
permalink: /spring/leccionA2/02-usuarios/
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

# A2.2 · Usuarios

<div class="cla-badges"><span class="cla-badge">Lección A2 · sublección 2 de 3</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Guardar los usuarios con su hash BCrypt y cargarlos para Spring Security.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }}">A2-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA2/02-usuarios/01-claves-con-bcrypt/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>Claves con BCrypt</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccionA2/02-usuarios/02-usuarios-en-la-base-de-datos/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>Usuarios en la base de datos</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Usuarios en la base de datos</strong><em>20 min</em></a>
</div>

En total, unos 70 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Usuarios en la base de datos
{: #practica-breve }

Completa los TODO 4 y 5.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-2-practica-1" data-grupo="spring-A2-2-practica"><span>La tabla <code>usuarios</code> tiene a admin y a ana con un hash que empieza por <code>$2</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-practica-2" data-grupo="spring-A2-2-practica"><span><code>loadUserByUsername</code> devuelve el usuario con su rol.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-2-cierre-1" data-grupo="spring-A2-2-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-cierre-2" data-grupo="spring-A2-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-cierre-3" data-grupo="spring-A2-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/01-conceptos/02-spring-security-por-defecto/' | relative_url }}">← A2.1.2 · Spring Security por defecto</a>
  <a href="{{ '/spring/leccionA2/02-usuarios/01-claves-con-bcrypt/' | relative_url }}">A2.2.1 · Claves con BCrypt →</a>
</div>
