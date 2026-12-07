---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "Modificar, borrar y errores coherentes"
search_title: "Spring · Lección 07 · Modificar, borrar y errores coherentes"
search_description: "La API ya consulta y crea. En esta lección completa el CRUD con PUT, PATCH y DELETE, y reúne todos los errores en una sola clase para que el cliente reciba siempre el mismo formato: ProblemDetail, con"
description: "Sustituir un juego con PUT y cambiar solo algunos campos con PATCH."
permalink: /spring/leccion07/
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
  <div class="cla-lesson-kicker">Lección 07 · Plataforma PIXEL PLAY · el CRUD completo</div>
  <h1 id="modificar-borrar-y-errores-coherentes">Modificar, borrar y errores coherentes</h1>
  <p class="cla-lesson-intro">La API ya consulta y crea. En esta lección completa el CRUD con PUT, PATCH y DELETE, y reúne todos los errores en una sola clase para que el cliente reciba siempre el mismo formato: ProblemDetail, con la lista de campos que han fallado cuando la validación no pasa.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>6 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>8 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarLeccion07</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Sustituir un juego con PUT y cambiar solo algunos campos con PATCH.
2. Borrar con DELETE y responder 204 sin cuerpo.
3. Centralizar los errores con `@RestControllerAdvice` y `@ExceptionHandler`.
4. Responder ProblemDetail con la lista de campos que han fallado.
5. Distinguir 405, 415 y 409, y aplicar una regla de la plataforma en el servicio.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 06 terminada (el ZIP de inicio ya la trae resuelta). Entregas la práctica guiada <em>CRUD y errores</em> y la misión para casa <em>No borrar juegos con precio</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/mapa.svg' | relative_url }}" alt="Mapa de la lección 07: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 07.1 Modificar y borrar, con PUT para sustituir, PATCH con CambioJuego, DELETE y 204; 07.2 Errores coherentes, con Tres formas de producir un 404, @RestControllerAdvice y ProblemDetail, El campo que ha fallado; 07.3 Errores del cliente y reglas, con 405 y 415, 409: una regla de la plataforma. Al final, la práctica CRUD y errores." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 07: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 07.1 Modificar y borrar, con PUT para sustituir, PATCH con CambioJuego, DELETE y 204; 07.2 Errores coherentes, con Tres formas de producir un 404, @RestControllerAdvice y ProblemDetail, El campo que ha fallado; 07.3 Errores del cliente y reglas, con 405 y 415, 409: una regla de la plataforma. Al final, la práctica CRUD y errores.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Modificar y borrar</strong><p>En la 07.1 escribes PUT, PATCH y DELETE.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Errores coherentes</strong><p>En la 07.2 una sola clase convierte cada excepción en un ProblemDetail.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Reglas</strong><p>En la 07.3 la API rechaza títulos repetidos con un 409 y ves los 405 y 415 de Spring.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el CRUD completo y todos los errores con el mismo formato.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Modificar y borrar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion07/01-modificar-y-borrar/01-put-para-sustituir/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion07/01-modificar-y-borrar/02-patch-con-cambiojuego/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Modificar y borrar · Errores coherentes</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion07/01-modificar-y-borrar/03-delete-y-204/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion07/01-modificar-y-borrar/#practica-breve' | relative_url }}">Práctica 07.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion07/02-errores-coherentes/01-tres-formas-de-un-404/' | relative_url }}">Nivel 2.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>20 + 15 + 20 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Errores coherentes</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion07/02-errores-coherentes/02-restcontrolleradvice-y-problemdetail/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Errores coherentes</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion07/02-errores-coherentes/03-el-campo-que-ha-fallado/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion07/02-errores-coherentes/#practica-breve' | relative_url }}">Práctica 07.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:27.3%"></span></div><small>30 + 15 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Errores del cliente y reglas</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/01-405-y-415/' | relative_url }}">Nivel 3.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/02-409-conflict/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:54.5%"></span></div><small>20 + 30 = 50 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 6</span><strong>Errores del cliente y reglas · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/#practica-breve' | relative_url }}">Práctica 07.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion07/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccion07/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:27.3%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>15 + 15 + 20 = 50 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/' | relative_url }}"><span aria-hidden="true">07.1</span><strong>Modificar y borrar</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion07/02-errores-coherentes/' | relative_url }}"><span aria-hidden="true">07.2</span><strong>Errores coherentes</strong><em>3 niveles · 3 sesiónes</em></a>
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/' | relative_url }}"><span aria-hidden="true">07.3</span><strong>Errores del cliente y reglas</strong><em>2 niveles · 2 sesiónes</em></a>
</div>

