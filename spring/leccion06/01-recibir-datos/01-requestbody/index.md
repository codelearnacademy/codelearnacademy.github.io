---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "`@RequestBody`"
search_title: "Spring · Nivel 06.1.1 · `@RequestBody`"
search_description: "@RequestBody pide a Jackson que lea el cuerpo de la petición y cree con él el objeto del parámetro."
permalink: /spring/leccion06/01-recibir-datos/01-requestbody/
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

# `@RequestBody`

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.1 · Recibir datos</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el cuerpo JSON de una petición.
- Relacionar los nombres del JSON con los del objeto.
- Completar el TODO 1.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 05 terminada y el ZIP `06-juegos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@RequestBody</code></strong> pide a Jackson que lea el cuerpo de la petición y cree con él el objeto del parámetro.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Cuerpo: El cliente envía JSON; 2, Jackson: Lo convierte en el objeto del parámetro; 3, Nombres: Cada clave del JSON va a un componente. A la derecha, qué comprobar: POST sin el TODO 1 → Error; POST con el TODO 1 pero sin el TODO 3 → 500: TODO 3 sin hacer. Debajo: @RequestBody: el JSON entra en un objeto." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Cuerpo: El cliente envía JSON; 2, Jackson: Lo convierte en el objeto del parámetro; 3, Nombres: Cada clave del JSON va a un componente. A la derecha, qué comprobar: POST sin el TODO 1 → Error; POST con el TODO 1 pero sin el TODO 3 → 500: TODO 3 sin hacer. Debajo: @RequestBody: el JSON entra en un objeto.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@RequestBody JuegoRequest peticion</code>: el JSON del cuerpo se convierte en un <code>JuegoRequest</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El cliente envía JSON. Lo convierte en el objeto del parámetro. Cada clave del JSON va a un componente.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>POST sin el TODO 1: error: Spring no sabe de dónde sacar el <code>JuegoRequest</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>@RequestBody</code>: el JSON entra en un objeto.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** POST /api/juegos con un JuegoRequest en el cuerpo */
@PostMapping
public ResponseEntity<JuegoResponse> crear(
        @Valid
        @RequestBody
        JuegoRequest peticion) {
    Juego creado = servicio.crear(JuegoMapper.aDominio(peticion));
    URI ubicacion = URI.create("/api/juegos/" + creado.getId());
    return ResponseEntity.created(ubicacion).body(JuegoMapper.aRespuesta(creado));
}
```

Completa el TODO 1 y envía un juego:

```sh
curl -i -X POST http://localhost:8080/api/juegos -H "Content-Type: application/json" -d @peticiones/juego-nuevo.json
```

### Línea a línea

1. `@RequestBody JuegoRequest peticion`: el JSON del cuerpo se convierte en un `JuegoRequest`.
2. Nombres: `"titulo"` del JSON va al componente `titulo` del record.
3. `Content-Type: application/json`: sin esa cabecera, Spring no sabe leer el cuerpo y responde 415.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Todos los campos llegan <code>null</code></strong><p>Falta <code>@RequestBody</code> o los nombres del JSON no coinciden.</p><p><strong>Solución:</strong> Revisa la anotación y los nombres.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>JSON parse error</code></pre><p>El JSON está mal escrito.</p><p><strong>Solución:</strong> Revisa comillas dobles y comas: la API responde 400.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST sin el TODO 1

<details markdown="1">
<summary>Ver respuesta</summary>

Error: Spring no sabe de dónde sacar el `JuegoRequest`

</details>

**2.** POST con el TODO 1 pero sin el TODO 3

<details markdown="1">
<summary>Ver respuesta</summary>

`500`: `TODO 3 sin hacer`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el parámetro de `crear`.

<details markdown="1">
<summary>Ver solución</summary>

@Valid @RequestBody JuegoRequest peticion

</details>

**B2.** ¿Qué cabecera necesita el cliente?

<details markdown="1">
<summary>Ver solución</summary>

`Content-Type: application/json`.

</details>

### Estándar

**E1.** Si el JSON trae `"nombre"` en lugar de `"titulo"`, ¿qué vale `peticion.titulo()`?

<details markdown="1">
<summary>Ver solución</summary>

`null`: Jackson no encuentra el componente `nombre`.

</details>

### Reto (opcional)

Envía un campo que no existe en el record (`"color":"rojo"`). ¿La API lo rechaza o lo ignora?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-1-1-1" data-grupo="spring-06-1-1"><span>Sé leer el cuerpo con <code>@RequestBody</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-1-2" data-grupo="spring-06-1-1"><span>Sé cómo se emparejan los nombres.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-1-3" data-grupo="spring-06-1-1"><span>He completado el TODO 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-1-4" data-grupo="spring-06-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-1-5" data-grupo="spring-06-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/01-recibir-datos/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/01-recibir-datos/02-el-dto-y-el-mapper/' | relative_url }}">06.1.2 · El DTO y el mapper →</a>
</div>
