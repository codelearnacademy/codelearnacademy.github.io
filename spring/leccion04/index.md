---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "HTTP y REST: entender una API"
search_title: "Spring · Lección 04 · HTTP y REST: entender una API"
search_description: "Antes de escribir controladores necesitas saber qué viaja entre el cliente y el servidor. En esta lección usas la API de PIXEL PLAY ya terminada: la arrancas, le haces peticiones con curl y con Swagge"
description: "Describir las partes de una petición y de una respuesta HTTP."
permalink: /spring/leccion04/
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
  <div class="cla-lesson-kicker">Lección 04 · Plataforma PIXEL PLAY · probar antes de programar</div>
  <h1 id="http-y-rest-entender-una-api">HTTP y REST: entender una API</h1>
  <p class="cla-lesson-intro">Antes de escribir controladores necesitas saber qué viaja entre el cliente y el servidor. En esta lección usas la API de PIXEL PLAY ya terminada: la arrancas, le haces peticiones con curl y con Swagger UI, y predices cada respuesta antes de verla. De la lección 05 a la 08 la construirás tú.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>8 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>9 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>./peticiones.sh</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Describir las partes de una petición y de una respuesta HTTP.
2. Leer y escribir JSON y reconocer la cabecera `Content-Type`.
3. Diseñar URL para recursos y colecciones.
4. Elegir el verbo y el código de estado adecuados, y distinguir seguro de idempotente.
5. Probar una API con curl y Swagger UI, prediciendo la respuesta antes de lanzarla.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 03 terminada, JDK 21, Maven y curl (viene con Windows 10 y 11 como <code>curl.exe</code>). Entregas la práctica guiada <em>Cuaderno de predicciones</em> y la misión para casa <em>Diseña la API de reseñas</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/mapa.svg' | relative_url }}" alt="Mapa de la lección 04: un camino con 9 niveles en orden, agrupados por colores en 3 sublecciones: 04.1 Petición y respuesta, con Cliente y servidor, Partes de una petición y una respuesta, JSON y Content-Type; 04.2 El contrato REST, con Recurso, colección y URL, Verbos seguros e idempotentes, Códigos de estado; 04.3 Probar una API, con Probar con curl, Swagger UI como cliente, Cuaderno de predicciones. Al final, la práctica Cuaderno de predicciones." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 04: un camino con 9 niveles en orden, agrupados por colores en 3 sublecciones: 04.1 Petición y respuesta, con Cliente y servidor, Partes de una petición y una respuesta, JSON y Content-Type; 04.2 El contrato REST, con Recurso, colección y URL, Verbos seguros e idempotentes, Códigos de estado; 04.3 Probar una API, con Probar con curl, Swagger UI como cliente, Cuaderno de predicciones. Al final, la práctica Cuaderno de predicciones.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El mensaje</strong><p>En la 04.1 desmontas una petición y una respuesta: línea, cabeceras y cuerpo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El contrato</strong><p>En la 04.2 aprendes las reglas REST: URL, verbos y códigos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>La prueba</strong><p>En la 04.3 lanzas peticiones con curl y Swagger UI y apuntas tus predicciones.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> primero entiendes la API desde fuera; después la construyes por dentro.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Petición y respuesta</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/01-peticion-y-respuesta/01-cliente-y-servidor/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion04/01-peticion-y-respuesta/02-partes-de-una-peticion-y-una-respuesta/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Petición y respuesta</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/01-peticion-y-respuesta/03-json-y-content-type/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion04/01-peticion-y-respuesta/#practica-breve' | relative_url }}">Práctica 04.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>El contrato REST</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/02-el-contrato-rest/01-recurso-coleccion-y-url/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion04/02-el-contrato-rest/02-verbos-seguros-e-idempotentes/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>El contrato REST</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/02-el-contrato-rest/03-codigos-de-estado/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion04/02-el-contrato-rest/#practica-breve' | relative_url }}">Práctica 04.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Probar una API</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/03-probar-una-api/01-probar-con-curl/' | relative_url }}">Nivel 3.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion04/03-probar-una-api/02-swagger-ui-como-cliente/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 6</span><strong>Probar una API</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/03-probar-una-api/03-cuaderno-de-predicciones/' | relative_url }}">Nivel 3.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 7</span><strong>Probar una API · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/03-probar-una-api/#practica-breve' | relative_url }}">Práctica 04.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion04/#autoevaluacion' | relative_url }}">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:27.3%"></span></div><small>30 + 15 = 45 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 8</span><strong>Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion04/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span></div><small>20 = 20 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/' | relative_url }}"><span aria-hidden="true">04.1</span><strong>Petición y respuesta</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion04/02-el-contrato-rest/' | relative_url }}"><span aria-hidden="true">04.2</span><strong>El contrato REST</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion04/03-probar-una-api/' | relative_url }}"><span aria-hidden="true">04.3</span><strong>Probar una API</strong><em>3 niveles · 3 sesiónes</em></a>
</div>

## Práctica guiada · Cuaderno de predicciones
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">./peticiones.sh</span></div>

