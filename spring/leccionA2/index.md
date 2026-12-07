---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "Seguridad de la API"
search_title: "Spring · Lección A2 · Seguridad de la API"
search_description: "Ahora mismo cualquiera puede borrar el catálogo de PIXEL PLAY con un curl. En esta ampliación añades Spring Security: los usuarios se guardan con su clave cifrada con BCrypt, cada petición trae sus cr"
description: "Distinguir autenticación (quién eres) de autorización (qué puedes hacer)."
permalink: /spring/leccionA2/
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
  <div class="cla-lesson-kicker">Lección A2 · Ampliación · quién puede hacer qué en PIXEL PLAY</div>
  <h1 id="seguridad-de-la-api">Seguridad de la API</h1>
  <p class="cla-lesson-intro">Ahora mismo cualquiera puede borrar el catálogo de PIXEL PLAY con un <code>curl</code>. En esta ampliación añades Spring Security: los usuarios se guardan con su clave cifrada con BCrypt, cada petición trae sus credenciales por HTTP Basic y solo el rol ADMIN puede borrar.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>7 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>7 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarSeguridad</span></div>
    <div class="cla-lesson-stat"><strong>45 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Distinguir autenticación (quién eres) de autorización (qué puedes hacer).
2. Explicar qué hace Spring Security al añadir el starter.
3. Guardar claves con BCrypt y cargar usuarios de la base de datos.
4. Configurar una API sin sesión con HTTP Basic y reglas por verbo y rol.
5. Documentar la seguridad en OpenAPI y probar con «Authorize» en Swagger UI.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 09 terminada; la A1 es recomendable pero no obligatoria. Entregas la práctica guiada <em>API protegida</em> y la misión para casa <em>Rol EDITOR</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/mapa.svg' | relative_url }}" alt="Mapa de la lección A2: un camino con 7 niveles en orden, agrupados por colores en 3 sublecciones: A2.1 Conceptos, con Autenticación y autorización, Spring Security por defecto; A2.2 Usuarios, con Claves con BCrypt, Usuarios en la base de datos; A2.3 Seguridad para APIs, con HTTP Basic sin sesión, Roles: solo ADMIN borra, Swagger UI con autenticación. Al final, la práctica API protegida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección A2: un camino con 7 niveles en orden, agrupados por colores en 3 sublecciones: A2.1 Conceptos, con Autenticación y autorización, Spring Security por defecto; A2.2 Usuarios, con Claves con BCrypt, Usuarios en la base de datos; A2.3 Seguridad para APIs, con HTTP Basic sin sesión, Roles: solo ADMIN borra, Swagger UI con autenticación. Al final, la práctica API protegida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Conceptos</strong><p>En la A2.1 separas autenticación y autorización y ves qué cambia al añadir Spring Security.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Usuarios</strong><p>En la A2.2 guardas los usuarios con su hash BCrypt en la tabla <code>usuarios</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Reglas</strong><p>En la A2.3 decides qué puede hacer cada rol en cada ruta y lo documentas en Swagger.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> leer es libre; escribir pide usuario; borrar, el rol ADMIN.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Conceptos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA2/01-conceptos/01-autenticacion-y-autorizacion/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA2/01-conceptos/02-spring-security-por-defecto/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Conceptos · Usuarios</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA2/01-conceptos/#practica-breve' | relative_url }}">Práctica A2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA2/02-usuarios/01-claves-con-bcrypt/' | relative_url }}">Nivel 2.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:27.3%"></span><span style="--w:45.5%"></span></div><small>15 + 25 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Usuarios</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA2/02-usuarios/02-usuarios-en-la-base-de-datos/' | relative_url }}">Nivel 2.2</a><a class="cla-plan-chip" href="{{ '/spring/leccionA2/02-usuarios/#practica-breve' | relative_url }}">Práctica A2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Seguridad para APIs</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA2/03-seguridad-para-apis/01-http-basic-sin-sesion/' | relative_url }}">Nivel 3.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Seguridad para APIs</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA2/03-seguridad-para-apis/02-roles-solo-admin-borra/' | relative_url }}">Nivel 3.2</a><a class="cla-plan-chip" href="{{ '/spring/leccionA2/03-seguridad-para-apis/03-swagger-con-autenticacion/' | relative_url }}">Nivel 3.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 6</span><strong>Seguridad para APIs · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA2/03-seguridad-para-apis/#practica-breve' | relative_url }}">Práctica A2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccionA2/#autoevaluacion' | relative_url }}">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 7</span><strong>Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA2/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span></div><small>20 = 20 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA2/01-conceptos/' | relative_url }}"><span aria-hidden="true">A2.1</span><strong>Conceptos</strong><em>2 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccionA2/02-usuarios/' | relative_url }}"><span aria-hidden="true">A2.2</span><strong>Usuarios</strong><em>2 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/' | relative_url }}"><span aria-hidden="true">A2.3</span><strong>Seguridad para APIs</strong><em>3 niveles · 3 sesiónes</em></a>
</div>

