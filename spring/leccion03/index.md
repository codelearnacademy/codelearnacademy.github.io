---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "Spring Boot: crear y arrancar la API"
search_title: "Spring · Lección 03 · Spring Boot: crear y arrancar la API"
search_description: "En la lección 02 montabas el contenedor a mano. Spring Boot lo hace por ti: crea el contexto, añade lo que detecta en el proyecto y arranca un servidor web. En esta lección creas juegos, el proyecto d"
description: "Explicar qué añade Spring Boot a Spring Framework."
permalink: /spring/leccion03/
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
  <div class="cla-lesson-kicker">Lección 03 · Plataforma PIXEL PLAY · el proyecto que crecerá hasta la lección 08</div>
  <h1 id="spring-boot-crear-y-arrancar-la-api">Spring Boot: crear y arrancar la API</h1>
  <p class="cla-lesson-intro">En la lección 02 montabas el contenedor a mano. Spring Boot lo hace por ti: crea el contexto, añade lo que detecta en el proyecto y arranca un servidor web. En esta lección creas <code>juegos</code>, el proyecto de la API de PIXEL PLAY, y aprendes a configurarlo con propiedades y perfiles.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>7 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>8 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarArranque</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Explicar qué añade Spring Boot a Spring Framework.
2. Crear un proyecto con Spring Initializr y leer su `pom.xml`.
3. Explicar qué hace `@SpringBootApplication` y qué es la autoconfiguración.
4. Arrancar la aplicación con Maven y como JAR con Tomcat embebido.
5. Configurar la aplicación con `application.properties`, YAML, `@Value` y perfiles.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 02 terminada, JDK 21 y Maven. Entregas la práctica guiada <em>Arranque de la API de juegos</em> y la misión para casa <em>Perfil de demostración</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/mapa.svg' | relative_url }}" alt="Mapa de la lección 03: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 03.1 Crear el proyecto, con Qué resuelve Spring Boot, Crear el proyecto con Spring Initializr, El pom.xml: parent, BOM y starters; 03.2 Cómo arranca, con @SpringBootApplication, Autoconfiguración y convención, Tomcat embebido y JAR ejecutable; 03.3 Configuración y perfiles, con Propiedades, YAML y @Value, Perfiles dev y test. Al final, la práctica Arranque de la API de juegos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 03: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 03.1 Crear el proyecto, con Qué resuelve Spring Boot, Crear el proyecto con Spring Initializr, El pom.xml: parent, BOM y starters; 03.2 Cómo arranca, con @SpringBootApplication, Autoconfiguración y convención, Tomcat embebido y JAR ejecutable; 03.3 Configuración y perfiles, con Propiedades, YAML y @Value, Perfiles dev y test. Al final, la práctica Arranque de la API de juegos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Crear</strong><p>En la 03.1 creas el proyecto con Initializr y entiendes el parent, el BOM y los starters.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Arrancar</strong><p>En la 03.2 ves qué pasa desde <code>main</code> hasta que Tomcat escucha en el puerto 8080.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Configurar</strong><p>En la 03.3 cambias el comportamiento con propiedades y perfiles, sin tocar el código.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Spring Boot es Spring con valores razonables, un servidor dentro y configuración fuera del código.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Crear el proyecto</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion03/01-crear-el-proyecto/01-que-resuelve-spring-boot/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion03/01-crear-el-proyecto/02-spring-initializr/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Crear el proyecto</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion03/01-crear-el-proyecto/03-pom-parent-bom-y-starters/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion03/01-crear-el-proyecto/#practica-breve' | relative_url }}">Práctica 03.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Cómo arranca</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion03/02-como-arranca/01-springbootapplication/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion03/02-como-arranca/02-autoconfiguracion-y-convencion/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Cómo arranca</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion03/02-como-arranca/03-tomcat-embebido-y-jar/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion03/02-como-arranca/#practica-breve' | relative_url }}">Práctica 03.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Configuración y perfiles</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion03/03-configuracion-y-perfiles/01-properties-yaml-y-value/' | relative_url }}">Nivel 3.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span></div><small>30 = 30 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 6</span><strong>Configuración y perfiles</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion03/03-configuracion-y-perfiles/02-perfiles-dev-y-test/' | relative_url }}">Nivel 3.2</a><a class="cla-plan-chip" href="{{ '/spring/leccion03/03-configuracion-y-perfiles/#practica-breve' | relative_url }}">Práctica 03.3</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:27.3%"></span></div><small>30 + 15 = 45 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 7</span><strong>Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion03/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccion03/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>15 + 20 = 35 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/' | relative_url }}"><span aria-hidden="true">03.1</span><strong>Crear el proyecto</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion03/02-como-arranca/' | relative_url }}"><span aria-hidden="true">03.2</span><strong>Cómo arranca</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/' | relative_url }}"><span aria-hidden="true">03.3</span><strong>Configuración y perfiles</strong><em>2 niveles · 2 sesiónes</em></a>
</div>

## Práctica guiada · Arranque de la API de juegos
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarArranque</span></div>

