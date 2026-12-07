---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "Pruebas automáticas"
search_title: "Spring · Lección A1 · Pruebas automáticas"
search_description: "Los comprobadores de la ruta los escribía el profesorado. En esta ampliación escribes tus propias pruebas de la API de juegos de la lección 09, de la más rápida a la más realista: el servicio solo, ca"
description: "Escribir pruebas unitarias del servicio con un repositorio falso."
permalink: /spring/leccionA1/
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
  <div class="cla-lesson-kicker">Lección A1 · Ampliación · PIXEL PLAY con red de seguridad</div>
  <h1 id="pruebas-automaticas">Pruebas automáticas</h1>
  <p class="cla-lesson-intro">Los comprobadores de la ruta los escribía el profesorado. En esta ampliación escribes tus propias pruebas de la API de juegos de la lección 09, de la más rápida a la más realista: el servicio solo, cada capa con Spring y la aplicación entera respondiendo por HTTP.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>6 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>7 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest='JuegoServicioTest,JuegoControllerWebTest,JuegoJpaRepositoryTest,ApiIntegracionTest'</span></div>
    <div class="cla-lesson-stat"><strong>45 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Escribir pruebas unitarias del servicio con un repositorio falso.
2. Comprobar excepciones con `assertThrows` y seguir el esquema preparar-actuar-comprobar.
3. Probar la capa web con `@WebMvcTest` y un servicio simulado con `@MockitoBean`.
4. Probar la capa JPA con `@DataJpaTest` sobre SQLite.
5. Escribir una prueba de integración con Tomcat en un puerto aleatorio y conocer Testcontainers.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 09 terminada. El proyecto es el de la 09 con la regla del título único de la lección 07. Entregas la práctica guiada <em>Tus pruebas</em> y la misión para casa <em>Probar las reseñas</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/mapa.svg' | relative_url }}" alt="Mapa de la lección A1: un camino con 7 niveles en orden, agrupados por colores en 3 sublecciones: A1.1 Probar el servicio, con Prueba unitaria con un repositorio falso, Probar el 404 y el 409; A1.2 Probar con Spring, con El contexto de Spring en las pruebas, @WebMvcTest y @MockitoBean, @DataJpaTest; A1.3 Integración, con Pruebas de integración, Testcontainers (si tienes Docker). Al final, la práctica Tus pruebas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección A1: un camino con 7 niveles en orden, agrupados por colores en 3 sublecciones: A1.1 Probar el servicio, con Prueba unitaria con un repositorio falso, Probar el 404 y el 409; A1.2 Probar con Spring, con El contexto de Spring en las pruebas, @WebMvcTest y @MockitoBean, @DataJpaTest; A1.3 Integración, con Pruebas de integración, Testcontainers (si tienes Docker). Al final, la práctica Tus pruebas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El servicio solo</strong><p>En la A1.1 pruebas las reglas sin Spring: milisegundos por prueba.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Una capa con Spring</strong><p>En la A1.2 Spring crea solo la capa web o solo la capa JPA.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Todo junto</strong><p>En la A1.3 arrancas la aplicación entera y le hablas por HTTP.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> muchas pruebas rápidas abajo, pocas pruebas lentas arriba.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Probar el servicio</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA1/01-probar-el-servicio/01-prueba-unitaria-con-repositorio-falso/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA1/01-probar-el-servicio/02-probar-el-404-y-el-409/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Probar el servicio · Probar con Spring</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA1/01-probar-el-servicio/#practica-breve' | relative_url }}">Práctica A1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA1/02-probar-con-spring/01-el-contexto-en-las-pruebas/' | relative_url }}">Nivel 2.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:36.4%"></span></div><small>20 + 20 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Probar con Spring</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA1/02-probar-con-spring/02-webmvctest-y-mockitobean/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Probar con Spring</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA1/02-probar-con-spring/03-datajpatest/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccionA1/02-probar-con-spring/#practica-breve' | relative_url }}">Práctica A1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Integración</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA1/03-integracion/01-pruebas-de-integracion/' | relative_url }}">Nivel 3.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA1/03-integracion/02-testcontainers/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 6</span><strong>Integración · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA1/03-integracion/#practica-breve' | relative_url }}">Práctica A1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccionA1/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccionA1/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>20 + 15 + 20 = 55 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/' | relative_url }}"><span aria-hidden="true">A1.1</span><strong>Probar el servicio</strong><em>2 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/' | relative_url }}"><span aria-hidden="true">A1.2</span><strong>Probar con Spring</strong><em>3 niveles · 3 sesiónes</em></a>
  <a href="{{ '/spring/leccionA1/03-integracion/' | relative_url }}"><span aria-hidden="true">A1.3</span><strong>Integración</strong><em>2 niveles · 2 sesiónes</em></a>
</div>

## Práctica guiada · Tus pruebas
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest='JuegoServicioTest,JuegoControllerWebTest,JuegoJpaRepositoryTest,ApiIntegracionTest'</span></div>

