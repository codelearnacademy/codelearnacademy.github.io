---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Persistencia: ficheros, JDBC y JPA"
search_title: "Spring · Lección 09 · Persistencia: ficheros, JDBC y JPA"
search_description: "Hasta ahora los juegos vivían en memoria y desaparecían al reiniciar. En esta lección el mismo servicio REST los guarda de seis formas: memoria, CSV, JSON, XML, JDBC con una tabla y JPA con tres tabla"
description: "Separar responsabilidades en capas y elegir la implementación del repositorio con perfiles."
permalink: /spring/leccion09/
lessons:
  - id: que-vas-a-conseguir
    title: "Qué vas a conseguir"
  - id: mapa-visual
    title: "Mapa visual"
  - id: sublecciones
    title: "Sublecciones"
  - id: practica-guiada
    title: "Práctica guiada"
  - id: mision-para-casa
    title: "Misión para casa"
  - id: autoevaluacion
    title: "Autoevaluación"
  - id: que-debes-recordar
    title: "Qué debes recordar"
  - id: palabras-clave
    title: "Palabras clave"
---

<section class="cla-lesson-overview" markdown="0">
  <div class="cla-lesson-kicker">Lección 09 · Plataforma PIXEL PLAY · el mismo servicio, seis almacenamientos</div>
  <h1 id="persistencia-ficheros-jdbc-y-jpa">Persistencia: ficheros, JDBC y JPA</h1>
  <p class="cla-lesson-intro">Hasta ahora los juegos vivían en memoria y desaparecían al reiniciar. En esta lección el mismo servicio REST los guarda de seis formas: memoria, CSV, JSON, XML, JDBC con una tabla y JPA con tres tablas relacionadas. El controlador y el servicio no cambian: el perfil activo elige el repositorio y un mapper static traduce en cada frontera.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>18 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>5 sublecciones</strong><span>18 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test</span></div>
    <div class="cla-lesson-stat"><strong>60 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Separar responsabilidades en capas y elegir la implementación del repositorio con perfiles.
