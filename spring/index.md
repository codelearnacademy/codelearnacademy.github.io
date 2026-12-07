---
layout: route
route: spring
title: Spring y Spring Boot
search_title: Spring y Spring Boot
search_description: "Ruta Spring/Spring Boot en 12 lecciones, 38 sublecciones y 110 niveles: de la inyección de dependencias a una API REST con base de datos, construyendo la plataforma de juegos PIXEL PLAY."
permalink: /spring/
---

{% assign route = site.data.routes.spring %}

<p class="cla-lead">Construye paso a paso <strong>PIXEL PLAY</strong>, una plataforma de juegos online: primero entiendes cómo Spring crea y conecta objetos, después levantas una API REST validada y documentada con Swagger, y al final guardas los juegos en ficheros y bases de datos. Cada lección añade una pieza a la misma plataforma.</p>

<div class="cla-lesson-stats">
  <div class="cla-lesson-stat"><strong>12 lecciones</strong><span>9 básicas y 3 de ampliación</span></div>
  <div class="cla-lesson-stat"><strong>38 sublecciones</strong><span>110 niveles de 20–50 min</span></div>
  <div class="cla-lesson-stat"><strong>71 sesiones</strong><span>ruta básica, de 55 min</span></div>
  <div class="cla-lesson-stat"><strong>12 prácticas</strong><span>una por lección</span></div>
</div>

## Explorar la ruta

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/' | relative_url }}">Empezar la ruta</a>
  <a href="{{ '/spring/glosario/' | relative_url }}">Glosario</a>
  <a href="{{ '/spring/infografias/' | relative_url }}">Infografías</a>
  <a href="{{ '/spring/proyectos/' | relative_url }}">Proyectos de aula</a>
</div>

## Mapa de la ruta

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/spring-mapa-ruta.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/spring-mapa-ruta.svg' | relative_url }}" alt="Mapa de la ruta Spring Boot de PIXEL PLAY: un camino por 12 lecciones agrupadas en cuatro bloques. Parte 1 · spring: 01 Del acoplamiento a la inyección, 02 El contenedor de Spring, 03 Spring Boot: crear y arrancar la API. Parte 2 · api rest: 04 HTTP y REST: entender una API, 05 El controlador REST: consultar, 06 Crear juegos: DTO, 201 y validación, 07 Modificar, borrar y errores coherentes, 08 Documentar y probar el contrato. Parte 3 · datos: 09 Persistencia: ficheros, JDBC y JPA. Ampliación: A1 Pruebas automáticas, A2 Seguridad de la API, A3 Configurar, observar y desplegar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la ruta Spring Boot de PIXEL PLAY: un camino por 12 lecciones agrupadas en cuatro bloques. Parte 1 · spring: 01 Del acoplamiento a la inyección, 02 El contenedor de Spring, 03 Spring Boot: crear y arrancar la API. Parte 2 · api rest: 04 HTTP y REST: entender una API, 05 El controlador REST: consultar, 06 Crear juegos: DTO, 201 y validación, 07 Modificar, borrar y errores coherentes, 08 Documentar y probar el contrato. Parte 3 · datos: 09 Persistencia: ficheros, JDBC y JPA. Ampliación: A1 Pruebas automáticas, A2 Seguridad de la API, A3 Configurar, observar y desplegar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tres partes y una ampliación</strong><p>Conceptos de Spring (01–03), servicios REST (04–08) y persistencia (09). La ampliación (A1–A3) es opcional.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Lección → sublección → nivel</strong><p>Cada lección tiene sublecciones de una o varias sesiones, y cada sublección niveles de 20 a 50 minutos con una sola idea.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Un único proyecto</strong><p>La plataforma PIXEL PLAY crece de una lección a otra. Cada lección trae su proyecto de inicio y su comprobador.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> sigue la ruta en orden: cada lección empieza donde termina la anterior.</p>
</details>

## Lecciones

### Parte 1 · Conceptos de Spring y Spring Boot

<div class="cla-content-map">
  <a href="{{ '/spring/leccion01/' | relative_url }}"><span aria-hidden="true">01</span><strong>Del acoplamiento a la inyección</strong><em>3 sublecciones · 8 niveles · práctica: Avisos de lanzamiento</em></a>
  <a href="{{ '/spring/leccion02/' | relative_url }}"><span aria-hidden="true">02</span><strong>El contenedor de Spring</strong><em>3 sublecciones · 9 niveles · práctica: Contexto de avisos</em></a>
  <a href="{{ '/spring/leccion03/' | relative_url }}"><span aria-hidden="true">03</span><strong>Spring Boot: crear y arrancar la API</strong><em>3 sublecciones · 8 niveles · práctica: Arranque de la API de juegos</em></a>
</div>

### Parte 2 · Servicios REST y Swagger

<div class="cla-content-map">
  <a href="{{ '/spring/leccion04/' | relative_url }}"><span aria-hidden="true">04</span><strong>HTTP y REST: entender una API</strong><em>3 sublecciones · 9 niveles · práctica: Cuaderno de predicciones</em></a>
  <a href="{{ '/spring/leccion05/' | relative_url }}"><span aria-hidden="true">05</span><strong>El controlador REST: consultar</strong><em>2 sublecciones · 7 niveles · práctica: Consultar juegos</em></a>
  <a href="{{ '/spring/leccion06/' | relative_url }}"><span aria-hidden="true">06</span><strong>Crear juegos: DTO, 201 y validación</strong><em>3 sublecciones · 10 niveles · práctica: Crear y validar juegos</em></a>
  <a href="{{ '/spring/leccion07/' | relative_url }}"><span aria-hidden="true">07</span><strong>Modificar, borrar y errores coherentes</strong><em>3 sublecciones · 8 niveles · práctica: CRUD y errores</em></a>
  <a href="{{ '/spring/leccion08/' | relative_url }}"><span aria-hidden="true">08</span><strong>Documentar y probar el contrato</strong><em>3 sublecciones · 8 niveles · práctica: Contrato de la API</em></a>
</div>

### Parte 3 · Persistencia

<div class="cla-content-map">
  <a href="{{ '/spring/leccion09/' | relative_url }}"><span aria-hidden="true">09</span><strong>Persistencia: ficheros, JDBC y JPA</strong><em>5 sublecciones · 18 niveles · práctica: Seis almacenamientos</em></a>
</div>

### Ampliación (opcional)

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA1/' | relative_url }}"><span aria-hidden="true">A1</span><strong>Pruebas automáticas</strong><em>3 sublecciones · 7 niveles · práctica: Tus pruebas</em></a>
  <a href="{{ '/spring/leccionA2/' | relative_url }}"><span aria-hidden="true">A2</span><strong>Seguridad de la API</strong><em>3 sublecciones · 7 niveles · práctica: API protegida</em></a>
  <a href="{{ '/spring/leccionA3/' | relative_url }}"><span aria-hidden="true">A3</span><strong>Configurar, observar y desplegar</strong><em>4 sublecciones · 11 niveles · práctica: Lista para desplegar</em></a>
</div>

## Tecnologías utilizadas

<div class="cla-tech-grid">
{% for tech_key in route.technologies %}
  {% assign tech = site.data.technologies[tech_key] %}
  <div class="cla-tech-card">
    <img src="{{ tech.icon | relative_url }}" alt="{{ tech.name }}" width="42" height="42" loading="lazy">
    <strong>{{ tech.name }}</strong>
    <span>{{ tech.description }}</span>
  </div>
{% endfor %}
</div>
