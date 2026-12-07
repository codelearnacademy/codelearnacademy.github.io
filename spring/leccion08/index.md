---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "Documentar y probar el contrato"
search_title: "Spring · Lección 08 · Documentar y probar el contrato"
search_description: "La API funciona, pero quien la use necesita saber qué rutas hay, qué envía cada una y qué puede responder. En esta lección publicas ese contrato con OpenAPI y Swagger UI, lo detallas con anotaciones y"
description: "Explicar qué es OpenAPI y qué relación tiene con Swagger UI."
permalink: /spring/leccion08/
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
  <div class="cla-lesson-kicker">Lección 08 · Plataforma PIXEL PLAY · el contrato que otros leen</div>
  <h1 id="documentar-y-probar-el-contrato">Documentar y probar el contrato</h1>
  <p class="cla-lesson-intro">La API funciona, pero quien la use necesita saber qué rutas hay, qué envía cada una y qué puede responder. En esta lección publicas ese contrato con OpenAPI y Swagger UI, lo detallas con anotaciones y escribes tus propias pruebas con MockMvc para comprobar que el contrato y la API dicen lo mismo.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>6 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>8 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarLeccion08</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Explicar qué es OpenAPI y qué relación tiene con Swagger UI.
2. Añadir springdoc y desactivar el contrato en el perfil de producción.
3. Describir operaciones con `@Tag`, `@Operation` y `@ApiResponse`.
4. Añadir ejemplos y descripciones a los DTO con `@Schema`.
5. Escribir pruebas con MockMvc y exportar el contrato a `openapi.json`.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 07 terminada (el ZIP de inicio ya la trae resuelta). Entregas la práctica guiada <em>Contrato de la API</em> y la misión para casa <em>Documentar el PATCH</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/mapa.svg' | relative_url }}" alt="Mapa de la lección 08: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 08.1 Publicar el contrato, con OpenAPI y Swagger UI, springdoc y el perfil de producción, @Tag y @Operation; 08.2 Detallar el contrato, con @ApiResponse para cada código, @Schema y ejemplos, Comparar el contrato con lo real; 08.3 Probar el contrato, con Pruebas con MockMvc, Exportar openapi.json. Al final, la práctica Contrato de la API." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 08: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 08.1 Publicar el contrato, con OpenAPI y Swagger UI, springdoc y el perfil de producción, @Tag y @Operation; 08.2 Detallar el contrato, con @ApiResponse para cada código, @Schema y ejemplos, Comparar el contrato con lo real; 08.3 Probar el contrato, con Pruebas con MockMvc, Exportar openapi.json. Al final, la práctica Contrato de la API.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Publicar</strong><p>En la 08.1 springdoc genera el contrato a partir del código y Swagger UI lo muestra.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Detallar</strong><p>En la 08.2 documentas respuestas y ejemplos y comparas el contrato con lo que hace la API.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Probar</strong><p>En la 08.3 escribes pruebas con MockMvc y guardas el contrato en un archivo.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el código es la fuente; el contrato, su descripción; las pruebas, la garantía de que coinciden.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Publicar el contrato</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion08/01-publicar-el-contrato/01-openapi-y-swagger/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion08/01-publicar-el-contrato/02-springdoc-y-prod/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Publicar el contrato</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion08/01-publicar-el-contrato/03-tag-y-operation/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion08/01-publicar-el-contrato/#practica-breve' | relative_url }}">Práctica 08.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Detallar el contrato</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion08/02-detallar-el-contrato/01-apiresponse/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion08/02-detallar-el-contrato/02-schema-y-ejemplos/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Detallar el contrato</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion08/02-detallar-el-contrato/03-comparar-con-lo-real/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion08/02-detallar-el-contrato/#practica-breve' | relative_url }}">Práctica 08.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Probar el contrato</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion08/03-probar-el-contrato/01-pruebas-con-mockmvc/' | relative_url }}">Nivel 3.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion08/03-probar-el-contrato/02-exportar-openapi-json/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:63.6%"></span><span style="--w:36.4%"></span></div><small>35 + 20 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 6</span><strong>Probar el contrato · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion08/03-probar-el-contrato/#practica-breve' | relative_url }}">Práctica 08.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion08/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccion08/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>20 + 15 + 20 = 55 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/' | relative_url }}"><span aria-hidden="true">08.1</span><strong>Publicar el contrato</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/' | relative_url }}"><span aria-hidden="true">08.2</span><strong>Detallar el contrato</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/' | relative_url }}"><span aria-hidden="true">08.3</span><strong>Probar el contrato</strong><em>2 niveles · 2 sesiónes</em></a>
</div>