2. Validar la entrada y traducir entre capas con mappers static.
3. Guardar en CSV, JSON y XML reutilizando el repositorio de ficheros de la ruta de ficheros.
4. Escribir SQL con `JdbcClient` y `RETURNING` sobre SQLite.
5. Mapear tres tablas relacionadas con JPA y Spring Data, y elegir un almacenamiento justificándolo.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas las lecciones 05 a 08 terminadas y la ruta de ficheros (CodeLearn) como referencia. Entregas la práctica guiada <em>Seis almacenamientos</em> y la misión para casa <em>Fecha de lanzamiento</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/mapa.svg' | relative_url }}" alt="Mapa de la lección 09: un camino con 18 niveles en orden, agrupados por colores en 5 sublecciones: 09.1 Capas, perfiles y mappers, con Un contrato, seis almacenamientos, IRepository e IJuegoRepository, DTO, validación y mappers static; 09.2 Ficheros, con AbstractFileRepository dentro de Spring, CSV con Apache Commons CSV, JSON con Jackson 3, XML con Jackson XML; 09.3 JDBC, con La tabla y los scripts SQL, Consultar con JdbcClient, Insertar, cambiar y borrar con RETURNING, Ids y precios en SQLite; 09.4 JPA con tres tablas, con Tres tablas y sus claves ajenas, Entidades y relaciones, Repositorios de Spring Data y consultas derivadas, Tu repositorio JPA y las transacciones; 09.5 Comparar y elegir, con Reseñas de un juego, Comparar los seis almacenamientos, Elegir y justificar. Al final, la práctica Seis almacenamientos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 09: un camino con 18 niveles en orden, agrupados por colores en 5 sublecciones: 09.1 Capas, perfiles y mappers, con Un contrato, seis almacenamientos, IRepository e IJuegoRepository, DTO, validación y mappers static; 09.2 Ficheros, con AbstractFileRepository dentro de Spring, CSV con Apache Commons CSV, JSON con Jackson 3, XML con Jackson XML; 09.3 JDBC, con La tabla y los scripts SQL, Consultar con JdbcClient, Insertar, cambiar y borrar con RETURNING, Ids y precios en SQLite; 09.4 JPA con tres tablas, con Tres tablas y sus claves ajenas, Entidades y relaciones, Repositorios de Spring Data y consultas derivadas, Tu repositorio JPA y las transacciones; 09.5 Comparar y elegir, con Reseñas de un juego, Comparar los seis almacenamientos, Elegir y justificar. Al final, la práctica Seis almacenamientos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Capas y perfiles</strong><p>En la 09.1 ves que el servicio solo conoce <code>IJuegoRepository</code> y que el perfil elige la clase.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Ficheros y bases de datos</strong><p>En la 09.2, 09.3 y 09.4 escribes los repositorios CSV, JSON, XML, JDBC y JPA.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comparar</strong><p>En la 09.5 comparas los seis y eliges uno para cada caso.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> cambiar de almacenamiento es cambiar de perfil: la API no se entera.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Capas, perfiles y mappers</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/01-un-contrato-seis-almacenamientos/' | relative_url }}">Nivel 1.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:72.7%"></span></div><small>40 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Capas, perfiles y mappers</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/02-irepository-e-ijuegorepository/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span></div><small>25 = 25 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Capas, perfiles y mappers</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/03-dto-validacion-y-mappers-static/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/#practica-breve' | relative_url }}">Práctica 09.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:63.6%"></span><span style="--w:36.4%"></span></div><small>35 + 20 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Ficheros</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/02-ficheros/01-abstractfilerepository-dentro-de-spring/' | relative_url }}">Nivel 2.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span></div><small>25 = 25 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Ficheros</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/02-ficheros/02-csv-con-commons-csv/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:90.9%"></span></div><small>50 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 6</span><strong>Ficheros</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/02-ficheros/03-json-con-jackson-3/' | relative_url }}">Nivel 2.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:90.9%"></span></div><small>50 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 7</span><strong>Ficheros</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/02-ficheros/04-xml-con-jackson-xml/' | relative_url }}">Nivel 2.4</a><a class="cla-plan-chip" href="{{ '/spring/leccion09/02-ficheros/#practica-breve' | relative_url }}">Práctica 09.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 8</span><strong>JDBC</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/03-jdbc/01-la-tabla-y-los-scripts-sql/' | relative_url }}">Nivel 3.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion09/03-jdbc/02-consultar-con-jdbcclient/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 9</span><strong>JDBC</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/03-jdbc/03-insertar-cambiar-y-borrar-con-returning/' | relative_url }}">Nivel 3.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:90.9%"></span></div><small>50 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 10</span><strong>JDBC</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/03-jdbc/04-ids-y-precios-en-sqlite/' | relative_url }}">Nivel 3.4</a><a class="cla-plan-chip" href="{{ '/spring/leccion09/03-jdbc/#practica-breve' | relative_url }}">Práctica 09.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 11</span><strong>JPA con tres tablas</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/01-tres-tablas-y-sus-claves-ajenas/' | relative_url }}">Nivel 4.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span></div><small>25 = 25 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 12</span><strong>JPA con tres tablas</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/02-entidades-y-relaciones/' | relative_url }}">Nivel 4.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:81.8%"></span></div><small>45 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 13</span><strong>JPA con tres tablas</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/03-repositorios-de-spring-data/' | relative_url }}">Nivel 4.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span></div><small>25 = 25 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 14</span><strong>JPA con tres tablas</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/04-tu-repositorio-jpa-y-las-transacciones/' | relative_url }}">Nivel 4.4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:90.9%"></span></div><small>50 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 15</span><strong>JPA con tres tablas · Comparar y elegir</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/#practica-breve' | relative_url }}">Práctica 09.4</a><a class="cla-plan-chip" href="{{ '/spring/leccion09/05-comparar-y-elegir/01-resenas-de-un-juego/' | relative_url }}">Nivel 5.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 16</span><strong>Comparar y elegir</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/05-comparar-y-elegir/02-comparar-los-seis-almacenamientos/' | relative_url }}">Nivel 5.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:72.7%"></span></div><small>40 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 17</span><strong>Comparar y elegir</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/05-comparar-y-elegir/03-elegir-y-justificar/' | relative_url }}">Nivel 5.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion09/05-comparar-y-elegir/#practica-breve' | relative_url }}">Práctica 09.5</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 18</span><strong>Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion09/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccion09/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>15 + 20 = 35 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/' | relative_url }}"><span aria-hidden="true">09.1</span><strong>Capas, perfiles y mappers</strong><em>3 niveles · 3 sesiónes</em></a>
  <a href="{{ '/spring/leccion09/02-ficheros/' | relative_url }}"><span aria-hidden="true">09.2</span><strong>Ficheros</strong><em>4 niveles · 4 sesiónes</em></a>
  <a href="{{ '/spring/leccion09/03-jdbc/' | relative_url }}"><span aria-hidden="true">09.3</span><strong>JDBC</strong><em>4 niveles · 3 sesiónes</em></a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/' | relative_url }}"><span aria-hidden="true">09.4</span><strong>JPA con tres tablas</strong><em>4 niveles · 5 sesiónes</em></a>
  <a href="{{ '/spring/leccion09/05-comparar-y-elegir/' | relative_url }}"><span aria-hidden="true">09.5</span><strong>Comparar y elegir</strong><em>3 niveles · 3 sesiónes</em></a>
