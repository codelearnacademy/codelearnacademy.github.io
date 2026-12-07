---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "A1.3 · Integración"
search_title: "Spring · A1.3 · Integración"
search_description: "Probar la aplicación entera por HTTP y conocer Testcontainers."
permalink: /spring/leccionA1/03-integracion/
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

# A1.3 · Integración

<div class="cla-badges"><span class="cla-badge">Lección A1 · sublección 3 de 3</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Probar la aplicación entera por HTTP y conocer Testcontainers.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }}">A1-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA1/03-integracion/01-pruebas-de-integracion/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>Pruebas de integración</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccionA1/03-integracion/02-testcontainers/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Testcontainers (si tienes Docker)</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Todo en verde</strong><em>20 min</em></a>
</div>

En total, unos 75 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Todo en verde
{: #practica-breve }

Completa el TODO 6 y ejecuta las cuatro clases de prueba.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-3-practica-1" data-grupo="spring-A1-3-practica"><span><code>ApiIntegracionTest</code> pasa las dos pruebas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-practica-2" data-grupo="spring-A1-3-practica"><span>Las cuatro clases están en verde.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest='JuegoServicioTest,JuegoControllerWebTest,JuegoJpaRepositoryTest,ApiIntegracionTest'
```

Resultado esperado:

```text
[INFO] Tests run: 5, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.JuegoServicioTest
[INFO] Tests run: 3, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.JuegoControllerWebTest
[INFO] Tests run: 2, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.JuegoJpaRepositoryTest
[INFO] Tests run: 2, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.ApiIntegracionTest
[INFO] BUILD SUCCESS
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-3-cierre-1" data-grupo="spring-A1-3-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-cierre-2" data-grupo="spring-A1-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-cierre-3" data-grupo="spring-A1-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/03-datajpatest/' | relative_url }}">← A1.2.3 · <code>@DataJpaTest</code></a>
  <a href="{{ '/spring/leccionA1/03-integracion/01-pruebas-de-integracion/' | relative_url }}">A1.3.1 · Pruebas de integración →</a>
</div>
