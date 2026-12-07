---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "Autoconfiguración y convención"
search_title: "Spring · Nivel 03.2.2 · Autoconfiguración y convención"
search_description: "La autoconfiguración crea beans según las librerías del proyecto: si está Spring MVC, configura Tomcat, Jackson y el DispatcherServlet."
permalink: /spring/leccion03/02-como-arranca/02-autoconfiguracion-y-convencion/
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

# Autoconfiguración y convención

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.2 · Cómo arranca</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué es la autoconfiguración.
- Ver el informe de condiciones.
- Saber cómo se cambia un valor por defecto.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>La <strong>autoconfiguración</strong> crea beans según las librerías del proyecto: si está Spring MVC, configura Tomcat, Jackson y el <code>DispatcherServlet</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Qué decide Spring Boot por ti. En el centro, qué pasa en tres pasos: 1, Detecta: Boot mira qué librerías hay; 2, Crea: Configura los beans que esas librerías necesitan; 3, Cede: Tus propiedades y tus beans tienen prioridad. A la derecha, qué comprobar: Busca DispatcherServletAutoConfiguration en el informe →…; Busca DataSourceAutoConfiguration → Aparece en «Negative…. Debajo: convención primero; tu configuración, encima." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Qué decide Spring Boot por ti. En el centro, qué pasa en tres pasos: 1, Detecta: Boot mira qué librerías hay; 2, Crea: Configura los beans que esas librerías necesitan; 3, Cede: Tus propiedades y tus beans tienen prioridad. A la derecha, qué comprobar: Busca DispatcherServletAutoConfiguration en el informe →…; Busca DataSourceAutoConfiguration → Aparece en «Negative…. Debajo: convención primero; tu configuración, encima.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Convención: si no dices nada, se usa un valor razonable (puerto 8080).</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Boot mira qué librerías hay. Configura los beans que esas librerías necesitan. Tus propiedades y tus beans tienen prioridad.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Busca <code>DispatcherServletAutoConfiguration</code> en el informe: aparece en «Positive matches».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> convención primero; tu configuración, encima.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Qué decide Spring Boot por ti**

```text
¿Hay Spring MVC en el classpath?  → crea DispatcherServlet
¿Hay Tomcat?                     → arranca un servidor en el 8080
¿Hay Jackson?                    → convierte objetos a JSON
¿Has creado tú ese bean?         → usa el tuyo y no crea otro
¿Hay server.port en propiedades? → usa ese puerto
```

Arranca con el informe de autoconfiguración:

```sh
mvn spring-boot:run -Dspring-boot.run.arguments=--debug
```

### Línea a línea

1. Convención: si no dices nada, se usa un valor razonable (puerto 8080).
2. Configuración: cambias el valor con una propiedad (`server.port`).
3. Tu bean gana: si declaras un bean del mismo tipo, Boot no crea el suyo.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que la autoconfiguración es magia</strong><p>Son clases <code>@Configuration</code> con condiciones.</p><p><strong>Solución:</strong> Léelas en el informe de <code>--debug</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Añadir un starter de base de datos sin configurarla</strong><p>Boot intenta crear un <code>DataSource</code> y falla al arrancar.</p><p><strong>Solución:</strong> Añade la dependencia solo cuando la vayas a usar (lección 09).</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Busca `DispatcherServletAutoConfiguration` en el informe

<details markdown="1">
<summary>Ver respuesta</summary>

Aparece en «Positive matches»

</details>

**2.** Busca `DataSourceAutoConfiguration`

<details markdown="1">
<summary>Ver respuesta</summary>

Aparece en «Negative matches»: no hay base de datos

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué crea Boot porque está Spring MVC?

<details markdown="1">
<summary>Ver solución</summary>

El `DispatcherServlet`.

</details>

**B2.** ¿Cómo cambias el puerto 8080?

<details markdown="1">
<summary>Ver solución</summary>

Con `server.port` en las propiedades.

</details>

### Estándar

**E1.** ¿Por qué `DataSourceAutoConfiguration` sale en Negative matches?

<details markdown="1">
<summary>Ver solución</summary>

Porque el proyecto no tiene ninguna librería de base de datos.

</details>

### Reto (opcional)

Busca en el informe de `--debug` qué clase configura Jackson y apunta la condición que la activa.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-2-2-1" data-grupo="spring-03-2-2"><span>Sé qué es la autoconfiguración.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-2-2" data-grupo="spring-03-2-2"><span>Sé leer el informe de <code>--debug</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-2-3" data-grupo="spring-03-2-2"><span>Sé cambiar un valor por defecto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-2-4" data-grupo="spring-03-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-2-2-5" data-grupo="spring-03-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/02-como-arranca/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/02-como-arranca/03-tomcat-embebido-y-jar/' | relative_url }}">03.2.3 · Tomcat embebido y JAR ejecutable →</a>
</div>
