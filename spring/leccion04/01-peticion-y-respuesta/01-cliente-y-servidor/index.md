---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Cliente y servidor"
search_title: "Spring · Nivel 04.1.1 · Cliente y servidor"
search_description: "El cliente (navegador, curl, una app) envía una petición; el servidor (la API) la procesa y devuelve una respuesta."
permalink: /spring/leccion04/01-peticion-y-respuesta/01-cliente-y-servidor/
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

# Cliente y servidor

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.1 · Petición y respuesta</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir cliente y servidor.
- Explicar el ciclo petición-respuesta.
- Arrancar la API de PIXEL PLAY.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 03 terminada y el ZIP `04-api-completa.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p>El <strong>cliente</strong> (navegador, curl, una app) envía una petición; el <strong>servidor</strong> (la API) la procesa y devuelve una respuesta.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de El ciclo. En el centro, qué pasa en tres pasos: 1, Pregunta: El cliente envía una petición; 2, Procesa: El servidor ejecuta el código de la API; 3, Responde: Siempre vuelve una respuesta. A la derecha, qué comprobar: El navegador con la API arrancada → La lista de los tres juegos…; El navegador con la API parada → Error de conexión. Debajo: una API es un servidor que responde a peticiones." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de El ciclo. En el centro, qué pasa en tres pasos: 1, Pregunta: El cliente envía una petición; 2, Procesa: El servidor ejecuta el código de la API; 3, Responde: Siempre vuelve una respuesta. A la derecha, qué comprobar: El navegador con la API arrancada → La lista de los tres juegos…; El navegador con la API parada → Error de conexión. Debajo: una API es un servidor que responde a peticiones.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Cliente: quien pregunta: no sabe cómo está hecha la API.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El cliente envía una petición. El servidor ejecuta el código de la API. Siempre vuelve una respuesta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>El navegador con la API arrancada: la lista de los tres juegos en JSON.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> una API es un servidor que responde a peticiones.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**El ciclo**

```text
Cliente (curl)                         Servidor (API en localhost:8080)
    │  GET /api/juegos/2   ──────────────▶  busca el juego 2
    │                                       │
    ◀──────────────  200 + JSON del juego   │
```

Arranca la API y abre http://localhost:8080/api/juegos en el navegador.

### Línea a línea

1. Cliente: quien pregunta: no sabe cómo está hecha la API.
2. Servidor: quien responde: Tomcat recibe y Spring llama a tu código.
3. `localhost:8080`: tu propio ordenador, en el puerto de la API.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Connection refused</code></pre><p>La API no está arrancada o escucha en otro puerto.</p><p><strong>Solución:</strong> Arráncala y mira el puerto en el registro.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que el navegador es la API</strong><p>El navegador es solo un cliente.</p><p><strong>Solución:</strong> curl o Swagger UI hacen la misma petición.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** El navegador con la API arrancada

<details markdown="1">
<summary>Ver respuesta</summary>

La lista de los tres juegos en JSON

</details>

**2.** El navegador con la API parada

<details markdown="1">
<summary>Ver respuesta</summary>

Error de conexión: nadie responde en el 8080

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Quién es el cliente cuando usas curl?

<details markdown="1">
<summary>Ver solución</summary>

curl.

</details>

**B2.** ¿Qué devuelve siempre el servidor?

<details markdown="1">
<summary>Ver solución</summary>

Una respuesta, aunque sea de error.

</details>

### Estándar

**E1.** Nombra tres clientes que podrían usar la API de PIXEL PLAY.

<details markdown="1">
<summary>Ver solución</summary>

El navegador, curl y una aplicación móvil (o Swagger UI).

</details>

### Reto (opcional)

Averigua la IP de tu equipo y pide a un compañero que abra `http://TU_IP:8080/api/juegos`. ¿Funciona? ¿Por qué?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-1-1-1" data-grupo="spring-04-1-1"><span>Sé qué es cliente y servidor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-1-2" data-grupo="spring-04-1-1"><span>Sé explicar el ciclo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-1-3" data-grupo="spring-04-1-1"><span>He arrancado la API.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-1-4" data-grupo="spring-04-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-1-5" data-grupo="spring-04-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/02-partes-de-una-peticion-y-una-respuesta/' | relative_url }}">04.1.2 · Partes de una petición y una respuesta →</a>
</div>