## Práctica guiada · CRUD y errores
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarLeccion07</span></div>

El proyecto trae `CambioJuego`, `ConflictoException` y `ErroresRest` a medio hacer. Completa los seis TODO: tres en el controlador y el mapper, dos en `ErroresRest` y la regla del título en el servicio. El comprobador modifica, borra y provoca cada error.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/practica.svg' | relative_url }}" alt="Esquema de la práctica CRUD y errores: tu proyecto, 07-juegos-inicio, después comprobador, ComprobarLeccion07, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 8 / 8." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica CRUD y errores: tu proyecto, 07-juegos-inicio, después comprobador, ComprobarLeccion07, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 8 / 8.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>07-juegos-inicio.zip</code> y completas 6 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarLeccion07</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/07-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (07-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-entrega-1" data-grupo="spring-07-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-entrega-2" data-grupo="spring-07-entrega"><span>La salida de <code>mvn test</code> con los comprobadores 05, 06 y 07 superados.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-entrega-3" data-grupo="spring-07-entrega"><span>La salida de <code>./peticiones.sh</code> con las respuestas de PUT, PATCH, DELETE, 409, 415 y 405.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-entrega-4" data-grupo="spring-07-entrega"><span>Tu explicación de la diferencia entre PUT y PATCH con un ejemplo de PIXEL PLAY.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · No borrar juegos con precio
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">40 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Añade una regla nueva: solo se pueden borrar los juegos gratuitos (precio 0).

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-casa-1" data-grupo="spring-07-casa"><span><code>servicio.eliminar</code> lanza <code>ConflictoException</code> si el precio es mayor que 0.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-casa-2" data-grupo="spring-07-casa"><span><code>DELETE</code> de un juego de pago responde 409 con un <code>detail</code> claro.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-casa-3" data-grupo="spring-07-casa"><span>He creado un juego gratuito y lo he borrado con 204.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-casa-4" data-grupo="spring-07-casa"><span>He explicado por qué la regla va en el servicio y no en el controlador.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El 409 al borrar un juego de pago.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué diferencia hay entre PUT y PATCH?

- a) Ninguna
- b) PUT sustituye el recurso entero; PATCH cambia solo lo que llega
- c) PATCH crea

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** PUT necesita todos los campos; PATCH, solo los que cambian.

</details>

### 2. ¿Qué responde un DELETE con éxito?

- a) 200 con el juego
- b) 204 sin cuerpo
- c) 201

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** No hay nada que devolver.

</details>

### 3. ¿Para qué sirve @RestControllerAdvice?

- a) Para validar
- b) Para manejar en un solo sitio las excepciones de todos los controladores
- c) Para documentar

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Sus @ExceptionHandler se aplican a toda la API.

</details>

### 4. POST con Content-Type text/plain responde…

- a) 400
- b) 415
- c) 405

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Unsupported Media Type: la API solo acepta JSON.

</details>

### 5. ¿Qué código usa la API para un título repetido?

- a) 400
- b) 409
- c) 500

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Conflict: los datos son válidos, pero chocan con lo que ya hay.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. PUT sustituye el juego entero; PATCH cambia solo los campos que llegan.
2. DELETE con éxito: `ResponseEntity.noContent().build()` → 204.
3. `@RestControllerAdvice` + `@ExceptionHandler`: un sitio para todos los errores.
4. ProblemDetail con `errores`: el cliente sabe qué campo corregir.
5. 405 verbo no admitido, 415 formato no admitido, 409 choque con una regla.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#put">PUT</a><a href="{{ '/spring/glosario/' | relative_url }}#patch">PATCH</a><a href="{{ '/spring/glosario/' | relative_url }}#delete">DELETE</a><a href="{{ '/spring/glosario/' | relative_url }}#restcontrolleradvice">@RestControllerAdvice</a><a href="{{ '/spring/glosario/' | relative_url }}#exceptionhandler">@ExceptionHandler</a><a href="{{ '/spring/glosario/' | relative_url }}#problemdetail">ProblemDetail</a><a href="{{ '/spring/glosario/' | relative_url }}#responseentityexceptionhandler">ResponseEntityExceptionHandler</a><a href="{{ '/spring/glosario/' | relative_url }}#409-conflict">409 Conflict</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Añade a los ProblemDetail una propiedad `momento` con la hora del error (`setProperty`).
2. Usa `ResponseStatusException` en lugar de `RecursoNoEncontradoException` en un método y compara las dos respuestas.
3. Haz que el PATCH acepte también el título y comprueba que la regla del 409 sigue funcionando.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccion08/' | relative_url }}">Siguiente lección →</a>
</div>
