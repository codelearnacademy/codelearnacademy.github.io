---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "201 Created y `Location`"
search_title: "Spring · Nivel 06.2.3 · 201 Created y `Location`"
search_description: "Un POST que crea responde 201 y la cabecera Location con la URL del juego nuevo, para que el cliente pueda pedirlo."
permalink: /spring/leccion06/02-responder-bien/03-201-y-location/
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

# 201 Created y `Location`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.2 · Responder bien</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Construir la URL del recurso creado.
- Responder 201 con `Location`.
- Completar el TODO 3.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Un POST que crea responde <strong>201</strong> y la cabecera <strong><code>Location</code></strong> con la URL del juego nuevo, para que el cliente pueda pedirlo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Guardar: El servicio devuelve el juego con id; 2, Ubicar: La URL /api/juegos/{id}; 3, Responder: 201 + Location + juego. A la derecha, qué comprobar: POST de juego-nuevo.json → HTTP/1.1 201
Location; GET de la URL de Location → El mismo juego, 200. Debajo: el 201 dice «creado» y Location dice «está aquí»." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Guardar: El servicio devuelve el juego con id; 2, Ubicar: La URL /api/juegos/{id}; 3, Responder: 201 + Location + juego. A la derecha, qué comprobar: POST de juego-nuevo.json → HTTP/1.1 201
Location; GET de la URL de Location → El mismo juego, 200. Debajo: el 201 dice «creado» y Location dice «está aquí».</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>URI.create("/api/juegos/" + creado.getId())</code>: la URL del juego con el id que le ha dado el repositorio.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El servicio devuelve el juego con id. La URL <code>/api/juegos/{id}</code>. 201 + Location + juego.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>POST de <code>juego-nuevo.json</code>: HTTP/1.1 201
Location: /api/juegos/4
Content-Type: application/json

{"id":4,"titulo":"Torre de Cristal","genero":"Puzle",
 "precio":4.99,"desarrolladora":"Lumen Games"}.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el 201 dice «creado» y Location dice «está aquí».</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
Juego creado = servicio.crear(JuegoMapper.aDominio(peticion));
URI ubicacion = URI.create("/api/juegos/" + creado.getId());
return ResponseEntity.created(ubicacion).body(JuegoMapper.aRespuesta(creado));
```

**Respuesta**

```http
HTTP/1.1 201
Location: /api/juegos/4
Content-Type: application/json

{"id":4,"titulo":"Torre de Cristal","genero":"Puzle",
 "precio":4.99,"desarrolladora":"Lumen Games"}
```

Completa el TODO 3 y comprueba:

```sh
mvn test -Dtest=ComprobarLeccion06
```

### Línea a línea

1. `URI.create("/api/juegos/" + creado.getId())`: la URL del juego con el id que le ha dado el repositorio.
2. `created(ubicacion)`: 201 y `Location: /api/juegos/4`.
3. `.body(JuegoMapper.aRespuesta(creado))`: el juego creado, ya con su id.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>Location</code> con <code>null</code> al final</strong><p>Se ha usado el juego antes de guardarlo (<code>peticion</code> en lugar de <code>creado</code>).</p><p><strong>Solución:</strong> Usa el que devuelve el servicio.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Construir la URL con <code>localhost:8080</code></strong><p>Deja de funcionar en otro servidor.</p><p><strong>Solución:</strong> Usa una ruta relativa: <code>/api/juegos/4</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST de `juego-nuevo.json`

<details markdown="1">
<summary>Ver respuesta</summary>

HTTP/1.1 201
Location: /api/juegos/4
Content-Type: application/json

{"id":4,"titulo":"Torre de Cristal","genero":"Puzle",
 "precio":4.99,"desarrolladora":"Lumen Games"}

</details>

**2.** `GET` de la URL de `Location`

<details markdown="1">
<summary>Ver respuesta</summary>

El mismo juego, 200

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe las dos líneas del TODO 3.

<details markdown="1">
<summary>Ver solución</summary>

```java
URI ubicacion = URI.create("/api/juegos/" + creado.getId());
return ResponseEntity.created(ubicacion).body(JuegoMapper.aRespuesta(creado));
```

</details>

**B2.** ¿Qué código responde?

<details markdown="1">
<summary>Ver solución</summary>

201.

</details>

### Estándar

**E1.** Copia la respuesta del POST.

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 201
Location: /api/juegos/4
Content-Type: application/json

{"id":4,"titulo":"Torre de Cristal","genero":"Puzle",
 "precio":4.99,"desarrolladora":"Lumen Games"}
```

</details>

### Reto (opcional)

Lee la cabecera `Location` desde un script con `curl -s -o /dev/null -w "%header{location}"` y pide después ese juego.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-2-3-1" data-grupo="spring-06-2-3"><span>Sé construir la URL.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-3-2" data-grupo="spring-06-2-3"><span>Sé responder 201 con Location.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-3-3" data-grupo="spring-06-2-3"><span>He completado el TODO 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-3-4" data-grupo="spring-06-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-2-3-5" data-grupo="spring-06-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/02-responder-bien/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/03-validar/' | relative_url }}">06.3 · Validar →</a>
</div>
