---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "A3.4 · CI/CD"
search_title: "Spring · A3.4 · CI/CD"
search_description: "Probar cada cambio automáticamente y publicar la imagen."
permalink: /spring/leccionA3/04-ci-cd/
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

# A3.4 · CI/CD

<div class="cla-badges"><span class="cla-badge">Lección A3 · sublección 4 de 4</span><span class="cla-badge">2 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Probar cada cambio automáticamente y publicar la imagen.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }}">A3-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA3/04-ci-cd/01-integracion-continua/' | relative_url }}"><span aria-hidden="true">4.1</span><strong>Integración continua con GitHub Actions</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccionA3/04-ci-cd/02-publicar-la-imagen/' | relative_url }}"><span aria-hidden="true">4.2</span><strong>Publicar la imagen</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Lista para desplegar completa</strong><em>20 min</em></a>
</div>

En total, unos 75 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Lista para desplegar completa
{: #practica-breve }

Completa el TODO 7 y deja el comprobador en 8 / 8.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-4-practica-1" data-grupo="spring-A3-4-practica"><span><code>ci.yml</code> ejecuta <code>mvn -B test</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-practica-2" data-grupo="spring-A3-4-practica"><span>El comprobador da 8 / 8.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-practica-3" data-grupo="spring-A3-4-practica"><span>Si tienes GitHub: la pestaña Actions muestra el flujo en verde.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-4-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarDespliegue
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN A3 · Configuración, observación y despliegue ===
[ OK ]   Las claves están en el record UsuariosProperties (TODO 1)
[ OK ]   La clave de admin sale de la variable PIXELPLAY_ADMIN_CLAVE (TODO 2)
[ OK ]   /actuator/health responde UP sin credenciales
[ OK ]   /actuator/metrics pide el rol ADMIN
[ OK ]   La métrica pixelplay.juegos vale 3 con el perfil memoria (TODO 3 y 4)
[ OK ]   El Dockerfile tiene una etapa final con el JRE 21 y un usuario sin privilegios (TODO 5)
[ OK ]   compose.yaml espera a que PostgreSQL esté listo (TODO 6)
[ OK ]   El flujo de CI ejecuta las pruebas (TODO 7)
PRUEBAS SUPERADAS: 8 / 8
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-4-cierre-1" data-grupo="spring-A3-4-cierre"><span>He completado los 2 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-cierre-2" data-grupo="spring-A3-4-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-cierre-3" data-grupo="spring-A3-4-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-4-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/03-contenedores/03-healthcheck/' | relative_url }}">← A3.3.3 · Healthchecks: arrancar en orden</a>
  <a href="{{ '/spring/leccionA3/04-ci-cd/01-integracion-continua/' | relative_url }}">A3.4.1 · Integración continua con GitHub Actions →</a>
</div>
