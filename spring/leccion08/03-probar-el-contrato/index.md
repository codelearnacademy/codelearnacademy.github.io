---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "08.3 · Probar el contrato"
search_title: "Spring · 08.3 · Probar el contrato"
search_description: "Escribir pruebas con MockMvc y guardar el contrato en un archivo."
permalink: /spring/leccion08/03-probar-el-contrato/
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

# 08.3 · Probar el contrato

<div class="cla-badges"><span class="cla-badge">Lección 08 · sublección 3 de 3</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Escribir pruebas con MockMvc y guardar el contrato en un archivo.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/08-juegos-inicio.zip' | relative_url }}">08-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/01-pruebas-con-mockmvc/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>Pruebas con MockMvc</strong><em>35 min</em></a>
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/02-exportar-openapi-json/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Exportar `openapi.json`</strong><em>20 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Tus pruebas</strong><em>20 min</em></a>
</div>

En total, unos 75 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Tus pruebas
{: #practica-breve }

Completa los TODO 5 y 6 de `JuegoControllerTest` y exporta el contrato.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-3-practica-1" data-grupo="spring-08-3-practica"><span><code>mvn test -Dtest=JuegoControllerTest</code> pasa las tres pruebas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-practica-2" data-grupo="spring-08-3-practica"><span><code>mvn test -Dtest=ExportarContratoTest</code> crea <code>target/openapi.json</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-practica-3" data-grupo="spring-08-3-practica"><span>He abierto <code>openapi.json</code> y he encontrado el ejemplo «Torre de Cristal».</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=JuegoControllerTest
```

Resultado esperado:

```text
[INFO] Tests run: 3, Failures: 0, Errors: 0, Skipped: 0
[INFO]  -- in aula.juegos.JuegoControllerTest
[INFO] BUILD SUCCESS
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-3-cierre-1" data-grupo="spring-08-3-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-cierre-2" data-grupo="spring-08-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-cierre-3" data-grupo="spring-08-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/03-comparar-con-lo-real/' | relative_url }}">← 08.2.3 · Comparar el contrato con lo real</a>
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/01-pruebas-con-mockmvc/' | relative_url }}">08.3.1 · Pruebas con MockMvc →</a>
</div>
