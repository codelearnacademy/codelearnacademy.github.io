---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "05.2 · Consultar"
search_title: "Spring · 05.2 · Consultar"
search_description: "Escribir las consultas: un juego por su id, el 404 y el filtro por género."
permalink: /spring/leccion05/02-consultar/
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

# 05.2 · Consultar

<div class="cla-badges"><span class="cla-badge">Lección 05 · sublección 2 de 2</span><span class="cla-badge">4 niveles</span><span class="cla-badge">3 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Escribir las consultas: un juego por su id, el 404 y el filtro por género.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/05-juegos-inicio.zip' | relative_url }}">05-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion05/02-consultar/01-get-de-la-coleccion/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>GET de la colección</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion05/02-consultar/02-pathvariable-y-404/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>`@PathVariable` y el 404</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion05/02-consultar/03-requestparam/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>Filtrar con `@RequestParam`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion05/02-consultar/04-peticiones-que-no-encajan/' | relative_url }}"><span aria-hidden="true">2.4</span><strong>Peticiones que no encajan</strong><em>20 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Consultar juegos completo</strong><em>15 min</em></a>
</div>

En total, unos 110 minutos: 3 sesiónes de 55 minutos.

## Práctica breve · Consultar juegos completo
{: #practica-breve }

Completa los TODO 3, 4 y 5 y deja el comprobador en 7 / 7.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-2-practica-1" data-grupo="spring-05-2-practica"><span><code>GET /api/juegos/2</code> devuelve «Castillo de Bits».</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-practica-2" data-grupo="spring-05-2-practica"><span><code>GET /api/juegos/99</code> responde 404.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-practica-3" data-grupo="spring-05-2-practica"><span><code>GET /api/juegos?genero=aventura</code> devuelve un juego.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-practica-4" data-grupo="spring-05-2-practica"><span>El comprobador da 7 / 7.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarLeccion05
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 05 · Consultar juegos ===
[ OK ]   GET /api/juegos responde 200 con JSON (TODO 1)
[ OK ]   GET /api/juegos devuelve los tres juegos de ejemplo (TODO 2)
[ OK ]   GET /api/juegos/2 devuelve «Castillo de Bits» (TODO 3 y 4)
[ OK ]   GET /api/juegos/99 responde 404 (TODO 4)
[ OK ]   GET /api/juegos?genero=aventura devuelve solo «Castillo de Bits» (TODO 5)
[ OK ]   GET /api/juegos?genero=Deportes devuelve una lista vacía, no un error
[ OK ]   GET /api/juegos/abc responde 400: el id tiene que ser un número
PRUEBAS SUPERADAS: 7 / 7
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-2-cierre-1" data-grupo="spring-05-2-cierre"><span>He completado los 4 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-cierre-2" data-grupo="spring-05-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-cierre-3" data-grupo="spring-05-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/01-el-controlador/03-el-controlador-delega-en-el-servicio/' | relative_url }}">← 05.1.3 · El controlador delega en el servicio</a>
  <a href="{{ '/spring/leccion05/02-consultar/01-get-de-la-coleccion/' | relative_url }}">05.2.1 · GET de la colección →</a>
</div>
