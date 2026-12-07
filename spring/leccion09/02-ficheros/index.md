---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "09.2 · Ficheros"
search_title: "Spring · 09.2 · Ficheros"
search_description: "Guardar los juegos en CSV, JSON y XML reutilizando el repositorio de ficheros."
permalink: /spring/leccion09/02-ficheros/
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

# 09.2 · Ficheros

<div class="cla-badges"><span class="cla-badge">Lección 09 · sublección 2 de 5</span><span class="cla-badge">4 niveles</span><span class="cla-badge">4 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Guardar los juegos en CSV, JSON y XML reutilizando el repositorio de ficheros.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }}">09-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion09/02-ficheros/01-abstractfilerepository-dentro-de-spring/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>`AbstractFileRepository` dentro de Spring</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion09/02-ficheros/02-csv-con-commons-csv/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>CSV con Apache Commons CSV</strong><em>50 min</em></a>
  <a href="{{ '/spring/leccion09/02-ficheros/03-json-con-jackson-3/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>JSON con Jackson 3</strong><em>50 min</em></a>
  <a href="{{ '/spring/leccion09/02-ficheros/04-xml-con-jackson-xml/' | relative_url }}"><span aria-hidden="true">2.4</span><strong>XML con Jackson XML</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Tres ficheros</strong><em>30 min</em></a>
</div>

En total, unos 180 minutos: 4 sesiónes de 55 minutos.

## Práctica breve · Tres ficheros
{: #practica-breve }

Completa los TODO 3 a 12.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-2-practica-1" data-grupo="spring-09-2-practica"><span><code>ComprobarCsv</code> da 11 / 11.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-practica-2" data-grupo="spring-09-2-practica"><span><code>ComprobarJson</code> da 11 / 11.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-practica-3" data-grupo="spring-09-2-practica"><span><code>ComprobarXml</code> da 11 / 11.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-practica-4" data-grupo="spring-09-2-practica"><span>Los juegos sobreviven al reinicio con los tres perfiles.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarCsv+ComprobarJson+ComprobarXml
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-2-cierre-1" data-grupo="spring-09-2-cierre"><span>He completado los 4 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-cierre-2" data-grupo="spring-09-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-cierre-3" data-grupo="spring-09-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/03-dto-validacion-y-mappers-static/' | relative_url }}">← 09.1.3 · DTO, validación y mappers static</a>
  <a href="{{ '/spring/leccion09/02-ficheros/01-abstractfilerepository-dentro-de-spring/' | relative_url }}">09.2.1 · <code>AbstractFileRepository</code> dentro de Spring →</a>
</div>
