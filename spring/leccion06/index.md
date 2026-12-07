---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "Crear juegos: DTO, 201 y validación"
search_title: "Spring · Lección 06 · Crear juegos: DTO, 201 y validación"
search_description: "Hasta ahora la API solo responde. En esta lección recibe juegos nuevos: lee el JSON del cuerpo en un record, lo traduce al modelo con un mapper, responde 201 con la URL del juego creado y rechaza con "
description: "Leer el cuerpo JSON de una petición con @RequestBody."
permalink: /spring/leccion06/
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
  <div class="cla-lesson-kicker">Lección 06 · Plataforma PIXEL PLAY · la API empieza a escribir</div>
  <h1 id="crear-juegos-dto-201-y-validacion">Crear juegos: DTO, 201 y validación</h1>
  <p class="cla-lesson-intro">Hasta ahora la API solo responde. En esta lección recibe juegos nuevos: lee el JSON del cuerpo en un record, lo traduce al modelo con un mapper, responde 201 con la URL del juego creado y rechaza con un 400 los datos que no cumplen las reglas.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>8 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>10 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarLeccion06</span></div>
    <div class="cla-lesson-stat"><strong>45 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Leer el cuerpo JSON de una petición con `@RequestBody`.
2. Separar lo que viaja por la red (DTO) del modelo, usando records y un mapper static.
3. Responder 201 Created con la cabecera `Location` usando `ResponseEntity`.
4. Validar el cuerpo con `@Valid` y anotaciones como `@NotBlank`, `@Pattern` o `@PositiveOrZero`.
5. Validar parámetros de ruta y de consulta con `@Positive`, `@Min` y `@Max`, y leer un 400.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 05 terminada (el ZIP de inicio ya la trae resuelta). Entregas la práctica guiada <em>Crear y validar juegos</em> y la misión para casa <em>Edad mínima recomendada</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/mapa.svg' | relative_url }}" alt="Mapa de la lección 06: un camino con 10 niveles en orden, agrupados por colores en 3 sublecciones: 06.1 Recibir datos, con @RequestBody, El DTO y el mapper, Records como DTO; 06.2 Responder bien, con POST para crear, ResponseEntity, 201 Created y Location; 06.3 Validar, con @Valid y anotaciones de validación, Expresiones regulares con @Pattern, @Positive, @Min y @Max en ruta y consulta, Qué devuelve un 400. Al final, la práctica Crear y validar juegos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 06: un camino con 10 niveles en orden, agrupados por colores en 3 sublecciones: 06.1 Recibir datos, con @RequestBody, El DTO y el mapper, Records como DTO; 06.2 Responder bien, con POST para crear, ResponseEntity, 201 Created y Location; 06.3 Validar, con @Valid y anotaciones de validación, Expresiones regulares con @Pattern, @Positive, @Min y @Max en ruta y consulta, Qué devuelve un 400. Al final, la práctica Crear y validar juegos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Recibir</strong><p>En la 06.1 el JSON entra en un record <code>JuegoRequest</code> y el mapper lo convierte en <code>Juego</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Responder</strong><p>En la 06.2 el POST responde 201, la cabecera <code>Location</code> y un <code>JuegoResponse</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Validar</strong><p>En la 06.3 los datos incorrectos no llegan al servicio: la API responde 400.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> JSON → record → modelo → record → JSON, y un filtro de validación en la entrada.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Recibir datos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/01-recibir-datos/01-requestbody/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion06/01-recibir-datos/02-el-dto-y-el-mapper/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Recibir datos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/01-recibir-datos/03-records-como-dto/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion06/01-recibir-datos/#practica-breve' | relative_url }}">Práctica 06.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Responder bien</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/02-responder-bien/01-post-para-crear/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion06/02-responder-bien/02-responseentity/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:36.4%"></span></div><small>20 + 20 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Responder bien</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/02-responder-bien/03-201-y-location/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion06/02-responder-bien/#practica-breve' | relative_url }}">Práctica 06.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Validar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/03-validar/01-valid-y-anotaciones/' | relative_url }}">Nivel 3.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 6</span><strong>Validar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/03-validar/02-expresiones-regulares-con-pattern/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:63.6%"></span></div><small>35 = 35 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 7</span><strong>Validar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/03-validar/03-validar-ruta-y-consulta/' | relative_url }}">Nivel 3.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion06/03-validar/04-que-devuelve-un-400/' | relative_url }}">Nivel 3.4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:36.4%"></span></div><small>30 + 20 = 50 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 8</span><strong>Validar · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion06/03-validar/#practica-breve' | relative_url }}">Práctica 06.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion06/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccion06/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>20 + 15 + 20 = 55 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion06/01-recibir-datos/' | relative_url }}"><span aria-hidden="true">06.1</span><strong>Recibir datos</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion06/02-responder-bien/' | relative_url }}"><span aria-hidden="true">06.2</span><strong>Responder bien</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion06/03-validar/' | relative_url }}"><span aria-hidden="true">06.3</span><strong>Validar</strong><em>4 niveles · 4 sesiónes</em></a>
</div>

