---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "09.1 · Capas, perfiles y mappers"
search_title: "Spring · 09.1 · Capas, perfiles y mappers"
search_description: "Ver cómo el perfil elige el repositorio y cómo los mappers static traducen entre capas."
permalink: /spring/leccion09/01-capas-perfiles-y-mappers/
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

# 09.1 · Capas, perfiles y mappers

<div class="cla-badges"><span class="cla-badge">Lección 09 · sublección 1 de 5</span><span class="cla-badge">3 niveles</span><span class="cla-badge">3 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Ver cómo el perfil elige el repositorio y cómo los mappers static traducen entre capas.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }}">09-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/01-un-contrato-seis-almacenamientos/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>Un contrato, seis almacenamientos</strong><em>40 min</em></a>
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/02-irepository-e-ijuegorepository/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>`IRepository` e `IJuegoRepository`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/03-dto-validacion-y-mappers-static/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>DTO, validación y mappers static</strong><em>35 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Partida y mappers</strong><em>20 min</em></a>
</div>

En total, unos 120 minutos: 3 sesiónes de 55 minutos.

## Práctica breve · Partida y mappers
{: #practica-breve }

Arranca con `memoria` y completa los TODO 1 y 2 de `ResenaMapper`.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-1-practica-1" data-grupo="spring-09-1-practica"><span><code>mvn test -Dtest=ComprobarMemoria</code> da 11 / 11 desde el principio.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-practica-2" data-grupo="spring-09-1-practica"><span>He completado los TODO 1 y 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-practica-3" data-grupo="spring-09-1-practica"><span><code>mvn test -Dtest=ComprobarMappers</code> da 5 / 5.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarMappers
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-1-cierre-1" data-grupo="spring-09-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-cierre-2" data-grupo="spring-09-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-cierre-3" data-grupo="spring-09-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/' | relative_url }}">← Lección 09</a>
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/01-un-contrato-seis-almacenamientos/' | relative_url }}">09.1.1 · Un contrato, seis almacenamientos →</a>
</div>
