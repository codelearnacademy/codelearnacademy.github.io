---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Configurar, observar y desplegar"
search_title: "Spring · Lección A3 · Configurar, observar y desplegar"
search_description: "La API funciona en tu ordenador. En esta ampliación la preparas para vivir en un servidor: la configuración y las claves salen del código, la aplicación cuenta cómo está con Actuator y Micrometer, se "
description: "Sacar la configuración y los secretos del código con variables de entorno."
permalink: /spring/leccionA3/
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
  <div class="cla-lesson-kicker">Lección A3 · Ampliación · PIXEL PLAY fuera del aula</div>
  <h1 id="configurar-observar-y-desplegar">Configurar, observar y desplegar</h1>
  <p class="cla-lesson-intro">La API funciona en tu ordenador. En esta ampliación la preparas para vivir en un servidor: la configuración y las claves salen del código, la aplicación cuenta cómo está con Actuator y Micrometer, se empaqueta en una imagen Docker junto a PostgreSQL y cada push pasa las pruebas en GitHub Actions.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>9 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>4 sublecciones</strong><span>11 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarDespliegue</span></div>
    <div class="cla-lesson-stat"><strong>50 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Sacar la configuración y los secretos del código con variables de entorno.
2. Agrupar propiedades en un record con `@ConfigurationProperties`.
3. Observar la aplicación con registros, Actuator y una métrica propia de Micrometer.
4. Construir una imagen Docker y levantar la API con PostgreSQL en Docker Compose.
5. Ejecutar las pruebas en cada push con GitHub Actions y publicar la imagen.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la ampliación A2 terminada. Docker es necesario para la sublección A3.3; GitHub, para la A3.4. Entregas la práctica guiada <em>Lista para desplegar</em> y la misión para casa <em>Perfil de producción</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/mapa.svg' | relative_url }}" alt="Mapa de la lección A3: un camino con 11 niveles en orden, agrupados por colores en 4 sublecciones: A3.1 Configuración externa, con De dónde sale la configuración, Variables de entorno y secretos, @ConfigurationProperties; A3.2 Observar, con Registros con SLF4J, Actuator y /actuator/health, Métricas con Micrometer; A3.3 Contenedores, con Dockerfile en dos etapas, Docker Compose y PostgreSQL, Healthchecks: arrancar en orden; A3.4 CI/CD, con Integración continua con GitHub Actions, Publicar la imagen. Al final, la práctica Lista para desplegar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección A3: un camino con 11 niveles en orden, agrupados por colores en 4 sublecciones: A3.1 Configuración externa, con De dónde sale la configuración, Variables de entorno y secretos, @ConfigurationProperties; A3.2 Observar, con Registros con SLF4J, Actuator y /actuator/health, Métricas con Micrometer; A3.3 Contenedores, con Dockerfile en dos etapas, Docker Compose y PostgreSQL, Healthchecks: arrancar en orden; A3.4 CI/CD, con Integración continua con GitHub Actions, Publicar la imagen. Al final, la práctica Lista para desplegar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Configurar</strong><p>En la A3.1 las claves salen del código y van a variables de entorno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Observar</strong><p>En la A3.2 la API dice cómo está: registros, salud y métricas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Desplegar</strong><p>En la A3.3 y la A3.4 la API viaja en una imagen y se prueba sola en cada push.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el mismo JAR en cualquier sitio; lo que cambia es la configuración.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Configuración externa</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/01-configuracion-externa/01-de-donde-sale-la-configuracion/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/01-configuracion-externa/02-variables-de-entorno-y-secretos/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Configuración externa</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/01-configuracion-externa/03-configurationproperties/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/01-configuracion-externa/#practica-breve' | relative_url }}">Práctica A3.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Observar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/02-observar/01-registros/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/02-observar/02-actuator-y-health/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Observar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/02-observar/03-metricas-con-micrometer/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/02-observar/#practica-breve' | relative_url }}">Práctica A3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Contenedores</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/03-contenedores/01-dockerfile-en-dos-etapas/' | relative_url }}">Nivel 3.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 6</span><strong>Contenedores</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/03-contenedores/02-compose-y-postgresql/' | relative_url }}">Nivel 3.2</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/03-contenedores/03-healthcheck/' | relative_url }}">Nivel 3.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:36.4%"></span></div><small>30 + 20 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 7</span><strong>Contenedores</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/03-contenedores/#practica-breve' | relative_url }}">Práctica A3.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 8</span><strong>CI/CD</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/04-ci-cd/01-integracion-continua/' | relative_url }}">Nivel 4.1</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/04-ci-cd/02-publicar-la-imagen/' | relative_url }}">Nivel 4.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 9</span><strong>CI/CD · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccionA3/04-ci-cd/#practica-breve' | relative_url }}">Práctica A3.4</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccionA3/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>20 + 15 + 20 = 55 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/' | relative_url }}"><span aria-hidden="true">A3.1</span><strong>Configuración externa</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccionA3/02-observar/' | relative_url }}"><span aria-hidden="true">A3.2</span><strong>Observar</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccionA3/03-contenedores/' | relative_url }}"><span aria-hidden="true">A3.3</span><strong>Contenedores</strong><em>3 niveles · 3 sesiónes</em></a>
  <a href="{{ '/spring/leccionA3/04-ci-cd/' | relative_url }}"><span aria-hidden="true">A3.4</span><strong>CI/CD</strong><em>2 niveles · 2 sesiónes</em></a>
