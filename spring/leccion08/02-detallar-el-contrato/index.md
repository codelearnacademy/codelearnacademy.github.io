---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "08.2 · Detallar el contrato"
search_title: "Spring · 08.2 · Detallar el contrato"
search_description: "Documentar cada código de respuesta y añadir ejemplos, y comprobar que el contrato dice la verdad."
permalink: /spring/leccion08/02-detallar-el-contrato/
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

# 08.2 · Detallar el contrato

<div class="cla-badges"><span class="cla-badge">Lección 08 · sublección 2 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Documentar cada código de respuesta y añadir ejemplos, y comprobar que el contrato dice la verdad.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/08-juegos-inicio.zip' | relative_url }}">08-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/01-apiresponse/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>`@ApiResponse` para cada código</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/02-schema-y-ejemplos/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>`@Schema` y ejemplos</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/03-comparar-con-lo-real/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>Comparar el contrato con lo real</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Contrato detallado</strong><em>20 min</em></a>
</div>

En total, unos 100 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Contrato detallado
{: #practica-breve }

Completa los TODO 2, 3 y 4.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-2-practica-1" data-grupo="spring-08-2-practica"><span>El POST documenta 201, 400 y 409.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-practica-2" data-grupo="spring-08-2-practica"><span><code>GET /api/juegos/{id}</code> documenta el 404.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-practica-3" data-grupo="spring-08-2-practica"><span>«Try it out» del POST trae «Torre de Cristal» como ejemplo.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarLeccion08
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 08 · Contrato OpenAPI ===
[ OK ]   GET /v3/api-docs responde 200 con el título de PIXEL PLAY
[ OK ]   Las operaciones están agrupadas en la etiqueta «Juegos» (TODO 1)
[ OK ]   El POST tiene el resumen «Crea un juego» (TODO 2)
[ OK ]   El POST documenta las respuestas 201, 400 y 409 (TODO 2)
[ OK ]   GET /api/juegos/{id} documenta el 404 (TODO 3)
[ OK ]   El esquema JuegoRequest trae el ejemplo «Torre de Cristal» en titulo (TODO 4)
[ OK ]   El contrato recoge las restricciones del record (titulo con maxLength 80)
[ OK ]   Swagger UI responde en /swagger-ui/index.html
PRUEBAS SUPERADAS: 8 / 8
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-2-cierre-1" data-grupo="spring-08-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-cierre-2" data-grupo="spring-08-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-cierre-3" data-grupo="spring-08-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/03-tag-y-operation/' | relative_url }}">← 08.1.3 · <code>@Tag</code> y <code>@Operation</code></a>
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/01-apiresponse/' | relative_url }}">08.2.1 · <code>@ApiResponse</code> para cada código →</a>
</div>
