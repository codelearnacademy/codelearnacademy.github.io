---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "`@Valid` y anotaciones de validación"
search_title: "Spring · Nivel 06.3.1 · `@Valid` y anotaciones de validación"
search_description: "Las anotaciones del record dicen qué es válido y @Valid pide que se compruebe antes de ejecutar el método."
permalink: /spring/leccion06/03-validar/01-valid-y-anotaciones/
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

# `@Valid` y anotaciones de validación

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 4</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.3 · Validar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer las anotaciones de `JuegoRequest`.
- Activar la validación con `@Valid`.
- Completar el TODO 6.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 06.2 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Las anotaciones del record dicen <strong>qué</strong> es válido y <strong><code>@Valid</code></strong> pide que se compruebe antes de ejecutar el método.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoRequest.java. En el centro, qué pasa en tres pasos: 1, Reglas: Anotaciones en los componentes; 2, Activar: @Valid en el parámetro; 3, Rechazar: Si falla, 400 y el método no se ejecuta. A la derecha, qué comprobar: POST de juego-invalido.json sin @Valid → 201; Con @Valid → HTTP/1.1 400
Content-Type. Debajo: las reglas en el record; @Valid las hace cumplir." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoRequest.java. En el centro, qué pasa en tres pasos: 1, Reglas: Anotaciones en los componentes; 2, Activar: @Valid en el parámetro; 3, Rechazar: Si falla, 400 y el método no se ejecuta. A la derecha, qué comprobar: POST de juego-invalido.json sin @Valid → 201; Con @Valid → HTTP/1.1 400
Content-Type. Debajo: las reglas en el record; @Valid las hace cumplir.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@NotBlank</code>: ni <code>null</code>, ni vacío, ni solo espacios.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Anotaciones en los componentes. <code>@Valid</code> en el parámetro. Si falla, 400 y el método no se ejecuta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>POST de <code>juego-invalido.json</code> sin <code>@Valid</code>: <code>201</code>: el juego se crea con título vacío.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> las reglas en el record; <code>@Valid</code> las hace cumplir.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/dto/JuegoRequest.java**

```java
public record JuegoRequest(
        @NotBlank @Size(max = 80) String titulo,
        @NotBlank
        @Pattern(regexp = "^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$",
                 message = "debe empezar por mayúscula y llevar solo letras y espacios sueltos")
        @Size(max = 30) String genero,
        @NotNull @PositiveOrZero @Digits(integer = 5, fraction = 2) BigDecimal precio,
        @NotBlank @Size(max = 60) String desarrolladora) {
}
```

Completa el TODO 6 y envía el juego no válido:

```sh
curl -i -X POST http://localhost:8080/api/juegos -H "Content-Type: application/json" -d @peticiones/juego-invalido.json
```

### Línea a línea

1. `@NotBlank`: ni `null`, ni vacío, ni solo espacios.
2. `@Size(max = 80)`: como mucho 80 caracteres.
3. `@NotNull @PositiveOrZero`: el precio tiene que llegar y no puede ser negativo.
4. `@Digits(integer = 5, fraction = 2)`: hasta 99999,99: dos decimales.
5. `@Valid`: sin él, nadie mira las anotaciones.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Las anotaciones no hacen nada</strong><p>Falta <code>@Valid</code> o falta el starter de validación.</p><p><strong>Solución:</strong> Revisa las dos cosas.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>@NotNull</code> en un <code>String</code> vacío</strong><p><code>""</code> no es <code>null</code>: pasa.</p><p><strong>Solución:</strong> Usa <code>@NotBlank</code> para textos.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST de `juego-invalido.json` sin `@Valid`

<details markdown="1">
<summary>Ver respuesta</summary>

`201`: el juego se crea con título vacío

</details>

**2.** Con `@Valid`

<details markdown="1">
<summary>Ver respuesta</summary>

HTTP/1.1 400
Content-Type: application/problem+json

{"type":"about:blank","title":"Bad Request","status":400,
 "detail":"Invalid request content.","instance":"/api/juegos"}

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué anotación rechaza un título con solo espacios?

<details markdown="1">
<summary>Ver solución</summary>

`@NotBlank`.

</details>

**B2.** ¿Dónde va `@Valid`?

<details markdown="1">
<summary>Ver solución</summary>

Delante de `@RequestBody`, en el parámetro de `crear`.

</details>

### Estándar

**E1.** ¿Pasa la validación un precio de 12.999?

<details markdown="1">
<summary>Ver solución</summary>

No: `@Digits(fraction = 2)` admite dos decimales como mucho.

</details>

### Reto (opcional)

Añade `@Size(min = 2)` al título y envía `"titulo":"X"`. ¿Qué mensaje sale en el registro de la API?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-3-1-1" data-grupo="spring-06-3-1"><span>Sé leer las anotaciones.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-1-2" data-grupo="spring-06-3-1"><span>Sé activar la validación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-1-3" data-grupo="spring-06-3-1"><span>He completado el TODO 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-1-4" data-grupo="spring-06-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-1-5" data-grupo="spring-06-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/03-validar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/03-validar/02-expresiones-regulares-con-pattern/' | relative_url }}">06.3.2 · Expresiones regulares con <code>@Pattern</code> →</a>
</div>
