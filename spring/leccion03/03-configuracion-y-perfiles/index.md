---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "03.3 · Configuración y perfiles"
search_title: "Spring · 03.3 · Configuración y perfiles"
search_description: "Configurar la aplicación desde fuera del código y cambiar de configuración con perfiles."
permalink: /spring/leccion03/03-configuracion-y-perfiles/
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

# 03.3 · Configuración y perfiles

<div class="cla-badges"><span class="cla-badge">Lección 03 · sublección 3 de 3</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Configurar la aplicación desde fuera del código y cambiar de configuración con perfiles.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/03-juegos-inicio.zip' | relative_url }}">03-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/01-properties-yaml-y-value/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>Propiedades, YAML y `@Value`</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/02-perfiles-dev-y-test/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Perfiles dev y test</strong><em>30 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Arranque de la API completo</strong><em>15 min</em></a>
</div>

En total, unos 75 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Arranque de la API completo
{: #practica-breve }

Completa los TODO 2, 3 y 4 y deja el comprobador en 7 / 7.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-3-practica-1" data-grupo="spring-03-3-practica"><span><code>application.properties</code> tiene <code>pixelplay.max-jugadores=4</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-practica-2" data-grupo="spring-03-3-practica"><span><code>BienvenidaRunner</code> lee la propiedad con <code>@Value</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-practica-3" data-grupo="spring-03-3-practica"><span><code>application-test.yml</code> tiene <code>entorno: pruebas</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-practica-4" data-grupo="spring-03-3-practica"><span>El comprobador da 7 / 7.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarArranque
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 03 · Arranque y configuración ===
[ OK ]   JuegosApplication tiene @SpringBootApplication (TODO 1)
[ OK ]   application.properties define pixelplay.max-jugadores=4 (TODO 2)
[ OK ]   El perfil dev usa el puerto 8080
[ OK ]   application-test.yml tiene entorno: pruebas debajo de pixelplay (TODO 4)
[ OK ]   La aplicación arranca con el perfil test
[ OK ]   Con el perfil test, la bienvenida es «PIXEL PLAY · entorno pruebas · máximo 4 jugadores por partida»
[ OK ]   Con el perfil test, Tomcat escucha en un puerto libre elegido por Spring (no el 8080)
PRUEBAS SUPERADAS: 7 / 7
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-3-cierre-1" data-grupo="spring-03-3-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-cierre-2" data-grupo="spring-03-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-cierre-3" data-grupo="spring-03-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/02-como-arranca/03-tomcat-embebido-y-jar/' | relative_url }}">← 03.2.3 · Tomcat embebido y JAR ejecutable</a>
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/01-properties-yaml-y-value/' | relative_url }}">03.3.1 · Propiedades, YAML y <code>@Value</code> →</a>
</div>
