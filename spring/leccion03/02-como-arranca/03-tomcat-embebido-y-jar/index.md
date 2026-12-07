---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "Tomcat embebido y JAR ejecutable"
search_title: "Spring · Nivel 03.2.3 · Tomcat embebido y JAR ejecutable"
search_description: "El JAR lleva dentro la aplicación, sus librerías y Tomcat: se arranca con java -jar en cualquier equipo con Java 21."
permalink: /spring/leccion03/02-como-arranca/03-tomcat-embebido-y-jar/
lessons:
  - id: que-vas-a-conseguir
    title: "Qué vas a conseguir"
  - id: punto-de-partida
    title: "Punto de partida"
  - id: mapa-visual
    title: "Mapa visual"
  - id: ejemplo-guiado
    title: "Ejemplo guiado"
  - id: comprobacion-y-errores-habituales
    title: "Comprobación y errores habituales"
  - id: ejercicios-propuestos
    title: "Ejercicios propuestos"
  - id: que-debes-recordar
    title: "Qué debes recordar"
---

# Tomcat embebido y JAR ejecutable

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.2 · Cómo arranca</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Arrancar con `mvn spring-boot:run`.
- Empaquetar y arrancar el JAR.
- Leer el registro de arranque.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>El <strong>JAR</strong> lleva dentro la aplicación, sus librerías y Tomcat: se arranca con <code>java -jar</code> en cualquier equipo con Java 21.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Registro de arranque (orientativo). En el centro, qué pasa en tres pasos: 1, Programar: mvn spring-boot:run; 2, Empaquetar: mvn package crea un JAR con todo dentro; 3, Entregar: java -jar y Tomcat arranca en el 8080. A la derecha, la salida: The following 1 profile…; Tomcat started on port …; Started JuegosApplicati…; PIXEL PLAY · entorno de…; jugadores por partida. Debajo: un archivo, un comando: la API funcionando." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Registro de arranque (orientativo). En el centro, qué pasa en tres pasos: 1, Programar: mvn spring-boot:run; 2, Empaquetar: mvn package crea un JAR con todo dentro; 3, Entregar: java -jar y Tomcat arranca en el 8080. A la derecha, la salida: The following 1 profile…; Tomcat started on port …; Started JuegosApplicati…; PIXEL PLAY · entorno de…; jugadores por partida. Debajo: un archivo, un comando: la API funcionando.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>The following 1 profile is active: "dev"</code>: el perfil activo; lo verás en la 03.3.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>mvn spring-boot:run</code>. <code>mvn package</code> crea un JAR con todo dentro. <code>java -jar</code> y Tomcat arranca en el 8080.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>The following 1 profile is active: "dev"</code>, <code>Tomcat started on port 8080 (http)</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> un archivo, un comando: la API funcionando.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Registro de arranque (orientativo)**

```text
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
...
INFO  aula.juegos.JuegosApplication : The following 1 profile is active: "dev"
INFO  o.s.b.tomcat.TomcatWebServer  : Tomcat started on port 8080 (http)
INFO  aula.juegos.JuegosApplication : Started JuegosApplication in 1.9 seconds
PIXEL PLAY · entorno desarrollo · máximo 4 jugadores por partida
```

Empaqueta y arranca el JAR:

```sh
mvn package -DskipTests
java -jar target/juegos-0.0.1.jar
```

**Resultado esperado**

```text
The following 1 profile is active: "dev"
Tomcat started on port 8080 (http)
Started JuegosApplication in 1.9 seconds
PIXEL PLAY · entorno desarrollo · máximo 4
jugadores por partida
```

### Línea a línea

1. `The following 1 profile is active: "dev"`: el perfil activo; lo verás en la 03.3.
2. `Tomcat started on port 8080`: el servidor ya acepta peticiones.
3. Última línea: la escribe `BienvenidaRunner` cuando todo ha arrancado.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Port 8080 was already in use</code></pre><p>Ya hay una aplicación en ese puerto.</p><p><strong>Solución:</strong> Para la otra (Ctrl+C) o cambia <code>server.port</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>no main manifest attribute, in target/juegos-0.0.1.jar</code></pre><p>Falta el plugin de Spring Boot.</p><p><strong>Solución:</strong> Añade <code>spring-boot-maven-plugin</code> al <code>pom.xml</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `mvn package -DskipTests`

<details markdown="1">
<summary>Ver respuesta</summary>

`target/juegos-0.0.1.jar`

</details>

**2.** Abre http://localhost:8080 con la aplicación arrancada

<details markdown="1">
<summary>Ver respuesta</summary>

Una página de error 404 (todavía no hay ninguna ruta): el servidor responde

</details>

**3.** Arranca dos veces a la vez

<details markdown="1">
<summary>Ver respuesta</summary>

La segunda falla: `Port 8080 was already in use`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué orden empaqueta la aplicación?

<details markdown="1">
<summary>Ver solución</summary>

mvn package -DskipTests

</details>

**B2.** ¿Cómo se arranca el JAR?

<details markdown="1">
<summary>Ver solución</summary>

java -jar target/juegos-0.0.1.jar

</details>

### Estándar

**E1.** Copia la última línea del registro de arranque.

<details markdown="1">
<summary>Ver solución</summary>

PIXEL PLAY · entorno desarrollo · máximo 4 jugadores por partida

</details>

### Reto (opcional)

Mira el tamaño del JAR y lista su contenido con `jar tf target/juegos-0.0.1.jar | grep tomcat`. ¿Dónde está Tomcat?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-2-3-1" data-grupo="spring-03-2-3"><span>Sé arrancar con Maven.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-3-2" data-grupo="spring-03-2-3"><span>Sé empaquetar y arrancar el JAR.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-3-3" data-grupo="spring-03-2-3"><span>Sé leer el registro de arranque.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-3-4" data-grupo="spring-03-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-3-5" data-grupo="spring-03-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/02-como-arranca/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/' | relative_url }}">03.3 · Configuración y perfiles →</a>
</div>
