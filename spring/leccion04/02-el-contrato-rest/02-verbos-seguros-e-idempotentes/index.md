---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Verbos seguros e idempotentes"
search_title: "Spring · Nivel 04.2.2 · Verbos seguros e idempotentes"
search_description: "Seguro: no cambia nada (GET). Idempotente: repetirlo deja el servidor igual que hacerlo una vez (GET, PUT, DELETE)."
permalink: /spring/leccion04/02-el-contrato-rest/02-verbos-seguros-e-idempotentes/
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

# Verbos seguros e idempotentes

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.2 · El contrato REST</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Asociar cada verbo a una operación.
- Explicar qué es un verbo seguro.
- Explicar qué es un verbo idempotente.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>Seguro</strong>: no cambia nada (GET). <strong>Idempotente</strong>: repetirlo deja el servidor igual que hacerlo una vez (GET, PUT, DELETE).</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Verbos de la API. En el centro, qué pasa en tres pasos: 1, Leer: GET, seguro; 2, Escribir igual: PUT y DELETE, idempotentes; 3, Crear: POST, ni seguro ni idempotente. A la derecha, qué comprobar: Primer DELETE → 204; Segundo DELETE → 404; Dos POST iguales → El segundo responde 409. Debajo: el verbo dice qué pasa si repites la petición." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Verbos de la API. En el centro, qué pasa en tres pasos: 1, Leer: GET, seguro; 2, Escribir igual: PUT y DELETE, idempotentes; 3, Crear: POST, ni seguro ni idempotente. A la derecha, qué comprobar: Primer DELETE → 204; Segundo DELETE → 404; Dos POST iguales → El segundo responde 409. Debajo: el verbo dice qué pasa si repites la petición.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>POST no es idempotente: dos POST crean dos juegos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>GET, seguro. PUT y DELETE, idempotentes. POST, ni seguro ni idempotente.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Primer DELETE: <code>204</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el verbo dice qué pasa si repites la petición.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Verbos de la API**

```text
Verbo    URL               Qué hace                 Seguro  Idempotente
GET      /api/juegos       lista                    sí      sí
GET      /api/juegos/2     muestra uno              sí      sí
POST     /api/juegos       crea uno nuevo           no      no
PUT      /api/juegos/2     sustituye entero         no      sí
PATCH    /api/juegos/2     cambia algunos campos    no      depende
DELETE   /api/juegos/2     borra                    no      sí
```

Lanza dos veces el mismo DELETE:

```sh
curl -i -X DELETE http://localhost:8080/api/juegos/3
curl -i -X DELETE http://localhost:8080/api/juegos/3
```

### Línea a línea

1. POST no es idempotente: dos POST crean dos juegos.
2. PUT es idempotente: sustituir dos veces por lo mismo deja lo mismo.
3. DELETE es idempotente: la segunda vez responde 404, pero el estado es el mismo: el juego no está.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar GET para borrar</strong><p>Un buscador o una caché podría lanzarlo sin querer.</p><p><strong>Solución:</strong> Usa DELETE.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que idempotente es «misma respuesta»</strong><p>Es «mismo estado del servidor».</p><p><strong>Solución:</strong> El segundo DELETE da 404 y sigue siendo idempotente.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Primer DELETE

<details markdown="1">
<summary>Ver respuesta</summary>

`204`

</details>

**2.** Segundo DELETE

<details markdown="1">
<summary>Ver respuesta</summary>

`404`: ya no existe, pero el estado no ha cambiado

</details>

**3.** Dos POST iguales

<details markdown="1">
<summary>Ver respuesta</summary>

El segundo responde `409`: la API no admite títulos repetidos

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué verbo sustituye un juego entero?

<details markdown="1">
<summary>Ver solución</summary>

PUT.

</details>

**B2.** ¿Qué verbo es seguro?

<details markdown="1">
<summary>Ver solución</summary>

GET.

</details>

### Estándar

**E1.** Sin la regla de títulos únicos, ¿qué pasaría con dos POST iguales?

<details markdown="1">
<summary>Ver solución</summary>

Se crearían dos juegos iguales con ids distintos: POST no es idempotente.

</details>

### Reto (opcional)

Explica en tres frases por qué PATCH «depende»: piensa en un PATCH que suma 1 al precio.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-2-2-1" data-grupo="spring-04-2-2"><span>Sé qué hace cada verbo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-2-2" data-grupo="spring-04-2-2"><span>Sé qué es seguro.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-2-3" data-grupo="spring-04-2-2"><span>Sé qué es idempotente.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-2-4" data-grupo="spring-04-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-2-2-5" data-grupo="spring-04-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/02-el-contrato-rest/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/02-el-contrato-rest/03-codigos-de-estado/' | relative_url }}">04.2.3 · Códigos de estado →</a>
</div>
