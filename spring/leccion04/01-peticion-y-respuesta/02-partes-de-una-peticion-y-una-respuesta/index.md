---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Partes de una petición y una respuesta"
search_title: "Spring · Nivel 04.1.2 · Partes de una petición y una respuesta"
search_description: "Petición y respuesta tienen tres partes: línea inicial, cabeceras y cuerpo, separadas por una línea en blanco."
permalink: /spring/leccion04/01-peticion-y-respuesta/02-partes-de-una-peticion-y-una-respuesta/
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

# Partes de una petición y una respuesta

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.1 · Petición y respuesta</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Señalar la línea, las cabeceras y el cuerpo.
- Leer una respuesta con `curl -i`.
- Reconocer la cabecera `Location`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Petición y respuesta tienen tres partes: <strong>línea inicial</strong>, <strong>cabeceras</strong> y <strong>cuerpo</strong>, separadas por una línea en blanco.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Petición POST. En el centro, qué pasa en tres pasos: 1, Línea: Verbo y ruta, o código de estado; 2, Cabeceras: Información sobre el mensaje; 3, Cuerpo: Los datos, separados por una línea en blanco. A la derecha, qué comprobar: curl -i …/api/juegos/2 → HTTP/1.1 200, cabeceras; Sin -i → Solo el cuerpo. Debajo: línea, cabeceras, línea en blanco y cuerpo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Petición POST. En el centro, qué pasa en tres pasos: 1, Línea: Verbo y ruta, o código de estado; 2, Cabeceras: Información sobre el mensaje; 3, Cuerpo: Los datos, separados por una línea en blanco. A la derecha, qué comprobar: curl -i …/api/juegos/2 → HTTP/1.1 200, cabeceras; Sin -i → Solo el cuerpo. Debajo: línea, cabeceras, línea en blanco y cuerpo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>POST /api/juegos HTTP/1.1</code>: línea de la petición: verbo, ruta y versión.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Verbo y ruta, o código de estado. Información sobre el mensaje. Los datos, separados por una línea en blanco.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>curl -i …/api/juegos/2</code>: <code>HTTP/1.1 200</code>, cabeceras y el JSON de «Castillo de Bits».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> línea, cabeceras, línea en blanco y cuerpo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Petición POST**

```http
POST /api/juegos HTTP/1.1
Host: localhost:8080
Content-Type: application/json
Accept: application/json

{"titulo":"Torre de Cristal","genero":"Puzle","precio":4.99,"desarrolladora":"Lumen Games"}
```

**Respuesta 201**

```http
HTTP/1.1 201
Location: /api/juegos/4
Content-Type: application/json

{"id":4,"titulo":"Torre de Cristal","genero":"Puzle","precio":4.99,"desarrolladora":"Lumen Games"}
```

Mira una respuesta completa:

```sh
curl -i http://localhost:8080/api/juegos/2
```

### Línea a línea

1. `POST /api/juegos HTTP/1.1`: línea de la petición: verbo, ruta y versión.
2. `HTTP/1.1 201`: línea de la respuesta: el código de estado.
3. `Location: /api/juegos/4`: cabecera con la URL del juego creado.
4. Línea en blanco: separa las cabeceras del cuerpo.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: No ver el código de estado</strong><p>curl sin <code>-i</code> solo muestra el cuerpo.</p><p><strong>Solución:</strong> Usa <code>curl -i</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: En PowerShell <code>curl</code> hace otra cosa</strong><p><code>curl</code> es un alias de <code>Invoke-WebRequest</code>.</p><p><strong>Solución:</strong> Escribe <code>curl.exe</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `curl -i …/api/juegos/2`

<details markdown="1">
<summary>Ver respuesta</summary>

`HTTP/1.1 200`, cabeceras y el JSON de «Castillo de Bits»

</details>

**2.** Sin `-i`

<details markdown="1">
<summary>Ver respuesta</summary>

Solo el cuerpo

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué parte lleva el JSON?

<details markdown="1">
<summary>Ver solución</summary>

El cuerpo.

</details>

**B2.** ¿Qué cabecera trae la URL del recurso creado?

<details markdown="1">
<summary>Ver solución</summary>

Location.

</details>

### Estándar

**E1.** Copia la respuesta de `curl -i …/api/juegos/2`, sin la cabecera Date.

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 200
Content-Type: application/json

{"id":2,"titulo":"Castillo de Bits","genero":"Aventura","precio":9.99,"desarrolladora":"Lumen Games"}
```

</details>

### Reto (opcional)

Lanza `curl -v http://localhost:8080/api/juegos/2` y separa lo que envía curl (`>`) de lo que recibe (`<`).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-1-2-1" data-grupo="spring-04-1-2"><span>Sé las tres partes de un mensaje.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-2-2" data-grupo="spring-04-1-2"><span>Sé usar <code>curl -i</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-2-3" data-grupo="spring-04-1-2"><span>Sé para qué sirve Location.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-2-4" data-grupo="spring-04-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-2-5" data-grupo="spring-04-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/03-json-y-content-type/' | relative_url }}">04.1.3 · JSON y <code>Content-Type</code> →</a>
</div>
