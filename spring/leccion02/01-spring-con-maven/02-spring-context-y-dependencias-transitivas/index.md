---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "`spring-context` y dependencias transitivas"
search_title: "Spring · Nivel 02.1.2 · `spring-context` y dependencias transitivas"
search_description: "Con una sola dependencia, spring-context, Maven trae también las librerías que esta necesita: son dependencias transitivas."
permalink: /spring/leccion02/01-spring-con-maven/02-spring-context-y-dependencias-transitivas/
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

# `spring-context` y dependencias transitivas

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.1 · Spring con Maven</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Añadir `spring-context` al `pom.xml`.
- Ver qué otras librerías llegan con ella.
- Explicar por qué no se escribe la versión.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con una sola dependencia, <code>spring-context</code>, Maven trae también las librerías que esta necesita: son <strong>dependencias transitivas</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de pom.xml (dependencias). En el centro, qué pasa en tres pasos: 1, Una dependencia: Escribes solo spring-context; 2, Llegan más: Maven trae spring-core, spring-beans… porque spring-context las necesita; 3, Versiones juntas: El parent fija versiones compatibles. A la derecha, qué comprobar: mvn dependency:tree → spring-context y, colgando de ella; ¿Has escrito tú spring-core? → No: llega de forma transitiva. Debajo: pides el contenedor y Maven trae todo lo que necesita." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de pom.xml (dependencias). En el centro, qué pasa en tres pasos: 1, Una dependencia: Escribes solo spring-context; 2, Llegan más: Maven trae spring-core, spring-beans… porque spring-context las necesita; 3, Versiones juntas: El parent fija versiones compatibles. A la derecha, qué comprobar: mvn dependency:tree → spring-context y, colgando de ella; ¿Has escrito tú spring-core? → No: llega de forma transitiva. Debajo: pides el contenedor y Maven trae todo lo que necesita.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>spring-context</code>: el contenedor: <code>ApplicationContext</code>, anotaciones de componentes y <code>@Bean</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Escribes solo <code>spring-context</code>. Maven trae <code>spring-core</code>, <code>spring-beans</code>… porque <code>spring-context</code> las necesita. El parent fija versiones compatibles.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>mvn dependency:tree</code>: <code>spring-context</code> y, colgando de ella, <code>spring-core</code>, <code>spring-beans</code>, <code>spring-aop</code> y <code>spring-expression</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> pides el contenedor y Maven trae todo lo que necesita.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**pom.xml (dependencias)**

```xml
<dependencies>
  <!-- El contenedor de Spring: ApplicationContext, beans e inyección -->
  <dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId>
  </dependency>
  <!-- @PostConstruct y @PreDestroy -->
  <dependency>
    <groupId>jakarta.annotation</groupId>
    <artifactId>jakarta.annotation-api</artifactId>
  </dependency>
  <dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <scope>test</scope>
  </dependency>
</dependencies>
```

Mira el árbol de dependencias:

```sh
mvn dependency:tree
```

### Línea a línea

1. `spring-context`: el contenedor: `ApplicationContext`, anotaciones de componentes y `@Bean`.
2. `jakarta.annotation-api`: trae `@PostConstruct` y `@PreDestroy`.
3. Sin `<version>`: el parent de Spring Boot fija versiones que funcionan juntas.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Could not resolve dependencies</code></pre><p>Sin conexión o error al escribir el artefacto.</p><p><strong>Solución:</strong> Revisa el <code>artifactId</code> y la conexión.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>&#x27;dependencies.dependency.version&#x27; is missing</code></pre><p>Has quitado el parent que fija las versiones.</p><p><strong>Solución:</strong> Vuelve a poner el <code>&lt;parent&gt;</code> de Spring Boot.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `mvn dependency:tree`

<details markdown="1">
<summary>Ver respuesta</summary>

`spring-context` y, colgando de ella, `spring-core`, `spring-beans`, `spring-aop` y `spring-expression`

</details>

**2.** ¿Has escrito tú `spring-core`?

<details markdown="1">
<summary>Ver respuesta</summary>

No: llega de forma transitiva

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué dependencia trae el contenedor?

<details markdown="1">
<summary>Ver solución</summary>

`spring-context`.

</details>

**B2.** ¿Por qué no escribes la versión?

<details markdown="1">
<summary>Ver solución</summary>

Porque el parent de Spring Boot la gestiona.

</details>

### Estándar

**E1.** Nombra dos librerías transitivas de `spring-context`.

<details markdown="1">
<summary>Ver solución</summary>

`spring-core` y `spring-beans`.

</details>

### Reto (opcional)

Quita `jakarta.annotation-api` y compila. ¿Qué clase deja de compilar y por qué?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-1-2-1" data-grupo="spring-02-1-2"><span>Sé añadir Spring con Maven.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-2-2" data-grupo="spring-02-1-2"><span>Sé qué es una dependencia transitiva.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-2-3" data-grupo="spring-02-1-2"><span>Sé quién gestiona las versiones.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-2-4" data-grupo="spring-02-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-2-5" data-grupo="spring-02-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/01-spring-con-maven/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/01-spring-con-maven/03-pedir-objetos-al-applicationcontext/' | relative_url }}">02.1.3 · Pedir objetos al <code>ApplicationContext</code> →</a>
</div>