El proyecto trae cuatro clases de prueba en `src/test/java/aula/juegos/pruebas`, cada una con alguna prueba a medio escribir (TODO 1 a 6). Al ejecutarlas, las que faltan fallan con «TODO n sin hacer». Complétalas hasta que todo esté en verde.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/practica.svg' | relative_url }}" alt="Esquema de la práctica Tus pruebas: tu proyecto, A1-juegos-inicio, después tus pruebas, pruebas/*Test, después maven, mvn test. Objetivo: BUILD SUCCESS." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Tus pruebas: tu proyecto, A1-juegos-inicio, después tus pruebas, pruebas/*Test, después maven, mvn test. Objetivo: BUILD SUCCESS.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>El proyecto de la lección 09 trae cuatro clases de prueba con pruebas a medio escribir.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Tus pruebas</strong><p>Cada TODO es una prueba que falla con «TODO n sin hacer» hasta que la completas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Maven</strong><p>Ejecutas las cuatro clases; cuando todas pasan, Maven dice BUILD SUCCESS.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> escribe una prueba, ejecútala y repite hasta tener todo en verde.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (A1-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-entrega-1" data-grupo="spring-A1-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-entrega-2" data-grupo="spring-A1-entrega"><span>La salida de las cuatro clases de prueba en verde.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-entrega-3" data-grupo="spring-A1-entrega"><span>Una prueba nueva escrita por ti, en la clase que elijas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-entrega-4" data-grupo="spring-A1-entrega"><span>Tu explicación de qué clase de prueba usarías para comprobar el 409 y por qué.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Probar las reseñas
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">45 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Escribe pruebas para `ResenaServicio` siguiendo el modelo de `JuegoServicioTest`.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-casa-1" data-grupo="spring-A1-casa"><span>He creado un <code>IResenaRepository</code> falso.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-casa-2" data-grupo="spring-A1-casa"><span>He probado que reseñar un juego que no existe lanza <code>RecursoNoEncontradoException</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-casa-3" data-grupo="spring-A1-casa"><span>He probado que una reseña válida se guarda con su id.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-casa-4" data-grupo="spring-A1-casa"><span>He escrito una prueba <code>@WebMvcTest</code> del 400 con la puntuación 9.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** Las dos pruebas unitarias de `ResenaServicio`.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué prueba es la más rápida?

- a) La de integración
- b) La unitaria del servicio
- c) @DataJpaTest

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** No arranca Spring ni Tomcat.

</details>

### 2. ¿Para qué sirve el repositorio falso?

- a) Para probar el servicio sin almacenamiento real
- b) Para producción
- c) Para Swagger

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** El servicio solo conoce la interfaz: le das una implementación sencilla.

</details>

### 3. ¿Qué crea Spring en una prueba @WebMvcTest(JuegoController.class)?

- a) Toda la aplicación
- b) El controlador, los advice y Jackson; el servicio es un mock
- c) Solo JPA

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Una capa: la web.

</details>

### 4. ¿Qué hace @AutoConfigureTestDatabase(replace = NONE)?

- a) Usa la base de datos configurada en lugar de una en memoria
- b) Borra la base de datos
- c) Nada

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Aquí, SQLite en un archivo de target/.

</details>

### 5. ¿Qué aporta Testcontainers?

- a) Una base de datos real en Docker solo durante la prueba
- b) Más velocidad
- c) Swagger

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Pruebas contra PostgreSQL de verdad, sin instalarlo.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Pirámide: muchas unitarias, algunas por capa, pocas de integración.
2. Preparar, actuar, comprobar: una idea por prueba.
3. `assertThrows` comprueba que se lanza la excepción esperada.
4. `@WebMvcTest` + `@MockitoBean` para la capa web; `@DataJpaTest` para JPA.
5. `@SpringBootTest(webEnvironment = RANDOM_PORT)` para hablar por HTTP de verdad.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#prueba-unitaria">Prueba unitaria</a><a href="{{ '/spring/glosario/' | relative_url }}#mock">Mock</a><a href="{{ '/spring/glosario/' | relative_url }}#assertthrows">assertThrows</a><a href="{{ '/spring/glosario/' | relative_url }}#prueba-de-capa">Prueba de capa</a><a href="{{ '/spring/glosario/' | relative_url }}#prueba-de-integracion">Prueba de integración</a><a href="{{ '/spring/glosario/' | relative_url }}#testcontainers">Testcontainers</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Mide cuánto tarda cada clase de prueba con `mvn test` y ordénalas de más rápida a más lenta.
2. Usa `@ParameterizedTest` para probar varios géneros no válidos en una sola prueba.
3. Añade JaCoCo al `pom.xml` y mira qué líneas del servicio no cubre ninguna prueba.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccionA2/' | relative_url }}">Siguiente lección →</a>
</div>