</div>

## Práctica guiada · Seis almacenamientos
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test</span></div>

El proyecto funciona desde el primer minuto con el perfil `memoria`. Los otros cinco perfiles se activan a medida que completas sus huecos (TODO 1 a 19). Cada sublección dice qué TODO toca y qué comprobador lo mira.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/practica.svg' | relative_url }}" alt="Esquema de la práctica Seis almacenamientos: tu proyecto, 09-juegos-inicio, después comprobador, mvn test, después seis perfiles, memoria · csv · json. Objetivo: Los 7 comprobadores en verde." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Seis almacenamientos: tu proyecto, 09-juegos-inicio, después comprobador, mvn test, después seis perfiles, memoria · csv · json. Objetivo: Los 7 comprobadores en verde.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>09-juegos-inicio.zip</code> y completas 19 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>mvn test</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (09-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-entrega-1" data-grupo="spring-09-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-entrega-2" data-grupo="spring-09-entrega"><span>La salida de <code>mvn test</code> con los siete comprobadores.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-entrega-3" data-grupo="spring-09-entrega"><span>Tu cuaderno de predicciones de los niveles 09.2.2, 09.3.3 y 09.4.4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-entrega-4" data-grupo="spring-09-entrega"><span>Tu recomendación de almacenamiento en el README (nivel 09.5.3).</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Fecha de lanzamiento
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">60 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Añade el campo `LocalDate fechaLanzamiento` en todas las capas. Antes de empezar, apunta qué archivos crees que vas a tocar; al terminar, compara.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-casa-1" data-grupo="spring-09-casa"><span>He añadido el campo a <code>JuegoRequest</code>, <code>JuegoResponse</code>, <code>Juego</code> y <code>JuegoMapper</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-casa-2" data-grupo="spring-09-casa"><span>Funciona con <code>csv</code>: columna nueva en <code>CABECERA</code>, en <code>JuegoCsvMapper</code> y en <code>data/juegos.csv</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-casa-3" data-grupo="spring-09-casa"><span>Funciona con <code>jdbc</code>: columna en <code>jdbc-esquema.sql</code>, en el SQL y en <code>JuegoJdbcMapper</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-casa-4" data-grupo="spring-09-casa"><span>He contado los archivos tocados y he explicado por qué el controlador y el servicio no han cambiado.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El campo funcionando con `memoria` y `csv`, y la lista de archivos tocados.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué decide qué clase implementa IJuegoRepository al arrancar?

