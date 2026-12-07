---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Recurso, colección y URL"
search_title: "Spring · Nivel 04.2.1 · Recurso, colección y URL"
search_description: "En REST la URL nombra cosas: /api/juegos es la colección y /api/juegos/2 un recurso; el verbo lo pone HTTP."
permalink: /spring/leccion04/02-el-contrato-rest/01-recurso-coleccion-y-url/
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

# Recurso, colección y URL

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.2 · El contrato REST</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir recurso y colección.
- Escribir URL con sustantivos.
- Usar parámetros de consulta para filtrar.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 04.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>En REST la URL nombra <strong>cosas</strong>: <code>/api/juegos</code> es la colección y <code>/api/juegos/2</code> un recurso; el verbo lo pone HTTP.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de URL de la API. En el centro, qué pasa en tres pasos: 1, Colección: /api/juegos; 2, Recurso: /api/juegos/2; 3, Filtro: ?genero=Aventura. A la derecha, qué comprobar: GET /api/juegos?genero=aventura → Una lista con «Castillo de…; GET /api/juegos?genero=Deportes → 200 con []. Debajo: la URL dice qué; el verbo dice qué hacer." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de URL de la API. En el centro, qué pasa en tres pasos: 1, Colección: /api/juegos; 2, Recurso: /api/juegos/2; 3, Filtro: ?genero=Aventura. A la derecha, qué comprobar: GET /api/juegos?genero=aventura → Una lista con «Castillo de…; GET /api/juegos?genero=Deportes → 200 con []. Debajo: la URL dice qué; el verbo dice qué hacer.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Sustantivo en plural: <code>juegos</code>: la colección.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>/api/juegos</code>. <code>/api/juegos/2</code>. <code>?genero=Aventura</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>GET /api/juegos?genero=aventura</code>: una lista con «Castillo de Bits».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la URL dice qué; el verbo dice qué hacer.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**URL de la API**

```text
/api/juegos                     la colección de juegos
/api/juegos/2                   el juego con id 2
/api/juegos?genero=Aventura     la colección, filtrada
/api/juegos?limite=5            la colección, como mucho 5

Mal: /api/getJuegos   /api/borrarJuego?id=2   /api/juego/listar
```

Prueba el filtro:

```sh
curl -i "http://localhost:8080/api/juegos?genero=aventura"
```

### Línea a línea

1. Sustantivo en plural: `juegos`: la colección.
2. `/{id}`: un elemento de la colección.
3. `?genero=…`: parámetro de consulta: filtra sin crear otra URL.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Poner el verbo en la URL</strong><p><code>/api/borrarJuego</code> repite lo que ya dice DELETE.</p><p><strong>Solución:</strong> Usa <code>DELETE /api/juegos/2</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>/{id}</code> para filtrar</strong><p><code>/api/juegos/Aventura</code> parece un juego con id «Aventura».</p><p><strong>Solución:</strong> Filtra con <code>?genero=Aventura</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `GET /api/juegos?genero=aventura`

<details markdown="1">
<summary>Ver respuesta</summary>

Una lista con «Castillo de Bits»

</details>

**2.** `GET /api/juegos?genero=Deportes`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con `[]`: ninguno, pero no es un error

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la URL del juego 3.

<details markdown="1">
<summary>Ver solución</summary>

/api/juegos/3

</details>

**B2.** Escribe la URL de los juegos de Estrategia.

<details markdown="1">
<summary>Ver solución</summary>

/api/juegos?genero=Estrategia

</details>

### Estándar

**E1.** ¿Por qué `?genero=Deportes` devuelve 200 y no 404?

<details markdown="1">
<summary>Ver solución</summary>

Porque la colección existe; solo está vacía tras filtrar.

</details>

### Reto (opcional)

Diseña las URL de las reseñas de un juego: la colección y una reseña concreta.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-2-1-1" data-grupo="spring-04-2-1"><span>Sé distinguir recurso y colección.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-1-2" data-grupo="spring-04-2-1"><span>Sé escribir URL con sustantivos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-1-3" data-grupo="spring-04-2-1"><span>Sé filtrar con parámetros de consulta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-1-4" data-grupo="spring-04-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-1-5" data-grupo="spring-04-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/02-el-contrato-rest/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/02-el-contrato-rest/02-verbos-seguros-e-idempotentes/' | relative_url }}">04.2.2 · Verbos seguros e idempotentes →</a>
</div>