## Práctica guiada · Crear y validar juegos
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarLeccion06</span></div>

El proyecto trae los records `JuegoRequest` y `JuegoResponse`, el mapper y el método `crear` del controlador a medio hacer. Completa los seis TODO. El comprobador crea un juego, lo pide por su `Location` y envía datos incorrectos para ver si la API los rechaza.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/practica.svg' | relative_url }}" alt="Esquema de la práctica Crear y validar juegos: tu proyecto, 06-juegos-inicio, después comprobador, ComprobarLeccion06, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 8 / 8." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Crear y validar juegos: tu proyecto, 06-juegos-inicio, después comprobador, ComprobarLeccion06, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 8 / 8.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>06-juegos-inicio.zip</code> y completas 6 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarLeccion06</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/06-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (06-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-entrega-1" data-grupo="spring-06-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-entrega-2" data-grupo="spring-06-entrega"><span>La salida de <code>mvn test -Dtest=ComprobarLeccion06</code> con 8 / 8 (y la de la lección 05 en 7 / 7).</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-entrega-3" data-grupo="spring-06-entrega"><span>La salida de <code>curl -i</code> del POST correcto y del POST de <code>juego-invalido.json</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-entrega-4" data-grupo="spring-06-entrega"><span>Tu explicación de por qué el controlador recibe un <code>JuegoRequest</code> y no un <code>Juego</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Edad mínima recomendada
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">45 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Añade a los juegos la edad recomendada (PEGI) con su validación.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-casa-1" data-grupo="spring-06-casa"><span><code>JuegoRequest</code> y <code>JuegoResponse</code> tienen <code>edadMinima</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-casa-2" data-grupo="spring-06-casa"><span>Solo se aceptan 3, 7, 12, 16 o 18 (con <code>@Pattern</code> sobre un texto o con <code>@Min</code>/<code>@Max</code> y una comprobación en el servicio).</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-casa-3" data-grupo="spring-06-casa"><span>El mapper y el modelo pasan el valor de una capa a otra.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-casa-4" data-grupo="spring-06-casa"><span>Un POST con <code>edadMinima: 10</code> responde 400.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El campo viaja de la petición a la respuesta y rechaza valores fuera de 3 a 18.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué anotación convierte el JSON del cuerpo en un objeto?

- a) @PathVariable
- b) @RequestBody
- c) @RequestParam

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Jackson lee el cuerpo y crea el record.

</details>

### 2. ¿Por qué no se recibe directamente un Juego?

- a) Porque Java no lo permite
- b) Para que la API y el modelo puedan cambiar por separado y el cliente no envíe el id
- c) Por rendimiento

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** El DTO es el contrato de la red; el modelo, el de la aplicación.

</details>

### 3. ¿Qué devuelve ResponseEntity.created(uri).body(r)?

- a) 200 con r
- b) 201 con Location y r
- c) 204

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** 201 Created, la cabecera Location y el cuerpo.

</details>

### 4. Sin @Valid delante de @RequestBody…

- a) las anotaciones del record no se comprueban
- b) da error de compilación
- c) se valida igual

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** @Valid es lo que pide la validación.

</details>

### 5. ¿Qué responde GET /api/juegos/-5 con @Positive?

- a) 404
- b) 400
- c) 200

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Un id negativo no es válido: 400 sin llegar al servicio.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. `@RequestBody` convierte el JSON del cuerpo en un objeto.
2. DTO como records: `JuegoRequest` entra, `JuegoResponse` sale; el mapper static traduce.
3. POST que crea: `ResponseEntity.created(uri).body(respuesta)` → 201 + Location.
4. `@Valid` + anotaciones en el record; `@Pattern` para expresiones regulares.
5. `@Positive`, `@Min`, `@Max` validan ruta y consulta; lo inválido responde 400 sin llegar al servicio.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#requestbody">@RequestBody</a><a href="{{ '/spring/glosario/' | relative_url }}#dto">DTO</a><a href="{{ '/spring/glosario/' | relative_url }}#record">Record</a><a href="{{ '/spring/glosario/' | relative_url }}#mapper">Mapper</a><a href="{{ '/spring/glosario/' | relative_url }}#responseentity">ResponseEntity</a><a href="{{ '/spring/glosario/' | relative_url }}#location">Location</a><a href="{{ '/spring/glosario/' | relative_url }}#bean-validation">Bean Validation</a><a href="{{ '/spring/glosario/' | relative_url }}#valid">@Valid</a><a href="{{ '/spring/glosario/' | relative_url }}#expresion-regular">Expresión regular</a><a href="{{ '/spring/glosario/' | relative_url }}#pattern">@Pattern</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Valida que el título no empiece ni acabe por espacio con `@Pattern(regexp = "^\\S(.*\\S)?$")`.
2. Crea tu propia anotación `@GeneroValido` con `@Constraint` y úsala en lugar de `@Pattern`.
3. Construye la URL de `Location` con `ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}")` y compárala con la del proyecto.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccion07/' | relative_url }}">Siguiente lección →</a>
</div>
