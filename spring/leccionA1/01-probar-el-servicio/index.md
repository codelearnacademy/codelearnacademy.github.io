---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "A1.1 · Probar el servicio"
search_title: "Spring · A1.1 · Probar el servicio"
search_description: "Probar las reglas del servicio sin Spring, con un repositorio falso."
permalink: /spring/leccionA1/01-probar-el-servicio/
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

# A1.1 · Probar el servicio

<div class="cla-badges"><span class="cla-badge">Lección A1 · sublección 1 de 3</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Probar las reglas del servicio sin Spring, con un repositorio falso.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }}">A1-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/01-prueba-unitaria-con-repositorio-falso/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>Prueba unitaria con un repositorio falso</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/02-probar-el-404-y-el-409/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>Probar el 404 y el 409</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Pruebas unitarias</strong><em>20 min</em></a>
</div>

En total, unos 70 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Pruebas unitarias
{: #practica-breve }

Completa los TODO 1 a 3 de `JuegoServicioTest`.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-1-practica-1" data-grupo="spring-A1-1-practica"><span><code>mvn test -Dtest=JuegoServicioTest</code> pasa las cinco pruebas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-practica-2" data-grupo="spring-A1-1-practica"><span>He leído <code>RepositorioFalso</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-practica-3" data-grupo="spring-A1-1-practica"><span>Sé qué es preparar, actuar y comprobar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=JuegoServicioTest
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-1-cierre-1" data-grupo="spring-A1-1-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-cierre-2" data-grupo="spring-A1-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-cierre-3" data-grupo="spring-A1-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/' | relative_url }}">← Lección A1</a>
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/01-prueba-unitaria-con-repositorio-falso/' | relative_url }}">A1.1.1 · Prueba unitaria con un repositorio falso →</a>
</div>