- a) El nombre del archivo de datos
- b) El perfil activo y la anotación @Profile
- c) El orden de las clases

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Spring solo crea la clase cuyo @Profile coincide con el perfil activo.

</details>

### 2. ¿Qué cambia en AbstractFileRepository respecto a la ruta de ficheros?

- a) Ya no usa una lista en memoria
- b) create asigna el id y los métodos son synchronized
- c) Ya no necesita readAll ni writeAll

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** En una API el id lo pone el almacenamiento y llegan varias peticiones a la vez.

</details>

### 3. Borras el juego 4 y creas otro. ¿Qué id recibe con CSV y con JDBC?

- a) 4 en los dos
- b) 4 con CSV y 5 con JDBC
- c) 5 en los dos

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** El fichero calcula mayor + 1; SQLite con AUTOINCREMENT no reutiliza ids.

</details>

### 4. ¿Para qué sirve mappedBy en @OneToMany(mappedBy = "juego")?

- a) Indica que la clave ajena está en el campo juego de ResenaEntity
- b) Crea una tabla intermedia
- c) Ordena las reseñas

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** mappedBy dice qué lado tiene la columna: resenas.juego_id.

</details>

### 5. En JuegoJpaRepository.update no se llama a save. ¿Por qué se guarda el cambio?

- a) Spring Data guarda cada minuto
- b) Dentro de @Transactional JPA detecta el cambio y hace el UPDATE
- c) No se guarda

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** La entidad está gestionada dentro de la transacción.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. El controlador traduce HTTP, el servicio aplica reglas y el repositorio guarda.
2. El servicio depende de `IJuegoRepository`; el perfil elige la implementación.
3. Un mapper static traduce entre dos formas del mismo dato: hay uno en cada frontera.
4. Ficheros: `AbstractFileRepository`. JDBC: SQL a mano con `JdbcClient`. JPA: Spring Data.
5. Con tablas relacionadas, la desarrolladora no se repite y las reseñas pertenecen a su juego.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#interfaz-de-repositorio">Interfaz de repositorio</a><a href="{{ '/spring/glosario/' | relative_url }}#validacion-de-entrada">Validación de entrada</a><a href="{{ '/spring/glosario/' | relative_url }}#mapper-static">Mapper static</a><a href="{{ '/spring/glosario/' | relative_url }}#modelo-de-dominio">Modelo de dominio</a><a href="{{ '/spring/glosario/' | relative_url }}#cache-en-memoria">Caché en memoria</a><a href="{{ '/spring/glosario/' | relative_url }}#jdbcclient">JdbcClient</a><a href="{{ '/spring/glosario/' | relative_url }}#returning">RETURNING</a><a href="{{ '/spring/glosario/' | relative_url }}#entidad-jpa">Entidad JPA</a><a href="{{ '/spring/glosario/' | relative_url }}#clave-ajena">Clave ajena</a><a href="{{ '/spring/glosario/' | relative_url }}#relacion-1-a-n">Relación 1 a N</a><a href="{{ '/spring/glosario/' | relative_url }}#transaccion">Transacción</a><a href="{{ '/spring/glosario/' | relative_url }}#consulta-derivada">Consulta derivada</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Añade un séptimo perfil `h2` con JPA y la base de datos H2 en memoria: ¿qué archivos cambian?
2. Guarda el precio en céntimos (`INTEGER`) en JDBC y convierte en el mapper.
3. Mide con 1000 POST seguidos cuánto tarda el CSV frente a JDBC y explica la diferencia.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccionA1/' | relative_url }}">Siguiente lección →</a>
</div>
