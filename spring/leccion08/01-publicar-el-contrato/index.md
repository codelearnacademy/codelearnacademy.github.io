---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "08.1 · Publicar el contrato"
search_title: "Spring · 08.1 · Publicar el contrato"
search_description: "Generar el contrato OpenAPI con springdoc, verlo en Swagger UI y agrupar las operaciones."
permalink: /spring/leccion08/01-publicar-el-contrato/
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

# 08.1 · Publicar el contrato

<div class="cla-badges"><span class="cla-badge">Lección 08 · sublección 1 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Generar el contrato OpenAPI con springdoc, verlo en Swagger UI y agrupar las operaciones.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/01-openapi-y-swagger/' | relative_url }}"><span aria-hidden="true">1.1</span><strong>OpenAPI y Swagger UI</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/02-springdoc-y-prod/' | relative_url }}"><span aria-hidden="true">1.2</span><strong>springdoc y el perfil de producción</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/03-tag-y-operation/' | relative_url }}"><span aria-hidden="true">1.3</span><strong>`@Tag` y `@Operation`</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Contrato publicado</strong><em>15 min</em></a>
</div>

En total, unos 85 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Contrato publicado
{: #practica-breve }

Arranca la API, abre Swagger UI y completa el TODO 1.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-1-practica-1" data-grupo="spring-08-1-practica"><span>http://localhost:8080/v3/api-docs muestra el contrato.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-practica-2" data-grupo="spring-08-1-practica"><span>Swagger UI muestra la etiqueta «Juegos».</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-practica-3" data-grupo="spring-08-1-practica"><span>Con el perfil <code>prod</code>, <code>/v3/api-docs</code> responde 404.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-1-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-1-cierre-1" data-grupo="spring-08-1-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-cierre-2" data-grupo="spring-08-1-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-cierre-3" data-grupo="spring-08-1-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-1-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/' | relative_url }}">← Lección 08</a>
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/01-openapi-y-swagger/' | relative_url }}">08.1.1 · OpenAPI y Swagger UI →</a>
</div>