## Práctica guiada · API protegida
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarSeguridad</span></div>

El proyecto trae la tabla de usuarios y las clases de seguridad a medio hacer (TODO 1 a 6). Hasta completar el TODO 1 la aplicación no arranca: es lo primero. Los comprobadores de la lección 09 siguen funcionando porque envían las credenciales de admin.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/practica.svg' | relative_url }}" alt="Esquema de la práctica API protegida: tu proyecto, A2-juegos-inicio, después comprobador, ComprobarSeguridad, después la api, curl -u ana:ana123. Objetivo: PRUEBAS SUPERADAS: 9 / 9." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica API protegida: tu proyecto, A2-juegos-inicio, después comprobador, ComprobarSeguridad, después la api, curl -u ana:ana123. Objetivo: PRUEBAS SUPERADAS: 9 / 9.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>A2-juegos-inicio.zip</code> y completas 6 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarSeguridad</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (A2-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-entrega-1" data-grupo="spring-A2-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-entrega-2" data-grupo="spring-A2-entrega"><span>La salida de <code>mvn test -Dtest=ComprobarSeguridad</code> con 9 / 9.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-entrega-3" data-grupo="spring-A2-entrega"><span>La tabla de reglas rellenada con <code>curl -u</code> (sin credenciales, ana y admin).</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-entrega-4" data-grupo="spring-A2-entrega"><span>Tu explicación de la diferencia entre 401 y 403 con un ejemplo de PIXEL PLAY.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Rol EDITOR
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">45 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Añade un tercer rol que pueda crear y cambiar juegos, pero no reseñas.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-casa-1" data-grupo="spring-A2-casa"><span>He creado el usuario <code>leo</code> con rol <code>EDITOR</code> en <code>UsuariosIniciales</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-casa-2" data-grupo="spring-A2-casa"><span><code>POST /api/juegos/{id}/resenas</code> responde 403 para <code>leo</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-casa-3" data-grupo="spring-A2-casa"><span>He añadido la regla en <code>SeguridadConfig</code> antes de <code>anyRequest()</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-casa-4" data-grupo="spring-A2-casa"><span>He completado la tabla de reglas con la columna de <code>leo</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El usuario `leo` y el 403 al reseñar.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué responde la API si no envías credenciales a una ruta protegida?

- a) 403
- b) 401
- c) 404

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** 401: no sabe quién eres.

</details>

### 2. ana está autenticada pero intenta borrar. ¿Qué responde?

- a) 401
- b) 403
- c) 204

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** 403: sabe quién eres, pero no puedes hacerlo.

</details>

### 3. ¿Por qué se guarda un hash y no la clave?

- a) Ocupa menos
- b) Si roban la tabla, no tienen las claves
- c) Es más rápido

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** BCrypt es de un solo sentido y lleva sal.

</details>

### 4. ¿Qué significa STATELESS en la API?

- a) Que no guarda juegos
- b) Que no hay sesión: cada petición trae sus credenciales
- c) Que no usa base de datos

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Sin cookies de sesión.

</details>

### 5. ¿Importa el orden de las reglas de authorizeHttpRequests?

- a) No
- b) Sí: gana la primera que encaja
- c) Solo en GET

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Las más concretas, antes; anyRequest(), al final.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Autenticación: quién eres (401 si falla). Autorización: qué puedes hacer (403 si falla).
2. Al añadir el starter, todo queda protegido hasta que configures las reglas.
3. Las claves se guardan con BCrypt: `codificador.encode(clave)`.
4. API sin sesión + HTTP Basic: cada petición trae `Authorization: Basic …`.
5. Reglas por ruta, verbo y rol; la primera que encaja gana.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#autenticacion">Autenticación</a><a href="{{ '/spring/glosario/' | relative_url }}#autorizacion">Autorización</a><a href="{{ '/spring/glosario/' | relative_url }}#spring-security">Spring Security</a><a href="{{ '/spring/glosario/' | relative_url }}#hash">Hash</a><a href="{{ '/spring/glosario/' | relative_url }}#bcrypt">BCrypt</a><a href="{{ '/spring/glosario/' | relative_url }}#http-basic">HTTP Basic</a><a href="{{ '/spring/glosario/' | relative_url }}#sin-sesion">Sin sesión</a><a href="{{ '/spring/glosario/' | relative_url }}#rol">Rol</a><a href="{{ '/spring/glosario/' | relative_url }}#401-unauthorized">401 Unauthorized</a><a href="{{ '/spring/glosario/' | relative_url }}#403-forbidden">403 Forbidden</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Devuelve los 401 y 403 como ProblemDetail con un `AuthenticationEntryPoint` y un `AccessDeniedHandler`.
2. Lee sobre JWT y explica en un párrafo qué cambiaría respecto a HTTP Basic.
3. Sustituye `hasRole` por `@PreAuthorize("hasRole('ADMIN')")` en el método `eliminar`.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccionA3/' | relative_url }}">Siguiente lección →</a>
</div>
