---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "07.3 · Errores del cliente y reglas"
search_title: "Spring · 07.3 · Errores del cliente y reglas"
search_description: "Reconocer los 405 y 415 que genera Spring y aplicar una regla propia con 409."
permalink: /spring/leccion07/03-errores-del-cliente-y-reglas/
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

# 07.3 · Errores del cliente y reglas

<div class="cla-badges"><span class="cla-badge">Lección 07 · sublección 3 de 3</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Reconocer los 405 y 415 que genera Spring y aplicar una regla propia con 409.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/07-juegos-inicio.zip' | relative_url }}">07-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/01-405-y-415/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>405 y 415</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/02-409-conflict/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>409: una regla de la plataforma</strong><em>30 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · CRUD y errores completo</strong><em>15 min</em></a>
</div>

En total, unos 65 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · CRUD y errores completo
{: #practica-breve }

Completa el TODO 6 y deja el comprobador en 8 / 8.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-3-practica-1" data-grupo="spring-07-3-practica"><span>Un POST con un título repetido responde 409.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-practica-2" data-grupo="spring-07-3-practica"><span><code>POST</code> con <code>text/plain</code> responde 415.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-practica-3" data-grupo="spring-07-3-practica"><span><code>DELETE /api/juegos</code> responde 405.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-practica-4" data-grupo="spring-07-3-practica"><span>El comprobador da 8 / 8.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarLeccion07
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 07 · Modificar, borrar y errores ===
[ OK ]   PUT /api/juegos/2 sustituye el juego entero (TODO 1)
[ OK ]   PATCH con solo el precio cambia el precio y deja el género (TODO 2)
[ OK ]   GET de un juego que no existe responde 404 con ProblemDetail (TODO 4)
[ OK ]   Un 400 de validación lista cada campo que ha fallado (TODO 5)
[ OK ]   POST con un título que ya existe (sin mirar mayúsculas) responde 409 (TODO 6)
[ OK ]   POST con Content-Type text/plain responde 415
[ OK ]   DELETE /api/juegos (la colección entera) responde 405
[ OK ]   DELETE /api/juegos/3 responde 204 y después el juego ya no existe (TODO 3)
PRUEBAS SUPERADAS: 8 / 8
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-3-cierre-1" data-grupo="spring-07-3-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-cierre-2" data-grupo="spring-07-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-cierre-3" data-grupo="spring-07-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/02-errores-coherentes/03-el-campo-que-ha-fallado/' | relative_url }}">← 07.2.3 · El campo que ha fallado</a>
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/01-405-y-415/' | relative_url }}">07.3.1 · 405 y 415 →</a>
</div>
