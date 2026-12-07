---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Códigos de estado"
search_title: "Spring · Nivel 04.2.3 · Códigos de estado"
search_description: "El código de estado resume el resultado: 2xx bien, 4xx error del cliente, 5xx error del servidor."
permalink: /spring/leccion04/02-el-contrato-rest/03-codigos-de-estado/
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

# Códigos de estado

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.2 · El contrato REST</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Clasificar los códigos por familias.
- Elegir el código de cada respuesta de la API.
- Leer un ProblemDetail.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>El <strong>código de estado</strong> resume el resultado: <strong>2xx</strong> bien, <strong>4xx</strong> error del cliente, <strong>5xx</strong> error del servidor.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Códigos de la API de PIXEL PLAY. En el centro, qué pasa en tres pasos: 1, 2xx: Ha ido bien; 2, 4xx: Corrige la petición; 3, 5xx: Falla el servidor. A la derecha, qué comprobar: GET /api/juegos/99 → 404 con detail «No existe ningún juego con…; GET /api/juegos/abc → 400: el id tiene que ser un número; DELETE /api/juegos → 405: no se puede borrar la colección entera. Debajo: el código responde antes que el cuerpo: léelo primero." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Códigos de la API de PIXEL PLAY. En el centro, qué pasa en tres pasos: 1, 2xx: Ha ido bien; 2, 4xx: Corrige la petición; 3, 5xx: Falla el servidor. A la derecha, qué comprobar: GET /api/juegos/99 → 404 con detail «No existe ningún juego con…; GET /api/juegos/abc → 400: el id tiene que ser un número; DELETE /api/juegos → 405: no se puede borrar la colección entera. Debajo: el código responde antes que el cuerpo: léelo primero.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>4xx: el cliente puede corregir la petición.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Ha ido bien. Corrige la petición. Falla el servidor.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>GET /api/juegos/99</code>: <code>404</code> con <code>detail</code> «No existe ningún juego con id 99.».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el código responde antes que el cuerpo: léelo primero.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Códigos de la API de PIXEL PLAY**

```text
200 OK                   GET, PUT y PATCH con éxito
201 Created              POST: juego creado (con Location)
204 No Content           DELETE: borrado, sin cuerpo
400 Bad Request          datos no válidos o id que no es número
404 Not Found            no existe ese juego
405 Method Not Allowed   verbo no admitido en esa URL
409 Conflict             título repetido
415 Unsupported Media    el cuerpo no es JSON
500 Internal Error       fallo del servidor (no debería pasar)
```

**Respuesta 404**

```http
HTTP/1.1 404
Content-Type: application/problem+json

{"type":"about:blank","title":"Not Found","status":404,
 "detail":"No existe ningún juego con id 99.","instance":"/api/juegos/99"}
```

Pide un juego que no existe y uno con id no numérico:

```sh
curl -i http://localhost:8080/api/juegos/99
curl -i http://localhost:8080/api/juegos/abc
```

### Línea a línea

1. 4xx: el cliente puede corregir la petición.
2. 5xx: el problema está en el servidor.
3. ProblemDetail: formato estándar de error: `title`, `status`, `detail`, `instance`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver 200 con un mensaje de error en el cuerpo</strong><p>El cliente cree que ha ido bien.</p><p><strong>Solución:</strong> Usa el código de error adecuado.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Confundir 400 y 404</strong><p>400: la petición está mal formada; 404: está bien, pero no hay nada ahí.</p><p><strong>Solución:</strong> Mira si el problema es la forma o la existencia.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `GET /api/juegos/99`

<details markdown="1">
<summary>Ver respuesta</summary>

`404` con `detail` «No existe ningún juego con id 99.»

</details>

**2.** `GET /api/juegos/abc`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`: el id tiene que ser un número

</details>

**3.** `DELETE /api/juegos`

<details markdown="1">
<summary>Ver respuesta</summary>

`405`: no se puede borrar la colección entera

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué código devuelve un POST con título repetido?

<details markdown="1">
<summary>Ver solución</summary>

409.

</details>

**B2.** ¿Qué familia indica un error del cliente?

<details markdown="1">
<summary>Ver solución</summary>

4xx.

</details>

### Estándar

**E1.** Copia la respuesta orientativa de `GET /api/juegos/99`.

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 404
Content-Type: application/problem+json

{"type":"about:blank","title":"Not Found","status":404,
 "detail":"No existe ningún juego con id 99.","instance":"/api/juegos/99"}
```

</details>

### Reto (opcional)

Envía el POST de `juego-invalido.json` y cuenta cuántos campos aparecen en `errores`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-2-3-1" data-grupo="spring-04-2-3"><span>Sé las familias de códigos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-3-2" data-grupo="spring-04-2-3"><span>Sé qué código usa cada operación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-3-3" data-grupo="spring-04-2-3"><span>Sé leer un ProblemDetail.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-3-4" data-grupo="spring-04-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-3-5" data-grupo="spring-04-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/02-el-contrato-rest/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/03-probar-una-api/' | relative_url }}">04.3 · Probar una API →</a>
</div>
