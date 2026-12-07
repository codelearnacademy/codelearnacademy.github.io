---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "GET de la colección"
search_title: "Spring · Nivel 05.2.1 · GET de la colección"
search_description: "Un método que devuelve List<Juego> responde una lista JSON: [ {…}, {…}, {…} ]."
permalink: /spring/leccion05/02-consultar/01-get-de-la-coleccion/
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

# GET de la colección

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 4</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">05.2 · Consultar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Devolver una lista como JSON.
- Leer la respuesta con curl.
- Contar los elementos.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 05.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Un método que devuelve <code>List&lt;Juego&gt;</code> responde una <strong>lista JSON</strong>: <code>[ {…}, {…}, {…} ]</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/05-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/05-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Lista Java: List&lt;Juego&gt;; 2, Lista JSON: [ {…}, {…} ]; 3, Vacía: [] con 200. A la derecha, la salida: [{&quot;id&quot;:1,&quot;titulo&quot;:&quot;Rally Nebulosa&quot;,&quot;genero&quot;:&quot;Carreras&quot;,&quot;prec;  {&quot;id&quot;:2,&quot;titulo&quot;:&quot;Castillo de Bits&quot;,&quot;genero&quot;:&quot;Aventura&quot;,&quot;pr;  {&quot;id&quot;:3,&quot;titulo&quot;:&quot;Órbita Cero&quot;,&quot;genero&quot;:&quot;Estrategia&quot;,&quot;preci. Debajo: devuelves una lista y Spring escribe el JSON." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Lista Java: List&lt;Juego&gt;; 2, Lista JSON: [ {…}, {…} ]; 3, Vacía: [] con 200. A la derecha, la salida: [{&quot;id&quot;:1,&quot;titulo&quot;:&quot;Rally Nebulosa&quot;,&quot;genero&quot;:&quot;Carreras&quot;,&quot;prec;  {&quot;id&quot;:2,&quot;titulo&quot;:&quot;Castillo de Bits&quot;,&quot;genero&quot;:&quot;Aventura&quot;,&quot;pr;  {&quot;id&quot;:3,&quot;titulo&quot;:&quot;Órbita Cero&quot;,&quot;genero&quot;:&quot;Estrategia&quot;,&quot;preci. Debajo: devuelves una lista y Spring escribe el JSON.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>List&lt;Juego&gt;</code>: Jackson escribe <code>[</code> y un objeto por juego.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>List&lt;Juego&gt;</code>. <code>[ {…}, {…} ]</code>. <code>[]</code> con 200.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La salida aparece en el panel 3 de la imagen.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> devuelves una lista y Spring escribe el JSON.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** GET /api/juegos y GET /api/juegos?genero=Aventura */
@GetMapping
public List<Juego> listar(@RequestParam(required = false) String genero) {
    return servicio.listar(genero);
}
```

Pide la colección:

```sh
curl -i http://localhost:8080/api/juegos
```

**Resultado esperado**

```json
[{"id":1,"titulo":"Rally Nebulosa","genero":"Carreras","precio":14.99,"desarrolladora":"Estudio Píxel"},
 {"id":2,"titulo":"Castillo de Bits","genero":"Aventura","precio":9.99,"desarrolladora":"Lumen Games"},
 {"id":3,"titulo":"Órbita Cero","genero":"Estrategia","precio":19.99,"desarrolladora":"Estudio Píxel"}]
```

### Línea a línea

1. `List<Juego>`: Jackson escribe `[` y un objeto por juego.
2. Lista vacía: se escribe `[]` y el código es 200.
3. `required = false`: el género es opcional: sin él, `genero` vale `null`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver <code>null</code> en lugar de una lista vacía</strong><p>El cliente recibe un cuerpo vacío y tiene que comprobarlo.</p><p><strong>Solución:</strong> Devuelve <code>List.of()</code> o la lista filtrada.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Esperar que los cambios duren al reiniciar</strong><p>Los juegos están en memoria.</p><p><strong>Solución:</strong> En la lección 09 se guardarán de verdad.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `curl -i …/api/juegos`

<details markdown="1">
<summary>Ver respuesta</summary>

`200`, `Content-Type: application/json` y la lista de tres juegos

</details>

**2.** ¿Cuántos `{` tiene la respuesta?

<details markdown="1">
<summary>Ver respuesta</summary>

Tres, uno por juego

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué tipo devuelve `listar()`?

<details markdown="1">
<summary>Ver solución</summary>

`List<Juego>`.

</details>

**B2.** ¿Qué código responde una lista vacía?

<details markdown="1">
<summary>Ver solución</summary>

200.

</details>

### Estándar

**E1.** Copia la respuesta de la colección.

<details markdown="1">
<summary>Ver solución</summary>

```text
[{"id":1,"titulo":"Rally Nebulosa","genero":"Carreras","precio":14.99,"desarrolladora":"Estudio Píxel"},
 {"id":2,"titulo":"Castillo de Bits","genero":"Aventura","precio":9.99,"desarrolladora":"Lumen Games"},
 {"id":3,"titulo":"Órbita Cero","genero":"Estrategia","precio":19.99,"desarrolladora":"Estudio Píxel"}]
```

</details>

### Reto (opcional)

Cambia el repositorio para que empiece con cuatro juegos. ¿Qué comprobación falla y por qué?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-2-1-1" data-grupo="spring-05-2-1"><span>Sé devolver una lista JSON.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-1-2" data-grupo="spring-05-2-1"><span>Sé leerla con curl.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-1-3" data-grupo="spring-05-2-1"><span>Sé qué pasa con una lista vacía.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-1-4" data-grupo="spring-05-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-1-5" data-grupo="spring-05-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/02-consultar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion05/02-consultar/02-pathvariable-y-404/' | relative_url }}">05.2.2 · <code>@PathVariable</code> y el 404 →</a>
</div>
