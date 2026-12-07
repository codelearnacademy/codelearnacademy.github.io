---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "El controlador REST: consultar"
search_title: "Spring · Lección 05 · El controlador REST: consultar"
search_description: "En la lección 04 usaste la API terminada. Ahora empiezas a construirla: el proyecto juegos de la lección 03 ya trae el modelo, el repositorio en memoria y el servicio, y tú escribes el controlador que"
description: "Explicar qué hace @RestController y en qué se diferencia de @Controller."
permalink: /spring/leccion05/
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
  <div class="cla-lesson-kicker">Lección 05 · Plataforma PIXEL PLAY · tu primera API</div>
  <h1 id="el-controlador-rest-consultar">El controlador REST: consultar</h1>
  <p class="cla-lesson-intro">En la lección 04 usaste la API terminada. Ahora empiezas a construirla: el proyecto <code>juegos</code> de la lección 03 ya trae el modelo, el repositorio en memoria y el servicio, y tú escribes el controlador que responde a <code>GET /api/juegos</code>, <code>GET /api/juegos/2</code> y <code>GET /api/juegos?genero=Aventura</code>.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>2 sublecciones</strong><span>7 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarLeccion05</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Explicar qué hace `@RestController` y en qué se diferencia de `@Controller`.
2. Asociar URL a métodos con `@RequestMapping` y `@GetMapping`.
3. Separar responsabilidades: el controlador traduce HTTP y el servicio decide.
4. Leer datos de la URL con `@PathVariable` y `@RequestParam`.
5. Responder 404 cuando un juego no existe y reconocer el 400 de una petición que no encaja.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas las lecciones 03 y 04 terminadas. Entregas la práctica guiada <em>Consultar juegos</em> y la misión para casa <em>Juegos por desarrolladora</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/mapa.svg' | relative_url }}" alt="Mapa de la lección 05: un camino con 7 niveles en orden, agrupados por colores en 2 sublecciones: 05.1 El controlador, con @RestController frente a @Controller, @RequestMapping y @GetMapping, El controlador delega en el servicio; 05.2 Consultar, con GET de la colección, @PathVariable y el 404, Filtrar con @RequestParam, Peticiones que no encajan. Al final, la práctica Consultar juegos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 05: un camino con 7 niveles en orden, agrupados por colores en 2 sublecciones: 05.1 El controlador, con @RestController frente a @Controller, @RequestMapping y @GetMapping, El controlador delega en el servicio; 05.2 Consultar, con GET de la colección, @PathVariable y el 404, Filtrar con @RequestParam, Peticiones que no encajan. Al final, la práctica Consultar juegos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El controlador</strong><p>En la 05.1 creas <code>JuegoController</code>, lo enlazas a <code>/api/juegos</code> y lo conectas con el servicio.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Las consultas</strong><p>En la 05.2 escribes los GET: la colección, un juego por su id y el filtro por género.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Las capas</strong><p>Controlador, servicio y repositorio: cada uno con su responsabilidad.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la petición entra por el controlador, la regla está en el servicio y los datos, en el repositorio.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>El controlador</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion05/01-el-controlador/01-restcontroller-y-controller/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion05/01-el-controlador/02-requestmapping/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>El controlador</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion05/01-el-controlador/03-el-controlador-delega-en-el-servicio/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion05/01-el-controlador/#practica-breve' | relative_url }}">Práctica 05.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Consultar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion05/02-consultar/01-get-de-la-coleccion/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion05/02-consultar/02-pathvariable-y-404/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:54.5%"></span></div><small>20 + 30 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Consultar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion05/02-consultar/03-requestparam/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion05/02-consultar/04-peticiones-que-no-encajan/' | relative_url }}">Nivel 2.4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 5</span><strong>Consultar · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion05/02-consultar/#practica-breve' | relative_url }}">Práctica 05.2</a><a class="cla-plan-chip" href="{{ '/spring/leccion05/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccion05/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:27.3%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>15 + 15 + 20 = 50 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion05/01-el-controlador/' | relative_url }}"><span aria-hidden="true">05.1</span><strong>El controlador</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion05/02-consultar/' | relative_url }}"><span aria-hidden="true">05.2</span><strong>Consultar</strong><em>4 niveles · 3 sesiónes</em></a>
</div>

## Práctica guiada · Consultar juegos
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarLeccion05</span></div>