El proyecto de inicio es el `juegos` recién creado, con cuatro piezas por completar: la anotación de arranque, una propiedad, el `@Value` que la lee y el valor del perfil de pruebas. El comprobador arranca la aplicación con el perfil test y te dice qué falta.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/practica.svg' | relative_url }}" alt="Esquema de la práctica Arranque de la API de juegos: tu proyecto, 03-juegos-inicio, después comprobador, ComprobarArranque, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 7 / 7." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Arranque de la API de juegos: tu proyecto, 03-juegos-inicio, después comprobador, ComprobarArranque, después la api, localhost:8080. Objetivo: PRUEBAS SUPERADAS: 7 / 7.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>03-juegos-inicio.zip</code> y completas 4 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarArranque</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/03-juegos-inicio.zip' | relative_url }}">Descargar el proyecto (03-juegos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-entrega-1" data-grupo="spring-03-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-entrega-2" data-grupo="spring-03-entrega"><span>La salida de <code>mvn test -Dtest=ComprobarArranque</code> con 7 / 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-entrega-3" data-grupo="spring-03-entrega"><span>Una captura de la consola con la línea de bienvenida en el perfil dev.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-entrega-4" data-grupo="spring-03-entrega"><span>Tu explicación de qué cambia entre los perfiles dev y test y dónde se configura.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Perfil de demostración
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">40 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Prepara la API para enseñarla en clase sin tocar el código Java.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-casa-1" data-grupo="spring-03-casa"><span>He creado <code>application-demo.properties</code> con <code>pixelplay.entorno=demostración</code> y <code>server.port=9090</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-casa-2" data-grupo="spring-03-casa"><span>He arrancado con <code>mvn spring-boot:run -Dspring-boot.run.profiles=demo</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-casa-3" data-grupo="spring-03-casa"><span>La bienvenida dice «entorno demostración» y Tomcat escucha en el 9090.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-casa-4" data-grupo="spring-03-casa"><span>He cambiado <code>pixelplay.max-jugadores</code> solo en ese perfil y he explicado qué valor gana.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** El perfil demo arranca en el puerto 9090 con su propio entorno.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué añade Spring Boot a Spring Framework?

- a) Un lenguaje nuevo
- b) Autoconfiguración, starters y un servidor embebido
- c) Una base de datos

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Boot configura Spring con valores razonables y trae Tomcat dentro.

</details>

### 2. ¿Qué es un starter?

- a) Una dependencia que trae un grupo de librerías que funcionan juntas
- b) La clase con main
- c) Un perfil

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** `spring-boot-starter-webmvc` trae Spring MVC, Jackson y Tomcat.

</details>

### 3. ¿Qué tres anotaciones reúne @SpringBootApplication?

- a) @Service, @Component, @Bean
- b) @Configuration, @EnableAutoConfiguration y @ComponentScan
- c) @RestController, @GetMapping, @Value

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Es configuración, autoconfiguración y escaneo de componentes en una sola.

</details>

### 4. ¿Qué valor gana si una propiedad está en application.properties y en application-dev.properties con el perfil dev activo?

- a) El de application.properties
- b) El del perfil dev
- c) Da error

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** El archivo del perfil activo se aplica encima del común.

</details>

### 5. ¿Qué hace server.port=0?

- a) Apaga el servidor
- b) Usa el puerto 80
- c) Spring elige un puerto libre

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: c.** Así las pruebas no chocan con la aplicación arrancada.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Spring Boot = Spring + autoconfiguración + starters + servidor embebido.
2. El parent fija las versiones; los starters traen grupos de librerías.
3. `@SpringBootApplication` = `@Configuration` + `@EnableAutoConfiguration` + `@ComponentScan`.
4. `mvn spring-boot:run` para programar; `java -jar` para entregar.
5. La configuración vive fuera del código: propiedades, YAML, `@Value` y perfiles.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#spring-boot">Spring Boot</a><a href="{{ '/spring/glosario/' | relative_url }}#spring-initializr">Spring Initializr</a><a href="{{ '/spring/glosario/' | relative_url }}#starter">Starter</a><a href="{{ '/spring/glosario/' | relative_url }}#bom">BOM</a><a href="{{ '/spring/glosario/' | relative_url }}#autoconfiguracion">Autoconfiguración</a><a href="{{ '/spring/glosario/' | relative_url }}#tomcat-embebido">Tomcat embebido</a><a href="{{ '/spring/glosario/' | relative_url }}#propiedad">Propiedad</a><a href="{{ '/spring/glosario/' | relative_url }}#perfil">Perfil</a><a href="{{ '/spring/glosario/' | relative_url }}#yaml">YAML</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Arranca con `--debug` y busca en el informe de autoconfiguración por qué se ha creado el `DispatcherServlet`.
2. Pasa una propiedad al arrancar el JAR: `java -jar target/juegos-0.0.1.jar --pixelplay.max-jugadores=8`. ¿Qué gana?
3. Escribe `application.properties` entero en YAML y comprueba que la aplicación arranca igual.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccion04/' | relative_url }}">Siguiente lección →</a>
</div>
