---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "Qué devuelve un 400"
search_title: "Spring · Nivel 06.3.4 · Qué devuelve un 400"
search_description: "Con spring.mvc.problemdetails.enabled=true, el 400 llega como ProblemDetail; de momento no dice qué campo ha fallado."
permalink: /spring/leccion06/03-validar/04-que-devuelve-un-400/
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

# Qué devuelve un 400

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 4</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.3 · Validar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el ProblemDetail de un 400.
- Ver en el registro qué campo ha fallado.
- Saber qué mejorará en la lección 07.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con <code>spring.mvc.problemdetails.enabled=true</code>, el 400 llega como <strong>ProblemDetail</strong>; de momento no dice qué campo ha fallado.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-3-4.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-3-4.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Respuesta 400 (orientativa). En el centro, qué pasa en tres pasos: 1, Código: 400: datos no válidos; 2, Formato: ProblemDetail: title, status, detail; 3, Falta: Qué campo ha fallado: llega en la lección 07. A la derecha, qué comprobar: ¿Cuántos campos fallan en juego-invalido.json? → Tres; ¿Los dice la respuesta? → No: solo el registro; Comprobador completo → === COMPROBADOR LECCIÓN 06 · Crear. Debajo: el 400 dice «no»; pronto dirá también «por qué»." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Respuesta 400 (orientativa). En el centro, qué pasa en tres pasos: 1, Código: 400: datos no válidos; 2, Formato: ProblemDetail: title, status, detail; 3, Falta: Qué campo ha fallado: llega en la lección 07. A la derecha, qué comprobar: ¿Cuántos campos fallan en juego-invalido.json? → Tres; ¿Los dice la respuesta? → No: solo el registro; Comprobador completo → === COMPROBADOR LECCIÓN 06 · Crear. Debajo: el 400 dice «no»; pronto dirá también «por qué».</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>title</code> y <code>status</code>: el código y su nombre.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>400: datos no válidos. ProblemDetail: title, status, detail. Qué campo ha fallado: llega en la lección 07.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Cuántos campos fallan en <code>juego-invalido.json</code>?: tres: titulo, genero y precio.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el 400 dice «no»; pronto dirá también «por qué».</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Respuesta 400 (orientativa)**

```http
HTTP/1.1 400
Content-Type: application/problem+json

{"type":"about:blank","title":"Bad Request","status":400,
 "detail":"Invalid request content.","instance":"/api/juegos"}
```

**src/main/resources/application.properties**

```properties
# Los errores de Spring MVC (400, 405, 415…) se devuelven como ProblemDetail (application/problem+json)
spring.mvc.problemdetails.enabled=true
```

Envía `juego-invalido.json` y busca en el registro de la API las líneas `Field error`.

### Línea a línea

1. `title` y `status`: el código y su nombre.
2. `detail`: un texto general, el mismo para cualquier campo.
3. `instance`: la ruta que ha fallado.
4. Registro de la API: ahí sí aparecen los campos que han fallado (`Field error in object 'juegoRequest'…`).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: El cliente no sabe qué corregir</strong><p>El 400 por defecto no lista los campos.</p><p><strong>Solución:</strong> Lo arreglas en la lección 07 con <code>@RestControllerAdvice</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Leer el 400 como un fallo del servidor</strong><p>Es la API rechazando datos incorrectos.</p><p><strong>Solución:</strong> 4xx: corrige la petición.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Cuántos campos fallan en `juego-invalido.json`?

<details markdown="1">
<summary>Ver respuesta</summary>

Tres: titulo, genero y precio

</details>

**2.** ¿Los dice la respuesta?

<details markdown="1">
<summary>Ver respuesta</summary>

No: solo el registro; en la lección 07 irán en `errores`

</details>

**3.** Comprobador completo

<details markdown="1">
<summary>Ver respuesta</summary>

=== COMPROBADOR LECCIÓN 06 · Crear y validar ===
[ OK ]   POST /api/juegos responde 201 con la cabecera Location (TODO 1 y 3)
[ OK ]   El cuerpo del 201 trae el juego con id 4 y sus datos (TODO 2)
[ OK ]   GET de la URL de Location devuelve el juego creado
[ OK ]   POST con título vacío y precio negativo responde 400 (TODO 6)
[ OK ]   POST con el género «puzle» (en minúscula) responde 400 (TODO 4)
[ OK ]   GET /api/juegos/-5 responde 400: el id tiene que ser positivo (TODO 5)
[ OK ]   GET /api/juegos?limite=2 devuelve solo dos juegos
[ OK ]   GET /api/juegos?limite=0 y ?limite=51 responden 400
PRUEBAS SUPERADAS: 8 / 8

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué propiedad activa ProblemDetail?

<details markdown="1">
<summary>Ver solución</summary>

`spring.mvc.problemdetails.enabled=true`.

</details>

**B2.** ¿Dónde ves qué campo ha fallado?

<details markdown="1">
<summary>Ver solución</summary>

En el registro de la API.

</details>

### Estándar

**E1.** Copia la respuesta orientativa del 400.

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 400
Content-Type: application/problem+json

{"type":"about:blank","title":"Bad Request","status":400,
 "detail":"Invalid request content.","instance":"/api/juegos"}
```

</details>

### Reto (opcional)

Pon `spring.mvc.problemdetails.enabled=false` y compara el cuerpo del 400 con el anterior.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-3-4-1" data-grupo="spring-06-3-4"><span>Sé leer un ProblemDetail.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-4-2" data-grupo="spring-06-3-4"><span>Sé encontrar los campos en el registro.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-4-3" data-grupo="spring-06-3-4"><span>Sé qué falta para el cliente.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-4-4" data-grupo="spring-06-3-4"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-4-5" data-grupo="spring-06-3-4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-3-4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/03-validar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
