---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "Qué es Spring y su ecosistema"
search_title: "Spring · Nivel 02.1.1 · Qué es Spring y su ecosistema"
search_description: "El núcleo de Spring Framework es un contenedor que crea y conecta objetos; sobre él se construyen Spring Boot, Spring Data o Spring Security."
permalink: /spring/leccion02/01-spring-con-maven/01-que-es-spring-y-su-ecosistema/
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

# Qué es Spring y su ecosistema

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.1 · Spring con Maven</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué problema resuelve el núcleo de Spring.
- Distinguir Spring Framework de Spring Boot y de otros proyectos.
- Situar PIXEL PLAY en ese ecosistema.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 01 terminada.

<div class="cla-note"><strong>En una frase</strong><p>El núcleo de <strong>Spring Framework</strong> es un contenedor que crea y conecta objetos; sobre él se construyen Spring Boot, Spring Data o Spring Security.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Qué usa cada lección. En el centro, qué pasa en tres pasos: 1, El núcleo: Spring Framework es un contenedor que crea y conecta objetos; 2, La capa de arranque: Spring Boot configura ese contenedor por ti; 3, Proyectos encima: Data, Security, Cloud… resuelven tareas concretas sobre el núcleo. A la derecha, qué comprobar: ¿Qué proyecto de Spring usa esta lección? → Solo Spring…; ¿Desde qué lección usarás Spring Boot? → Desde la 03. Debajo: en esta lección solo usas el núcleo: el contenedor." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Qué usa cada lección. En el centro, qué pasa en tres pasos: 1, El núcleo: Spring Framework es un contenedor que crea y conecta objetos; 2, La capa de arranque: Spring Boot configura ese contenedor por ti; 3, Proyectos encima: Data, Security, Cloud… resuelven tareas concretas sobre el núcleo. A la derecha, qué comprobar: ¿Qué proyecto de Spring usa esta lección? → Solo Spring…; ¿Desde qué lección usarás Spring Boot? → Desde la 03. Debajo: en esta lección solo usas el núcleo: el contenedor.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Spring Framework: el núcleo: contenedor, inyección, web y acceso a datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Spring Framework es un contenedor que crea y conecta objetos. Spring Boot configura ese contenedor por ti. Data, Security, Cloud… resuelven tareas concretas sobre el núcleo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Qué proyecto de Spring usa esta lección?: solo Spring Framework (<code>spring-context</code>).</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> en esta lección solo usas el núcleo: el contenedor.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Qué usa cada lección**

```text
Lección 02:  Spring Framework (spring-context) → el contenedor
Lección 03:  Spring Boot → arranque y configuración automáticos
Lección 05:  Spring MVC → la API REST
Lección 09:  Spring Data JPA → base de datos
Lección A2:  Spring Security → seguridad
```

Abre https://spring.io/projects y busca los proyectos de la tabla.

### Línea a línea

1. Spring Framework: el núcleo: contenedor, inyección, web y acceso a datos.
2. Spring Boot: arranca y configura Spring Framework con valores razonables.
3. Spring Data, Security…: proyectos que se apoyan en el núcleo para tareas concretas.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que Spring y Spring Boot son lo mismo</strong><p>Boot es una capa encima del Framework.</p><p><strong>Solución:</strong> En esta lección no hay Boot: solo el contenedor.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Buscar <code>@SpringBootApplication</code> en el proyecto</strong><p>Es de Spring Boot.</p><p><strong>Solución:</strong> Aquí el arranque es <code>AnnotationConfigApplicationContext</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Qué proyecto de Spring usa esta lección?

<details markdown="1">
<summary>Ver respuesta</summary>

Solo Spring Framework (`spring-context`)

</details>

**2.** ¿Desde qué lección usarás Spring Boot?

<details markdown="1">
<summary>Ver respuesta</summary>

Desde la 03

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué hace el contenedor de Spring?

<details markdown="1">
<summary>Ver solución</summary>

Crea los objetos (beans), les pasa sus dependencias y los cierra.

</details>

**B2.** Nombra dos proyectos del ecosistema y para qué sirven.

<details markdown="1">
<summary>Ver solución</summary>

Spring Data (acceso a datos) y Spring Security (seguridad).

</details>

### Estándar

**E1.** ¿Qué hacía `AppPixelPlay` en la lección 01 que ahora hará Spring?

<details markdown="1">
<summary>Ver solución</summary>

Crear el notificador y pasárselo al catálogo.

</details>

### Reto (opcional)

Busca qué es Spring Cloud y escribe en una frase para qué serviría en PIXEL PLAY.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-1-1-1" data-grupo="spring-02-1-1"><span>Sé qué es el núcleo de Spring.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-1-2" data-grupo="spring-02-1-1"><span>Sé distinguir Spring Framework de Spring Boot.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-1-3" data-grupo="spring-02-1-1"><span>Sé qué proyectos usará la ruta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-1-4" data-grupo="spring-02-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-1-5" data-grupo="spring-02-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/01-spring-con-maven/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/01-spring-con-maven/02-spring-context-y-dependencias-transitivas/' | relative_url }}">02.1.2 · <code>spring-context</code> y dependencias transitivas →</a>
</div>
