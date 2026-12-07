---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "09.3 · JDBC"
search_title: "Spring · 09.3 · JDBC"
search_description: "Guardar los juegos en una tabla de SQLite escribiendo el SQL con JdbcClient."
permalink: /spring/leccion09/03-jdbc/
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

# 09.3 · JDBC

<div class="cla-badges"><span class="cla-badge">Lección 09 · sublección 3 de 5</span><span class="cla-badge">4 niveles</span><span class="cla-badge">3 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Guardar los juegos en una tabla de SQLite escribiendo el SQL con `JdbcClient`.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }}">09-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion09/03-jdbc/01-la-tabla-y-los-scripts-sql/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>La tabla y los scripts SQL</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion09/03-jdbc/02-consultar-con-jdbcclient/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Consultar con `JdbcClient`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion09/03-jdbc/03-insertar-cambiar-y-borrar-con-returning/' | relative_url }}"><span aria-hidden="true">3.3</span><strong>Insertar, cambiar y borrar con `RETURNING`</strong><em>50 min</em></a>
  <a href="{{ '/spring/leccion09/03-jdbc/04-ids-y-precios-en-sqlite/' | relative_url }}"><span aria-hidden="true">3.4</span><strong>Ids y precios en SQLite</strong><em>20 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Repositorio JDBC</strong><em>25 min</em></a>
</div>

En total, unos 140 minutos: 3 sesiónes de 55 minutos.

## Práctica breve · Repositorio JDBC
{: #practica-breve }

Completa los TODO 13 a 15.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-3-practica-1" data-grupo="spring-09-3-practica"><span><code>ComprobarJdbc</code> da 11 / 11.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-practica-2" data-grupo="spring-09-3-practica"><span>Con el perfil <code>jdbc</code>, los juegos siguen tras reiniciar.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-practica-3" data-grupo="spring-09-3-practica"><span>He comprobado que SQLite no reutiliza el id 4.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarJdbc
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 09 · almacenamiento jdbc ===
[ OK ]   GET /api/juegos con el almacenamiento vacío devuelve 200 y []
[ OK ]   POST crea el juego: 201, cabecera Location y título en el cuerpo
[ OK ]   El juego creado se ha guardado de verdad en el almacenamiento
…
[ OK ]   DELETE devuelve 204 y después el juego ya no existe
PRUEBAS SUPERADAS: 11 / 11
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-3-cierre-1" data-grupo="spring-09-3-cierre"><span>He completado los 4 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-cierre-2" data-grupo="spring-09-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-cierre-3" data-grupo="spring-09-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/02-ficheros/04-xml-con-jackson-xml/' | relative_url }}">← 09.2.4 · XML con Jackson XML</a>
  <a href="{{ '/spring/leccion09/03-jdbc/01-la-tabla-y-los-scripts-sql/' | relative_url }}">09.3.1 · La tabla y los scripts SQL →</a>
</div>