El proyecto de inicio arranca, pero `GET /api/juegos` todavía no existe. Completa los cinco TODO del controlador y del servicio. El comprobador lanza las peticiones con MockMvc y te dice qué falta.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/practica.svg' | relative_url }}" alt="Esquema de la práctica Consultar juegos: tu proyecto, 05-juegos-inicio, después comprobador, ComprobarLeccion05, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 7 / 7." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Consultar juegos: tu proyecto, 05-juegos-inicio, después comprobador, ComprobarLeccion05, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 7 / 7.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>05-juegos-inicio.zip</code> y completas 5 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarLeccion05</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/05-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (05-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-entrega-1" data-grupo="spring-05-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-entrega-2" data-grupo="spring-05-entrega"><span>La salida de <code>mvn test -Dtest=ComprobarLeccion05</code> con 7 / 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-entrega-3" data-grupo="spring-05-entrega"><span>La salida de <code>curl -i</code> para la colección, el juego 2 y el juego 99.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-entrega-4" data-grupo="spring-05-entrega"><span>Tu explicación de qué hace cada capa en <code>GET /api/juegos/2</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Juegos por desarrolladora
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">40 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Añade un filtro nuevo sin romper los que ya funcionan.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-casa-1" data-grupo="spring-05-casa"><span><code>GET /api/juegos?desarrolladora=estudio píxel</code> devuelve los dos juegos de Estudio Píxel.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-casa-2" data-grupo="spring-05-casa"><span>El filtro está en el servicio, no en el controlador.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-casa-3" data-grupo="spring-05-casa"><span>Los dos filtros juntos (<code>genero</code> y <code>desarrolladora</code>) funcionan.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-casa-4" data-grupo="spring-05-casa"><span>El comprobador de la lección sigue en 7 / 7.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El filtro por desarrolladora funciona solo.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué devuelve un método de un @RestController?

- a) El nombre de una página HTML
- b) Los datos, que Spring convierte a JSON
- c) Siempre un String

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** @RestController = @Controller + @ResponseBody.

</details>

### 2. ¿Qué anotación lee el 2 de /api/juegos/2?

- a) @RequestParam
- b) @PathVariable
- c) @RequestBody

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** La variable de la ruta `{id}`.

</details>

### 3. ¿Y el Aventura de /api/juegos?genero=Aventura?

- a) @RequestParam
- b) @PathVariable
- c) @Value

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Los parámetros de consulta van tras `?`.

</details>

### 4. ¿Dónde va la regla «si no existe, error»?

- a) En el controlador
- b) En el servicio
- c) En el modelo

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** El servicio lanza la excepción; Spring la convierte en 404.

</details>

### 5. ¿Qué responde GET /api/juegos/abc?

- a) 404
- b) 400
- c) 500

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** abc no se puede convertir a long: la petición no encaja.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. `@RestController`: los métodos devuelven datos y Spring los escribe en JSON.
2. `@RequestMapping("/api/juegos")` en la clase; `@GetMapping` en cada método.
3. El controlador traduce HTTP; el servicio decide; el repositorio guarda.
4. `@PathVariable` lee `{id}`; `@RequestParam` lee `?genero=`.
5. Excepción con `@ResponseStatus(NOT_FOUND)` → 404; tipo que no encaja → 400.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#controlador-rest">Controlador REST</a><a href="{{ '/spring/glosario/' | relative_url }}#restcontroller">@RestController</a><a href="{{ '/spring/glosario/' | relative_url }}#requestmapping">@RequestMapping</a><a href="{{ '/spring/glosario/' | relative_url }}#getmapping">@GetMapping</a><a href="{{ '/spring/glosario/' | relative_url }}#pathvariable">@PathVariable</a><a href="{{ '/spring/glosario/' | relative_url }}#requestparam">@RequestParam</a><a href="{{ '/spring/glosario/' | relative_url }}#capa">Capa</a><a href="{{ '/spring/glosario/' | relative_url }}#responsestatus">@ResponseStatus</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Devuelve la colección ordenada por precio con `?orden=precio`.
2. Añade `GET /api/juegos/generos`, que devuelve la lista de géneros sin repetir. ¿Por qué hay que declararlo antes que `/{id}`… o no hace falta?
3. Lee en la documentación de Spring qué hace `@ResponseBody` y por qué `@RestController` lo incluye.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccion06/' | relative_url }}">Siguiente lección →</a>
</div>
