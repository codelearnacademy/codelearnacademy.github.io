---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "A2.3 · Seguridad para APIs"
search_title: "Spring · A2.3 · Seguridad para APIs"
search_description: "Configurar HTTP Basic sin sesión, reglas por rol y la seguridad en Swagger UI."
permalink: /spring/leccionA2/03-seguridad-para-apis/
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

# A2.3 · Seguridad para APIs

<div class="cla-badges"><span class="cla-badge">Lección A2 · sublección 3 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">3 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Configurar HTTP Basic sin sesión, reglas por rol y la seguridad en Swagger UI.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }}">A2-juegos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/01-http-basic-sin-sesion/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>HTTP Basic sin sesión</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/02-roles-solo-admin-borra/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Roles: solo ADMIN borra</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/03-swagger-con-autenticacion/' | relative_url }}"><span aria-hidden="true">3.3</span><strong>Swagger UI con autenticación</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · API protegida completa</strong><em>25 min</em></a>
</div>

En total, unos 110 minutos: 3 sesiónes de 55 minutos.

## Práctica breve · API protegida completa
{: #practica-breve }

Completa los TODO 2, 3 y 6 y deja el comprobador en 9 / 9.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-3-practica-1" data-grupo="spring-A2-3-practica"><span>POST sin credenciales responde 401.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-practica-2" data-grupo="spring-A2-3-practica"><span>DELETE como ana responde 403 y como admin 204.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-practica-3" data-grupo="spring-A2-3-practica"><span>Swagger UI muestra «Authorize».</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-practica-4" data-grupo="spring-A2-3-practica"><span>El comprobador da 9 / 9.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarSeguridad
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN A2 · Seguridad ===
[ OK ]   El codificador de claves es BCrypt (TODO 1)
[ OK ]   La clave de admin se guarda como hash BCrypt, no en claro (TODO 5)
[ OK ]   GET /api/juegos sin credenciales responde 200: leer es libre
[ OK ]   POST sin credenciales responde 401 (TODO 2)
[ OK ]   POST con una clave incorrecta responde 401
[ OK ]   POST como ana (JUGADOR) responde 201 (TODO 2 y 4)
[ OK ]   DELETE como ana responde 403: solo ADMIN borra (TODO 3)
[ OK ]   DELETE como admin responde 204
[ OK ]   El contrato OpenAPI declara el esquema de seguridad basic (TODO 6)
PRUEBAS SUPERADAS: 9 / 9
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-3-cierre-1" data-grupo="spring-A2-3-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-cierre-2" data-grupo="spring-A2-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-cierre-3" data-grupo="spring-A2-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/02-usuarios/02-usuarios-en-la-base-de-datos/' | relative_url }}">← A2.2.2 · Usuarios en la base de datos</a>
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/01-http-basic-sin-sesion/' | relative_url }}">A2.3.1 · HTTP Basic sin sesión →</a>
</div>
