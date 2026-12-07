---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "A1.2 · Probar con Spring"
search_title: "Spring · A1.2 · Probar con Spring"
search_description: "Probar cada capa con Spring: el contexto, la web y JPA."
permalink: /spring/leccionA1/02-probar-con-spring/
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

# A1.2 · Probar con Spring

<div class="cla-badges"><span class="cla-badge">Lección A1 · sublección 2 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">3 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Probar cada capa con Spring: el contexto, la web y JPA.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }}">A1-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/01-el-contexto-en-las-pruebas/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>El contexto de Spring en las pruebas</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/02-webmvctest-y-mockitobean/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>`@WebMvcTest` y `@MockitoBean`</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/03-datajpatest/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>`@DataJpaTest`</strong><em>30 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Pruebas por capa</strong><em>25 min</em></a>
</div>

En total, unos 105 minutos: 3 sesiónes de 55 minutos.

## Práctica breve · Pruebas por capa
{: #practica-breve }

Completa los TODO 4 y 5.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-2-practica-1" data-grupo="spring-A1-2-practica"><span><code>JuegoControllerWebTest</code> pasa las tres pruebas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-practica-2" data-grupo="spring-A1-2-practica"><span><code>JuegoJpaRepositoryTest</code> pasa las dos pruebas.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest='JuegoControllerWebTest,JuegoJpaRepositoryTest'
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-2-cierre-1" data-grupo="spring-A1-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-cierre-2" data-grupo="spring-A1-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-cierre-3" data-grupo="spring-A1-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/02-probar-el-404-y-el-409/' | relative_url }}">← A1.1.2 · Probar el 404 y el 409</a>
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/01-el-contexto-en-las-pruebas/' | relative_url }}">A1.2.1 · El contexto de Spring en las pruebas →</a>
</div>
