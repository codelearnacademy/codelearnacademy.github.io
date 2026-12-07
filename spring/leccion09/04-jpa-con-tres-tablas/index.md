---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "09.4 · JPA con tres tablas"
search_title: "Spring · 09.4 · JPA con tres tablas"
search_description: "Mapear tres tablas relacionadas con JPA y cumplir el contrato con Spring Data."
permalink: /spring/leccion09/04-jpa-con-tres-tablas/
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

# 09.4 · JPA con tres tablas

<div class="cla-badges"><span class="cla-badge">Lección 09 · sublección 4 de 5</span><span class="cla-badge">4 niveles</span><span class="cla-badge">5 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Mapear tres tablas relacionadas con JPA y cumplir el contrato con Spring Data.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }}">09-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/01-tres-tablas-y-sus-claves-ajenas/' | relative_url }}"><span aria-hidden="true">4.1</span><strong>Tres tablas y sus claves ajenas</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/02-entidades-y-relaciones/' | relative_url }}"><span aria-hidden="true">4.2</span><strong>Entidades y relaciones</strong><em>45 min</em></a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/03-repositorios-de-spring-data/' | relative_url }}"><span aria-hidden="true">4.3</span><strong>Repositorios de Spring Data y consultas derivadas</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/04-tu-repositorio-jpa-y-las-transacciones/' | relative_url }}"><span aria-hidden="true">4.4</span><strong>Tu repositorio JPA y las transacciones</strong><em>50 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Repositorio JPA</strong><em>30 min</em></a>
</div>

En total, unos 175 minutos: 5 sesiónes de 55 minutos.

## Práctica breve · Repositorio JPA
{: #practica-breve }

Completa los TODO 16 a 19.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-4-practica-1" data-grupo="spring-09-4-practica"><span><code>ComprobarJpa</code> da 16 / 16.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-practica-2" data-grupo="spring-09-4-practica"><span>La desarrolladora no se repite al cambiar dos veces un juego.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-practica-3" data-grupo="spring-09-4-practica"><span>Borrar un juego borra sus reseñas.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-4-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarJpa
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 09 · almacenamiento jpa ===
[ OK ]   GET /api/juegos con el almacenamiento vacío devuelve 200 y []
[ OK ]   POST crea el juego: 201, cabecera Location y título en el cuerpo
[ OK ]   El juego creado se ha guardado de verdad en el almacenamiento
…
[ OK ]   DELETE devuelve 204 y después el juego ya no existe
PRUEBAS SUPERADAS: 16 / 16
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-4-cierre-1" data-grupo="spring-09-4-cierre"><span>He completado los 4 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-cierre-2" data-grupo="spring-09-4-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-cierre-3" data-grupo="spring-09-4-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-4-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/03-jdbc/04-ids-y-precios-en-sqlite/' | relative_url }}">← 09.3.4 · Ids y precios en SQLite</a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/01-tres-tablas-y-sus-claves-ajenas/' | relative_url }}">09.4.1 · Tres tablas y sus claves ajenas →</a>
</div>
