---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "03.2 · Cómo arranca"
search_title: "Spring · 03.2 · Cómo arranca"
search_description: "Seguir el arranque desde main hasta que Tomcat escucha, y arrancar la aplicación de dos formas."
permalink: /spring/leccion03/02-como-arranca/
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

# 03.2 · Cómo arranca

<div class="cla-badges"><span class="cla-badge">Lección 03 · sublección 2 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Seguir el arranque desde `main` hasta que Tomcat escucha, y arrancar la aplicación de dos formas.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/03-juegos-inicio.zip' | relative_url }}">03-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion03/02-como-arranca/01-springbootapplication/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>`@SpringBootApplication`</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion03/02-como-arranca/02-autoconfiguracion-y-convencion/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>Autoconfiguración y convención</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion03/02-como-arranca/03-tomcat-embebido-y-jar/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>Tomcat embebido y JAR ejecutable</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Arrancar la API</strong><em>15 min</em></a>
</div>

En total, unos 85 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Arrancar la API
{: #practica-breve }

Completa el TODO 1, arranca con Maven y después como JAR.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-2-practica-1" data-grupo="spring-03-2-practica"><span><code>JuegosApplication</code> tiene <code>@SpringBootApplication</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-practica-2" data-grupo="spring-03-2-practica"><span><code>mvn spring-boot:run</code> muestra <code>Tomcat started on port 8080</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-practica-3" data-grupo="spring-03-2-practica"><span><code>java -jar target/juegos-0.0.1.jar</code> arranca igual.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarArranque
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-2-cierre-1" data-grupo="spring-03-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-cierre-2" data-grupo="spring-03-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-cierre-3" data-grupo="spring-03-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/03-pom-parent-bom-y-starters/' | relative_url }}">← 03.1.3 · El <code>pom.xml</code>: parent, BOM y starters</a>
  <a href="{{ '/spring/leccion03/02-como-arranca/01-springbootapplication/' | relative_url }}">03.2.1 · <code>@SpringBootApplication</code> →</a>
</div>