</div>

## Práctica guiada · Lista para desplegar
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarDespliegue</span></div>

El proyecto trae el perfil `postgres`, Actuator y los archivos de Docker y de GitHub Actions a medio hacer (TODO 1 a 7). Hasta completar el TODO 1 la aplicación no arranca. Las partes de Docker y GitHub se comprueban leyendo los archivos; si tienes Docker, levanta además `docker compose up --build`.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/practica.svg' | relative_url }}" alt="Esquema de la práctica Lista para desplegar: tu proyecto, A3-juegos-inicio, después comprobador, ComprobarDespliegue, después despliegue, docker compose up. Objetivo: PRUEBAS SUPERADAS: 8 / 8." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Lista para desplegar: tu proyecto, A3-juegos-inicio, después comprobador, ComprobarDespliegue, después despliegue, docker compose up. Objetivo: PRUEBAS SUPERADAS: 8 / 8.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>A3-juegos-inicio.zip</code> y completas 7 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarDespliegue</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (A3-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio..</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-entrega-1" data-grupo="spring-A3-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code> ni el archivo <code>.env</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-entrega-2" data-grupo="spring-A3-entrega"><span>La salida de <code>mvn test -Dtest=ComprobarDespliegue</code> con 8 / 8.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-entrega-3" data-grupo="spring-A3-entrega"><span>Si tienes Docker: la salida de <code>docker compose up --build</code> y de <code>curl http://localhost:8080/actuator/health</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-entrega-4" data-grupo="spring-A3-entrega"><span>Tu explicación de por qué la clave de admin no puede estar escrita en <code>application.properties</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Perfil de producción
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">50 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Prepara un perfil `prod` que se pueda usar en un servidor real.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-casa-1" data-grupo="spring-A3-casa"><span><code>application-prod.properties</code> desactiva Swagger UI y <code>/v3/api-docs</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-casa-2" data-grupo="spring-A3-casa"><span>Las claves no tienen valor por defecto en <code>prod</code>: si falta la variable, no arranca.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-casa-3" data-grupo="spring-A3-casa"><span>Los registros salen en formato JSON (<code>logging.structured.format.console=ecs</code>).</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-casa-4" data-grupo="spring-A3-casa"><span>He añadido un segundo servicio <code>api-prod</code> a <code>compose.yaml</code> con ese perfil.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El perfil `prod` sin Swagger y sin claves por defecto.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué gana: una variable de entorno o application.properties?

- a) application.properties
- b) La variable de entorno
- c) Ninguna

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** El entorno pisa a los archivos.

</details>

### 2. ¿Qué hace ${PIXELPLAY_ADMIN_CLAVE:admin123}?

- a) Usa la variable y, si no existe, admin123
- b) Siempre admin123
- c) Da error

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Valor por defecto tras los dos puntos.

</details>

### 3. ¿Qué devuelve /actuator/health si todo va bien?

- a) {"status":"UP"}
- b) 200 vacío
- c) La lista de juegos

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Docker y los balanceadores lo consultan.

</details>

### 4. ¿Por qué el Dockerfile tiene dos etapas?

- a) Para que la imagen final lleve solo el JRE y el JAR
- b) Porque Docker lo exige
- c) Para compilar dos veces

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Maven y el código fuente se quedan en la primera.

</details>

### 5. ¿Qué hace depends_on con condition: service_healthy?

- a) Arranca la API cuando PostgreSQL acepta conexiones
- b) Reinicia la base de datos
- c) Nada

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Usa el healthcheck de db.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. La configuración y los secretos viven fuera del código: variables de entorno.
2. `@ConfigurationProperties` agrupa propiedades en un record validado.
3. Observar: registros con SLF4J, `/actuator/health` y métricas con Micrometer.
4. Imagen en dos etapas; Compose une la API y PostgreSQL con healthchecks.
5. CI: cada push compila y pasa las pruebas; en main, publica la imagen.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#configuracion-externa">Configuración externa</a><a href="{{ '/spring/glosario/' | relative_url }}#variable-de-entorno">Variable de entorno</a><a href="{{ '/spring/glosario/' | relative_url }}#secreto">Secreto</a><a href="{{ '/spring/glosario/' | relative_url }}#configurationproperties">@ConfigurationProperties</a><a href="{{ '/spring/glosario/' | relative_url }}#actuator">Actuator</a><a href="{{ '/spring/glosario/' | relative_url }}#micrometer">Micrometer</a><a href="{{ '/spring/glosario/' | relative_url }}#imagen-docker">Imagen Docker</a><a href="{{ '/spring/glosario/' | relative_url }}#docker-compose">Docker Compose</a><a href="{{ '/spring/glosario/' | relative_url }}#healthcheck">Healthcheck</a><a href="{{ '/spring/glosario/' | relative_url }}#integracion-continua">Integración continua</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Añade Prometheus a `compose.yaml` y haz que lea `/actuator/prometheus`.
2. Despliega la imagen en un servicio gratuito (Render, Railway…) con PostgreSQL gestionado.
3. Añade a la CI un paso que falle si `docker build` falla en un pull request.

</details>

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/' | relative_url }}">Volver a la ruta →</a>
</div>
