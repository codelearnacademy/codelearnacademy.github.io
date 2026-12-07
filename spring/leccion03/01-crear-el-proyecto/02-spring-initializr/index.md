---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "Crear el proyecto con Spring Initializr"
search_title: "Spring · Nivel 03.1.2 · Crear el proyecto con Spring Initializr"
search_description: "Spring Initializr (start.spring.io) genera el esqueleto: carpetas, pom.xml y la clase con main."
permalink: /spring/leccion03/01-crear-el-proyecto/02-spring-initializr/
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

# Crear el proyecto con Spring Initializr

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.1 · Crear el proyecto</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Rellenar Initializr con los datos de la ruta.
- Elegir la dependencia Spring Web.
- Abrir el proyecto en el IDE.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>Spring Initializr</strong> (start.spring.io) genera el esqueleto: carpetas, <code>pom.xml</code> y la clase con <code>main</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Datos para Initializr. En el centro, qué pasa en tres pasos: 1, Rellenar: Maven, Java 21, aula y juegos; 2, Elegir: Spring Web para la API; 3, Abrir: Como proyecto Maven, desde el pom.xml. A la derecha, qué comprobar: mvn compile en el proyecto generado → BUILD SUCCESS; ¿Qué paquete tiene JuegosApplication? → aula.juegos. Debajo: Initializr te da el esqueleto: tú pones el código." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Datos para Initializr. En el centro, qué pasa en tres pasos: 1, Rellenar: Maven, Java 21, aula y juegos; 2, Elegir: Spring Web para la API; 3, Abrir: Como proyecto Maven, desde el pom.xml. A la derecha, qué comprobar: mvn compile en el proyecto generado → BUILD SUCCESS; ¿Qué paquete tiene JuegosApplication? → aula.juegos. Debajo: Initializr te da el esqueleto: tú pones el código.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Group y Artifact: forman el paquete <code>aula.juegos</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Maven, Java 21, aula y juegos. Spring Web para la API. Como proyecto Maven, desde el <code>pom.xml</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>mvn compile</code> en el proyecto generado: <code>BUILD SUCCESS</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Initializr te da el esqueleto: tú pones el código.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Datos para Initializr**

```text
Project:       Maven
Language:      Java
Spring Boot:   4.1.x
Group:         aula
Artifact:      juegos
Package name:  aula.juegos
Packaging:     Jar
Java:          21
Dependencies:  Spring Web
```

**Estructura generada**

```text
juegos/
├── pom.xml
├── src/main/java/aula/juegos/JuegosApplication.java
├── src/main/resources/application.properties
└── src/test/java/aula/juegos/
```

Genera el proyecto, descomprímelo y compila:

```sh
mvn compile
```

### Línea a línea

1. Group y Artifact: forman el paquete `aula.juegos`.
2. Spring Web: añade el starter web: Spring MVC y Tomcat.
3. Packaging Jar: la aplicación se entrega como un JAR que se arranca con `java -jar`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: El IDE no reconoce el proyecto</strong><p>Lo has abierto como carpeta, no como proyecto Maven.</p><p><strong>Solución:</strong> Abre el <code>pom.xml</code> como proyecto.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>release version 21 not supported</code></pre><p>Maven usa un JDK antiguo.</p><p><strong>Solución:</strong> Comprueba <code>java -version</code> y <code>JAVA_HOME</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `mvn compile` en el proyecto generado

<details markdown="1">
<summary>Ver respuesta</summary>

`BUILD SUCCESS`

</details>

**2.** ¿Qué paquete tiene `JuegosApplication`?

<details markdown="1">
<summary>Ver respuesta</summary>

`aula.juegos`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué dependencia eliges en Initializr para una API?

<details markdown="1">
<summary>Ver solución</summary>

Spring Web.

</details>

**B2.** ¿Dónde se escribe la configuración?

<details markdown="1">
<summary>Ver solución</summary>

En `src/main/resources/application.properties`.

</details>

### Estándar

**E1.** Escribe el nombre completo de la clase principal.

<details markdown="1">
<summary>Ver solución</summary>

aula.juegos.JuegosApplication

</details>

### Reto (opcional)

Genera otro proyecto con las dependencias Spring Web y Validation y compara los dos `pom.xml`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-1-2-1" data-grupo="spring-03-1-2"><span>Sé rellenar Initializr.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-2-2" data-grupo="spring-03-1-2"><span>Sé qué dependencia necesita una API.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-2-3" data-grupo="spring-03-1-2"><span>Sé abrir el proyecto en el IDE.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-2-4" data-grupo="spring-03-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-2-5" data-grupo="spring-03-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/03-pom-parent-bom-y-starters/' | relative_url }}">03.1.3 · El <code>pom.xml</code>: parent, BOM y starters →</a>
</div>