El ZIP trae la API de PIXEL PLAY terminada y el archivo `cuaderno-predicciones.md`. Arranca la API y, para cada una de las 14 peticiones, escribe tu predicción antes de lanzarla. Después anota el resultado real y explica cada diferencia. No tienes que tocar el código Java.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/practica.svg' | relative_url }}" alt="Esquema de la práctica Cuaderno de predicciones: la api, 04-api-completa, después tus peticiones, curl · Swagger UI, después tu cuaderno, predicciones.md. Objetivo: 14 / 14 filas explicadas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Cuaderno de predicciones: la api, 04-api-completa, después tus peticiones, curl · Swagger UI, después tu cuaderno, predicciones.md. Objetivo: 14 / 14 filas explicadas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>La API</strong><p>Arrancas la API terminada: no tienes que tocar el código Java.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Las peticiones</strong><p>Lanzas cada petición con curl o Swagger UI, después de escribir tu predicción.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>El cuaderno</strong><p>Anotas el resultado real y explicas cada diferencia.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> predice, prueba y explica: así se aprende el contrato de una API.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/04-api-completa.zip' | relative_url }}">Descargar el proyecto (04-api-completa.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-entrega-1" data-grupo="spring-04-entrega"><span><code>cuaderno-predicciones.md</code> con las 14 filas completas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-entrega-2" data-grupo="spring-04-entrega"><span>Las respuestas a las tres preguntas finales del cuaderno.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-entrega-3" data-grupo="spring-04-entrega"><span>Una captura de Swagger UI con la respuesta de un POST.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-entrega-4" data-grupo="spring-04-entrega"><span>La salida de <code>./peticiones.sh</code> (o de tres peticiones con <code>curl.exe</code> en Windows).</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Diseña la API de reseñas
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">40 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Sin programar: escribe en una tabla el contrato de una API para las reseñas de los juegos.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-casa-1" data-grupo="spring-04-casa"><span>He escrito las URL de la colección de reseñas de un juego y de una reseña.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-casa-2" data-grupo="spring-04-casa"><span>He elegido el verbo de cada operación (listar, ver, crear, borrar).</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-casa-3" data-grupo="spring-04-casa"><span>He indicado el código de éxito y dos códigos de error de cada operación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-casa-4" data-grupo="spring-04-casa"><span>He escrito el JSON de una reseña de ejemplo.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** La tabla con URL, verbo y código de éxito de las cuatro operaciones.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué parte de la respuesta dice si ha ido bien?

- a) El cuerpo
- b) El código de estado
- c) La URL

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** 200, 201, 204… éxito; 4xx error del cliente; 5xx error del servidor.

</details>

### 2. ¿Qué cabecera dice el formato del cuerpo?

- a) Location
- b) Content-Type
- c) Host

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** `Content-Type: application/json`.

</details>

### 3. ¿Qué URL es la colección de juegos?

- a) /api/juegos
- b) /api/getJuegos
- c) /api/juego?accion=listar

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Sustantivo en plural; el verbo lo pone HTTP.

</details>

### 4. ¿Qué verbo NO es idempotente?

- a) PUT
- b) DELETE
- c) POST

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: c.** Cada POST crea un juego nuevo.

</details>

### 5. ¿Qué código responde un POST que crea?

- a) 200
- b) 201 con Location
- c) 204

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** 201 Created y la cabecera Location con la URL del recurso nuevo.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Petición: línea (verbo + URL), cabeceras y cuerpo. Respuesta: código, cabeceras y cuerpo.
2. `Content-Type` dice el formato; en la API, `application/json`.
3. URL con sustantivos: colección `/api/juegos`, recurso `/api/juegos/2`.
4. GET seguro; GET, PUT y DELETE idempotentes; POST no.
5. 2xx bien, 4xx error del cliente, 5xx error del servidor. Predice antes de probar.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#http">HTTP</a><a href="{{ '/spring/glosario/' | relative_url }}#cabecera">Cabecera</a><a href="{{ '/spring/glosario/' | relative_url }}#content-type">Content-Type</a><a href="{{ '/spring/glosario/' | relative_url }}#json">JSON</a><a href="{{ '/spring/glosario/' | relative_url }}#recurso">Recurso</a><a href="{{ '/spring/glosario/' | relative_url }}#coleccion">Colección</a><a href="{{ '/spring/glosario/' | relative_url }}#verbo-http">Verbo HTTP</a><a href="{{ '/spring/glosario/' | relative_url }}#seguro">Seguro</a><a href="{{ '/spring/glosario/' | relative_url }}#idempotente">Idempotente</a><a href="{{ '/spring/glosario/' | relative_url }}#codigo-de-estado">Código de estado</a><a href="{{ '/spring/glosario/' | relative_url }}#curl">curl</a><a href="{{ '/spring/glosario/' | relative_url }}#swagger-ui">Swagger UI</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Usa `curl -v` en lugar de `-i` y localiza la petición que envía curl (líneas con `>`).
2. Pide la colección con `Accept: application/xml`. ¿Qué código devuelve y por qué?
3. Lee la tabla de códigos de https://developer.mozilla.org/es/docs/Web/HTTP/Status y busca uno que la API no use pero podría.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccion05/' | relative_url }}">Siguiente lección →</a>
</div>
