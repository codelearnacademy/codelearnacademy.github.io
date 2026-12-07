---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "El `pom.xml`: parent, BOM y starters"
search_title: "Spring · Nivel 03.1.3 · El `pom.xml`: parent, BOM y starters"
search_description: "El parent trae un BOM con versiones que funcionan juntas y cada starter trae un grupo de librerías para una tarea."
permalink: /spring/leccion03/01-crear-el-proyecto/03-pom-parent-bom-y-starters/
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

# El `pom.xml`: parent, BOM y starters

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.1 · Crear el proyecto</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el parent de Spring Boot.
- Explicar qué es un starter.
- Reconocer el plugin de Spring Boot.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>El <strong>parent</strong> trae un BOM con versiones que funcionan juntas y cada <strong>starter</strong> trae un grupo de librerías para una tarea.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de pom.xml. En el centro, qué pasa en tres pasos: 1, Parent: Versiones que funcionan juntas; 2, Starters: Un grupo de librerías por tarea; 3, Plugin: Ejecutar y empaquetar. A la derecha, qué comprobar: ¿Lleva &lt;version&gt; el starter web? → No: la pone el parent; mvn dependency:tree con el filtro de Tomcat → tomcat-embed-core…. Debajo: el pom dice qué quieres; el parent decide las versiones." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de pom.xml. En el centro, qué pasa en tres pasos: 1, Parent: Versiones que funcionan juntas; 2, Starters: Un grupo de librerías por tarea; 3, Plugin: Ejecutar y empaquetar. A la derecha, qué comprobar: ¿Lleva &lt;version&gt; el starter web? → No: la pone el parent; mvn dependency:tree con el filtro de Tomcat → tomcat-embed-core…. Debajo: el pom dice qué quieres; el parent decide las versiones.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>spring-boot-starter-parent</code> 4.1.2: fija la versión de Java, la de cada librería y la configuración de los plugins.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Versiones que funcionan juntas. Un grupo de librerías por tarea. Ejecutar y empaquetar.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Lleva <code>&lt;version&gt;</code> el starter web?: no: la pone el parent.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el pom dice qué quieres; el parent decide las versiones.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**pom.xml**

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.1.2</version>
    <relativePath/>
  </parent>
  <groupId>aula</groupId>
  <artifactId>juegos</artifactId>
  <version>0.0.1</version>
  <name>PIXEL PLAY · API de juegos</name>
  <properties>
    <java.version>21</java.version>
  </properties>
  <dependencies>
    <!-- Starter web: Spring MVC, JSON con Jackson y Tomcat embebido -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <!-- Pruebas: JUnit 5, contexto de Spring y MockMvc -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <!-- Ejecuta con mvn spring-boot:run y empaqueta un JAR que se arranca con java -jar -->
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
```

Mira qué trae el starter web:

```sh
mvn dependency:tree -Dincludes=org.apache.tomcat.embed
```

### Línea a línea

1. `spring-boot-starter-parent` 4.1.2: fija la versión de Java, la de cada librería y la configuración de los plugins.
2. `spring-boot-starter-webmvc`: Spring MVC, Jackson para JSON y Tomcat embebido.
3. `spring-boot-starter-webmvc-test`: JUnit 5 y MockMvc, solo para las pruebas.
4. `spring-boot-maven-plugin`: da `mvn spring-boot:run` y empaqueta el JAR ejecutable.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Poner <code>&lt;version&gt;</code> a un starter</strong><p>Puedes mezclar versiones incompatibles.</p><p><strong>Solución:</strong> Deja que el parent la gestione.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Borrar el plugin de Spring Boot</strong><p><code>java -jar</code> dirá <code>no main manifest attribute</code>.</p><p><strong>Solución:</strong> Vuelve a poner <code>spring-boot-maven-plugin</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Lleva `<version>` el starter web?

<details markdown="1">
<summary>Ver respuesta</summary>

No: la pone el parent

</details>

**2.** `mvn dependency:tree` con el filtro de Tomcat

<details markdown="1">
<summary>Ver respuesta</summary>

`tomcat-embed-core` colgando de `spring-boot-starter-webmvc`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué trae `spring-boot-starter-webmvc`?

<details markdown="1">
<summary>Ver solución</summary>

Spring MVC, Jackson y Tomcat embebido.

</details>

**B2.** ¿Para qué sirve el plugin?

<details markdown="1">
<summary>Ver solución</summary>

Para `mvn spring-boot:run` y para el JAR ejecutable.

</details>

### Estándar

**E1.** ¿Por qué el starter de pruebas lleva `<scope>test</scope>`?

<details markdown="1">
<summary>Ver solución</summary>

Porque solo se usa para compilar y ejecutar las pruebas; no va dentro del JAR.

</details>

### Reto (opcional)

Busca en el `pom.xml` del parent (Ctrl+clic en el IDE) la propiedad que fija la versión de Jackson.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-1-3-1" data-grupo="spring-03-1-3"><span>Sé qué hace el parent.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-3-2" data-grupo="spring-03-1-3"><span>Sé qué es un starter.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-3-3" data-grupo="spring-03-1-3"><span>Sé para qué está el plugin.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-3-4" data-grupo="spring-03-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-3-5" data-grupo="spring-03-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/02-como-arranca/' | relative_url }}">03.2 · Cómo arranca →</a>
</div>
