---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "06.3 · Validar"
search_title: "Spring · 06.3 · Validar"
search_description: "Rechazar con un 400 los datos que no cumplen las reglas, tanto en el cuerpo como en la ruta y la consulta."
permalink: /spring/leccion06/03-validar/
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

# 06.3 · Validar

<div class="cla-badges"><span class="cla-badge">Lección 06 · sublección 3 de 3</span><span class="cla-badge">4 niveles</span><span class="cla-badge">4 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Rechazar con un 400 los datos que no cumplen las reglas, tanto en el cuerpo como en la ruta y la consulta.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/06-juegos-inicio.zip' | relative_url }}">06-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion06/03-validar/01-valid-y-anotaciones/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>`@Valid` y anotaciones de validación</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion06/03-validar/02-expresiones-regulares-con-pattern/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Expresiones regulares con `@Pattern`</strong><em>35 min</em></a>
  <a href="{{ '/spring/leccion06/03-validar/03-validar-ruta-y-consulta/' | relative_url }}"><span aria-hidden="true">3.3</span><strong>`@Positive`, `@Min` y `@Max` en ruta y consulta</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion06/03-validar/04-que-devuelve-un-400/' | relative_url }}"><span aria-hidden="true">3.4</span><strong>Qué devuelve un 400</strong><em>20 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Crear y validar juegos completo</strong><em>20 min</em></a>
</div>

En total, unos 135 minutos: 4 sesiónes de 55 minutos.

## Práctica breve · Crear y validar juegos completo
{: #practica-breve }

Completa los TODO 4, 5 y 6 y deja el comprobador en 8 / 8.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-3-practica-1" data-grupo="spring-06-3-practica"><span>El POST con título vacío y precio negativo responde 400.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-practica-2" data-grupo="spring-06-3-practica"><span>El POST con «puzle» responde 400.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-practica-3" data-grupo="spring-06-3-practica"><span><code>GET /api/juegos/-5</code> y <code>?limite=0</code> responden 400.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-practica-4" data-grupo="spring-06-3-practica"><span>El comprobador da 8 / 8.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarLeccion06
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 06 · Crear y validar ===
[ OK ]   POST /api/juegos responde 201 con la cabecera Location (TODO 1 y 3)
[ OK ]   El cuerpo del 201 trae el juego con id 4 y sus datos (TODO 2)
[ OK ]   GET de la URL de Location devuelve el juego creado
[ OK ]   POST con título vacío y precio negativo responde 400 (TODO 6)
[ OK ]   POST con el género «puzle» (en minúscula) responde 400 (TODO 4)
[ OK ]   GET /api/juegos/-5 responde 400: el id tiene que ser positivo (TODO 5)
[ OK ]   GET /api/juegos?limite=2 devuelve solo dos juegos
[ OK ]   GET /api/juegos?limite=0 y ?limite=51 responden 400
PRUEBAS SUPERADAS: 8 / 8
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-3-cierre-1" data-grupo="spring-06-3-cierre"><span>He completado los 4 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-cierre-2" data-grupo="spring-06-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-cierre-3" data-grupo="spring-06-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/02-responder-bien/03-201-y-location/' | relative_url }}">← 06.2.3 · 201 Created y <code>Location</code></a>
  <a href="{{ '/spring/leccion06/03-validar/01-valid-y-anotaciones/' | relative_url }}">06.3.1 · <code>@Valid</code> y anotaciones de validación →</a>
</div>
