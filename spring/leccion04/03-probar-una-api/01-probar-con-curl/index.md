---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Probar con curl"
search_title: "Spring · Nivel 04.3.1 · Probar con curl"
search_description: "Con curl eliges el verbo (-X), las cabeceras (-H) y el cuerpo (-d); -i muestra el código y las cabeceras."
permalink: /spring/leccion04/03-probar-una-api/01-probar-con-curl/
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

# Probar con curl

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.3 · Probar una API</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Lanzar GET, POST, PUT, PATCH y DELETE con curl.
- Enviar un cuerpo JSON desde un archivo.
- Usar el script `peticiones.sh`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 04.2 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Con <strong>curl</strong> eliges el verbo (<code>-X</code>), las cabeceras (<code>-H</code>) y el cuerpo (<code>-d</code>); <code>-i</code> muestra el código y las cabeceras.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Peticiones con curl. En el centro, qué pasa en tres pasos: 1, Verbo: -X; 2, Cabeceras: -H; 3, Cuerpo: -d o -d @archivo. A la derecha, qué comprobar: POST de juego-nuevo.json → HTTP/1.1 201
Location; POST de juego-invalido.json → 400 con tres errores. Debajo: curl es el cliente más sencillo: lo que ves es lo que viaja." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Peticiones con curl. En el centro, qué pasa en tres pasos: 1, Verbo: -X; 2, Cabeceras: -H; 3, Cuerpo: -d o -d @archivo. A la derecha, qué comprobar: POST de juego-nuevo.json → HTTP/1.1 201
Location; POST de juego-invalido.json → 400 con tres errores. Debajo: curl es el cliente más sencillo: lo que ves es lo que viaja.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>-X POST</code>: el verbo; sin <code>-X</code>, curl usa GET.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>-X</code>. <code>-H</code>. <code>-d</code> o <code>-d @archivo</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>POST de <code>juego-nuevo.json</code>: HTTP/1.1 201
Location: /api/juegos/4
Content-Type: application/json

{"id":4,"titulo":"Torre de Cristal","genero":"Puzle","precio":4.99,"desarrolladora":"Lumen Games"}.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> curl es el cliente más sencillo: lo que ves es lo que viaja.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Peticiones con curl**

```sh
curl -i http://localhost:8080/api/juegos
curl -i -X POST http://localhost:8080/api/juegos \
     -H "Content-Type: application/json" \
     -d @peticiones/juego-nuevo.json
curl -i -X PATCH http://localhost:8080/api/juegos/1 \
     -H "Content-Type: application/json" -d '{"precio":7.50}'
curl -i -X DELETE http://localhost:8080/api/juegos/3
```

Lanza todas las peticiones de prueba:

```sh
./peticiones.sh
```

### Línea a línea

1. `-X POST`: el verbo; sin `-X`, curl usa GET.
2. `-H "Content-Type: application/json"`: avisa de que el cuerpo es JSON.
3. `-d @archivo`: el cuerpo sale del archivo; evita problemas con las comillas en Windows.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar <code>-H "Content-Type: application/json"</code></strong><p>curl envía <code>application/x-www-form-urlencoded</code>.</p><p><strong>Solución:</strong> Añade la cabecera: si no, la API responde 415.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Comillas en PowerShell</strong><p>PowerShell cambia las comillas del JSON.</p><p><strong>Solución:</strong> Usa <code>-d @peticiones/archivo.json</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST de `juego-nuevo.json`

<details markdown="1">
<summary>Ver respuesta</summary>

HTTP/1.1 201
Location: /api/juegos/4
Content-Type: application/json

{"id":4,"titulo":"Torre de Cristal","genero":"Puzle","precio":4.99,"desarrolladora":"Lumen Games"}

</details>

**2.** POST de `juego-invalido.json`

<details markdown="1">
<summary>Ver respuesta</summary>

`400` con tres errores: titulo, genero y precio

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el curl que borra el juego 2.

<details markdown="1">
<summary>Ver solución</summary>

curl -i -X DELETE http://localhost:8080/api/juegos/2

</details>

**B2.** ¿Qué opción envía un archivo como cuerpo?

<details markdown="1">
<summary>Ver solución</summary>

`-d @archivo`.

</details>

### Estándar

**E1.** ¿Qué responde el POST de `juego-invalido.json`?

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 400
Content-Type: application/problem+json

{"type":"about:blank","title":"Bad Request","status":400,
 "detail":"Revisa los campos indicados.","instance":"/api/juegos",
 "errores":[{"campo":"titulo","mensaje":"no debe estar vacío"},
            {"campo":"genero","mensaje":"debe empezar por mayúscula y llevar solo letras y espacios sueltos"},
            {"campo":"precio","mensaje":"debe ser mayor que o igual a 0"}]}
```

</details>

### Reto (opcional)

Escribe `peticiones.ps1` con tres peticiones para PowerShell usando `curl.exe`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-3-1-1" data-grupo="spring-04-3-1"><span>Sé elegir el verbo con curl.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-1-2" data-grupo="spring-04-3-1"><span>Sé enviar un cuerpo JSON.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-1-3" data-grupo="spring-04-3-1"><span>He ejecutado <code>peticiones.sh</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-1-4" data-grupo="spring-04-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-1-5" data-grupo="spring-04-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/03-probar-una-api/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/03-probar-una-api/02-swagger-ui-como-cliente/' | relative_url }}">04.3.2 · Swagger UI como cliente →</a>
</div>
