---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "07.2 · Errores coherentes"
search_title: "Spring · 07.2 · Errores coherentes"
search_description: "Convertir todas las excepciones en ProblemDetail desde una sola clase."
permalink: /spring/leccion07/02-errores-coherentes/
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

# 07.2 · Errores coherentes

<div class="cla-badges"><span class="cla-badge">Lección 07 · sublección 2 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">3 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Convertir todas las excepciones en ProblemDetail desde una sola clase.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/07-juegos-inicio.zip' | relative_url }}">07-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion07/02-errores-coherentes/01-tres-formas-de-un-404/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>Tres formas de producir un 404</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion07/02-errores-coherentes/02-restcontrolleradvice-y-problemdetail/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>`@RestControllerAdvice` y ProblemDetail</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion07/02-errores-coherentes/03-el-campo-que-ha-fallado/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>El campo que ha fallado</strong><em>30 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · ErroresRest</strong><em>15 min</em></a>
</div>

En total, unos 95 minutos: 3 sesiónes de 55 minutos.

## Práctica breve · ErroresRest
{: #practica-breve }

Completa los TODO 4 y 5.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-2-practica-1" data-grupo="spring-07-2-practica"><span><code>GET /api/juegos/99</code> responde 404 con <code>application/problem+json</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-practica-2" data-grupo="spring-07-2-practica"><span>Un 400 de validación trae la lista <code>errores</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-practica-3" data-grupo="spring-07-2-practica"><span>He comparado el 400 de la lección 06 con el de ahora.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarLeccion07
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-2-cierre-1" data-grupo="spring-07-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-cierre-2" data-grupo="spring-07-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-cierre-3" data-grupo="spring-07-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/03-delete-y-204/' | relative_url }}">← 07.1.3 · DELETE y 204</a>
  <a href="{{ '/spring/leccion07/02-errores-coherentes/01-tres-formas-de-un-404/' | relative_url }}">07.2.1 · Tres formas de producir un 404 →</a>
</div>
