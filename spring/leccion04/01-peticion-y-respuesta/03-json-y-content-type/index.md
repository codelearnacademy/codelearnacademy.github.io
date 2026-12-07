---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "JSON y `Content-Type`"
search_title: "Spring · Nivel 04.1.3 · JSON y `Content-Type`"
search_description: "JSON escribe objetos con {} y listas con []; la cabecera Content-Type: application/json avisa de que el cuerpo es JSON."
permalink: /spring/leccion04/01-peticion-y-respuesta/03-json-y-content-type/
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

# JSON y `Content-Type`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.1 · Petición y respuesta</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer objetos y listas JSON.
- Relacionar JSON con un objeto Java.
- Usar la cabecera `Content-Type`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>JSON</strong> escribe objetos con <code>{}</code> y listas con <code>[]</code>; la cabecera <strong><code>Content-Type: application/json</code></strong> avisa de que el cuerpo es JSON.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Un juego en JSON y en Java. En el centro, qué pasa en tres pasos: 1, Objetos: {} con pares nombre-valor; 2, Listas: [] con elementos; 3, Formato: Content-Type dice cómo leer el cuerpo. A la derecha, qué comprobar: POST con Content-Type: text/plain → HTTP/1.1 415; ¿Qué Content-Type trae un 404? → application/problem+json. Debajo: JSON es texto con forma de objeto; Content-Type lo anuncia." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Un juego en JSON y en Java. En el centro, qué pasa en tres pasos: 1, Objetos: {} con pares nombre-valor; 2, Listas: [] con elementos; 3, Formato: Content-Type dice cómo leer el cuerpo. A la derecha, qué comprobar: POST con Content-Type: text/plain → HTTP/1.1 415; ¿Qué Content-Type trae un 404? → application/problem+json. Debajo: JSON es texto con forma de objeto; Content-Type lo anuncia.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>{ … }</code>: un objeto: pares <code>"nombre": valor</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>{}</code> con pares nombre-valor. <code>[]</code> con elementos. <code>Content-Type</code> dice cómo leer el cuerpo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>POST con <code>Content-Type: text/plain</code>: <code>HTTP/1.1 415</code>: la API solo acepta JSON.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> JSON es texto con forma de objeto; Content-Type lo anuncia.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Un juego en JSON y en Java**

```text
{                                   JuegoResponse(
  "id": 2,                            id = 2,
  "titulo": "Castillo de Bits",      titulo = "Castillo de Bits",
  "genero": "Aventura",              genero = "Aventura",
  "precio": 9.99,                    precio = 9.99,
  "desarrolladora": "Lumen Games"    desarrolladora = "Lumen Games"
}                                   )
```

Envía un POST con texto plano:

```sh
curl -i -X POST http://localhost:8080/api/juegos -H "Content-Type: text/plain" -d "hola"
```

### Línea a línea

1. `{ … }`: un objeto: pares `"nombre": valor`.
2. `[ … ]`: una lista: `GET /api/juegos` devuelve una lista de objetos.
3. Textos entre comillas, números sin comillas: `"9.99"` sería un texto, no un número.
4. `application/problem+json`: JSON con el formato estándar de los errores.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Comillas simples en JSON</strong><p>JSON solo acepta comillas dobles.</p><p><strong>Solución:</strong> <code>{"titulo":"Torre"}</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Coma después del último campo</strong><p>JSON no la admite.</p><p><strong>Solución:</strong> Quita la coma final.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST con `Content-Type: text/plain`

<details markdown="1">
<summary>Ver respuesta</summary>

`HTTP/1.1 415`: la API solo acepta JSON

</details>

**2.** ¿Qué `Content-Type` trae un 404?

<details markdown="1">
<summary>Ver respuesta</summary>

`application/problem+json`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe en JSON un juego «Torre de Cristal», Puzle, 4.99, Lumen Games.

<details markdown="1">
<summary>Ver solución</summary>

```java
{"titulo":"Torre de Cristal","genero":"Puzle","precio":4.99,"desarrolladora":"Lumen Games"}
```

</details>

**B2.** ¿Qué devuelve `GET /api/juegos`, un objeto o una lista?

<details markdown="1">
<summary>Ver solución</summary>

Una lista: empieza por `[`.

</details>

### Estándar

**E1.** ¿Qué código devuelve un POST con `text/plain`?

<details markdown="1">
<summary>Ver solución</summary>

415 Unsupported Media Type.

</details>

### Reto (opcional)

Envía el JSON con un error de sintaxis (falta una comilla). ¿Qué código devuelve la API?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-1-3-1" data-grupo="spring-04-1-3"><span>Sé leer JSON.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-3-2" data-grupo="spring-04-1-3"><span>Sé relacionarlo con un objeto Java.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-3-3" data-grupo="spring-04-1-3"><span>Sé para qué sirve Content-Type.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-3-4" data-grupo="spring-04-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-1-3-5" data-grupo="spring-04-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/01-peticion-y-respuesta/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/02-el-contrato-rest/' | relative_url }}">04.2 · El contrato REST →</a>
</div>
