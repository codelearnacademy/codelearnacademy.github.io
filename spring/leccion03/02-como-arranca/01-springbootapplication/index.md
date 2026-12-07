---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "`@SpringBootApplication`"
search_title: "Spring · Nivel 03.2.1 · `@SpringBootApplication`"
search_description: "@SpringBootApplication reúne @Configuration, @EnableAutoConfiguration y @ComponentScan en una sola anotación."
permalink: /spring/leccion03/02-como-arranca/01-springbootapplication/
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

# `@SpringBootApplication`

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.2 · Cómo arranca</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer la clase principal.
- Nombrar las tres anotaciones que reúne.
- Explicar qué paquetes escanea.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 03.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@SpringBootApplication</code></strong> reúne <code>@Configuration</code>, <code>@EnableAutoConfiguration</code> y <code>@ComponentScan</code> en una sola anotación.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegosApplication.java. En el centro, qué pasa en tres pasos: 1, Una anotación: Configuración, autoconfiguración y escaneo; 2, Un método: run crea el contexto y arranca Tomcat; 3, Un paquete: Se escanea aula.juegos hacia abajo. A la derecha, qué comprobar: Comprobador sin @SpringBootApplication → [FALLO]…; ¿Escanea Spring una clase en el paquete aula.otro? → No. Debajo: una anotación y una línea ponen en marcha toda la aplicación." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegosApplication.java. En el centro, qué pasa en tres pasos: 1, Una anotación: Configuración, autoconfiguración y escaneo; 2, Un método: run crea el contexto y arranca Tomcat; 3, Un paquete: Se escanea aula.juegos hacia abajo. A la derecha, qué comprobar: Comprobador sin @SpringBootApplication → [FALLO]…; ¿Escanea Spring una clase en el paquete aula.otro? → No. Debajo: una anotación y una línea ponen en marcha toda la aplicación.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@SpringBootApplication</code>: la clase es configuración, activa la autoconfiguración y escanea su paquete.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Configuración, autoconfiguración y escaneo. <code>run</code> crea el contexto y arranca Tomcat. Se escanea <code>aula.juegos</code> hacia abajo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Comprobador sin <code>@SpringBootApplication</code>: <code>[FALLO] JuegosApplication tiene @SpringBootApplication (TODO 1)</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> una anotación y una línea ponen en marcha toda la aplicación.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/JuegosApplication.java**

```java
/**
 * Punto de entrada de la API de PIXEL PLAY.
 * @SpringBootApplication reúne tres anotaciones: @Configuration, @EnableAutoConfiguration y @ComponentScan.
 */
@SpringBootApplication
public class JuegosApplication {

    public static void main(String[] args) {
        SpringApplication.run(JuegosApplication.class, args);
    }
}
```

Completa el TODO 1 y arranca:

```sh
mvn spring-boot:run
```

### Línea a línea

1. `@SpringBootApplication`: la clase es configuración, activa la autoconfiguración y escanea su paquete.
2. `SpringApplication.run(JuegosApplication.class, args)`: crea el contexto, lo llena de beans y arranca Tomcat.
3. Paquete `aula.juegos`: se escanean él y sus subpaquetes: por eso las clases van en `aula.juegos.*`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un <code>@Component</code> no se encuentra</strong><p>Está en un paquete que no cuelga de <code>aula.juegos</code>.</p><p><strong>Solución:</strong> Muévelo debajo del paquete de la clase principal.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Unable to find a @SpringBootConfiguration</code></pre><p>Las pruebas no encuentran la clase principal.</p><p><strong>Solución:</strong> Revisa la anotación y el paquete.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Comprobador sin `@SpringBootApplication`

<details markdown="1">
<summary>Ver respuesta</summary>

`[FALLO] JuegosApplication tiene @SpringBootApplication (TODO 1)`

</details>

**2.** ¿Escanea Spring una clase en el paquete `aula.otro`?

<details markdown="1">
<summary>Ver respuesta</summary>

No: está fuera de `aula.juegos`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la clase principal completa.

<details markdown="1">
<summary>Ver solución</summary>

```java
@SpringBootApplication reúne tres anotaciones: @Configuration, @EnableAutoConfiguration y @ComponentScan.
 */
@SpringBootApplication
public class JuegosApplication {

    public static void main(String[] args) {
        SpringApplication.run(JuegosApplication.class, args);
    }
}
```

</details>

**B2.** ¿Qué anotación de la lección 02 está dentro?

<details markdown="1">
<summary>Ver solución</summary>

`@ComponentScan` (y `@Configuration`).

</details>

### Estándar

**E1.** ¿Qué paquetes escanea `@SpringBootApplication` en este proyecto?

<details markdown="1">
<summary>Ver solución</summary>

`aula.juegos` y todos sus subpaquetes.

</details>

### Reto (opcional)

Sustituye `@SpringBootApplication` por las tres anotaciones que reúne y comprueba que arranca igual.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-2-1-1" data-grupo="spring-03-2-1"><span>Sé qué reúne <code>@SpringBootApplication</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-1-2" data-grupo="spring-03-2-1"><span>Sé qué hace <code>SpringApplication.run</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-1-3" data-grupo="spring-03-2-1"><span>Sé qué paquetes se escanean.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-1-4" data-grupo="spring-03-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-1-5" data-grupo="spring-03-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/02-como-arranca/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/02-como-arranca/02-autoconfiguracion-y-convencion/' | relative_url }}">03.2.2 · Autoconfiguración y convención →</a>
</div>