## Práctica guiada · Contrato de la API
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarLeccion08</span></div>

El proyecto ya tiene springdoc, la clase `OpenApiConfig` y el perfil `prod`. Completa los cuatro TODO de anotaciones y las dos pruebas de `JuegoControllerTest`. El comprobador lee `/v3/api-docs` y te dice qué falta en el contrato.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/practica.svg' | relative_url }}" alt="Esquema de la práctica Contrato de la API: tu proyecto, 08-juegos-inicio, después comprobador, ComprobarLeccion08, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 8 / 8." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Contrato de la API: tu proyecto, 08-juegos-inicio, después comprobador, ComprobarLeccion08, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 8 / 8.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>08-juegos-inicio.zip</code> y completas 6 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarLeccion08</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/08-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (08-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-entrega-1" data-grupo="spring-08-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-entrega-2" data-grupo="spring-08-entrega"><span>La salida de <code>mvn test</code> con todos los comprobadores y tus pruebas en verde.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-entrega-3" data-grupo="spring-08-entrega"><span>El archivo <code>target/openapi.json</code> generado con <code>ExportarContratoTest</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-entrega-4" data-grupo="spring-08-entrega"><span>Una captura de Swagger UI con la operación POST desplegada y sus tres respuestas.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Documentar el PATCH
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">40 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Completa el contrato de la operación que más dudas genera.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-casa-1" data-grupo="spring-08-casa"><span><code>PATCH /api/juegos/{id}</code> documenta 200, 400 y 404 con <code>@ApiResponse</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-casa-2" data-grupo="spring-08-casa"><span><code>CambioJuego</code> tiene <code>@Schema</code> con ejemplo y una descripción que explica que los campos son opcionales.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-casa-3" data-grupo="spring-08-casa"><span>He añadido una prueba MockMvc del PATCH a <code>JuegoControllerTest</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-casa-4" data-grupo="spring-08-casa"><span>He comparado el <code>openapi.json</code> antes y después con un comparador de textos.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El PATCH documentado con sus tres respuestas.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué es OpenAPI?

- a) Una librería de Java
- b) Un formato estándar para describir APIs REST
- c) Un servidor

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Swagger UI es una página que muestra ese formato.

</details>

### 2. ¿De dónde saca springdoc las rutas?

- a) De un archivo que escribes a mano
- b) De los controladores y sus anotaciones al arrancar
- c) De la base de datos

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Lee el código: por eso el contrato sigue al código.

</details>

### 3. ¿Qué anotación documenta un código de respuesta?

- a) @Operation
- b) @ApiResponse
- c) @Tag

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Una por código: 201, 400, 409…

</details>

### 4. ¿Para qué sirve @Schema(example = …)?

- a) Para validar
- b) Para que Swagger UI muestre un ejemplo del campo
- c) Para cambiar el JSON

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Documenta; la validación sigue en @NotBlank, @Pattern…

</details>

### 5. ¿Qué hace MockMvc?

- a) Lanza peticiones a la API sin abrir un puerto
- b) Sustituye la base de datos
- c) Genera el contrato

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Las pruebas comprueban código, cabeceras y JSON.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. OpenAPI describe la API; Swagger UI la muestra y deja probarla.
2. springdoc genera el contrato a partir del código; en producción se desactiva.
3. `@Tag` agrupa, `@Operation` resume y `@ApiResponse` documenta cada código.
4. `@Schema` añade ejemplos; las restricciones salen solas de la validación.
5. MockMvc prueba la API; `openapi.json` guarda el contrato.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#openapi">OpenAPI</a><a href="{{ '/spring/glosario/' | relative_url }}#contrato">Contrato</a><a href="{{ '/spring/glosario/' | relative_url }}#springdoc">springdoc</a><a href="{{ '/spring/glosario/' | relative_url }}#tag">@Tag</a><a href="{{ '/spring/glosario/' | relative_url }}#operation">@Operation</a><a href="{{ '/spring/glosario/' | relative_url }}#apiresponse">@ApiResponse</a><a href="{{ '/spring/glosario/' | relative_url }}#schema">@Schema</a><a href="{{ '/spring/glosario/' | relative_url }}#mockmvc">MockMvc</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Exporta el contrato en YAML pidiendo `/v3/api-docs.yaml` y compáralo con el JSON.
2. Genera con https://editor.swagger.io un cliente en JavaScript a partir de `openapi.json`.
3. Escribe una prueba con `@WebMvcTest(JuegoController.class)` y un servicio simulado: la verás en la lección A1.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccion09/' | relative_url }}">Siguiente lección →</a>
</div>
