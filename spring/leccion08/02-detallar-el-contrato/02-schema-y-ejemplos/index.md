---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "`@Schema` y ejemplos"
search_title: "Spring · Nivel 08.2.2 · `@Schema` y ejemplos"
search_description: "@Schema(example = …) pone un ejemplo en cada campo; las restricciones (@NotBlank, @Size, @Pattern) pasan al contrato sin repetirlas."
permalink: /spring/leccion08/02-detallar-el-contrato/02-schema-y-ejemplos/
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

# `@Schema` y ejemplos

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.2 · Detallar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Añadir ejemplos a los componentes de un record.
- Ver las restricciones de validación en el contrato.
- Completar el TODO 4.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@Schema(example = …)</code></strong> pone un ejemplo en cada campo; las restricciones (<code>@NotBlank</code>, <code>@Size</code>, <code>@Pattern</code>) pasan al contrato sin repetirlas.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoRequest.java. En el centro, qué pasa en tres pasos: 1, Ejemplo: @Schema(example = …); 2, Restricciones: Salen solas de la validación; 3, Probar: «Try it out» usa los ejemplos. A la derecha, qué comprobar: «Try it out» del POST → El cuerpo de ejemplo con «Torre de…; Esquema JuegoRequest → titulo con maxLength 80. Debajo: ejemplos válidos, restricciones automáticas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoRequest.java. En el centro, qué pasa en tres pasos: 1, Ejemplo: @Schema(example = …); 2, Restricciones: Salen solas de la validación; 3, Probar: «Try it out» usa los ejemplos. A la derecha, qué comprobar: «Try it out» del POST → El cuerpo de ejemplo con «Torre de…; Esquema JuegoRequest → titulo con maxLength 80. Debajo: ejemplos válidos, restricciones automáticas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Schema(example = "Torre de Cristal")</code>: el valor que Swagger UI propone en «Try it out».</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Schema(example = …)</code>. Salen solas de la validación. «Try it out» usa los ejemplos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>«Try it out» del POST: el cuerpo de ejemplo con «Torre de Cristal», «Puzle», 4.99 y «Lumen Games».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> ejemplos válidos, restricciones automáticas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/dto/JuegoRequest.java**

```java
public record JuegoRequest(
        @Schema(example = "Torre de Cristal")
        @NotBlank @Size(max = 80) String titulo,
        @Schema(example = "Puzle", description = "Empieza por mayúscula; solo letras y espacios sueltos")
        @NotBlank
        @Pattern(regexp = "^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$",
                 message = "debe empezar por mayúscula y llevar solo letras y espacios sueltos")
        @Size(max = 30) String genero,
        @Schema(example = "4.99")
        @NotNull @PositiveOrZero @Digits(integer = 5, fraction = 2) BigDecimal precio,
        @Schema(example = "Lumen Games")
        @NotBlank @Size(max = 60) String desarrolladora) {
}
```

Completa el TODO 4 y abre el esquema `JuegoRequest` al final de Swagger UI.

### Línea a línea

1. `@Schema(example = "Torre de Cristal")`: el valor que Swagger UI propone en «Try it out».
2. `description`: una explicación del campo.
3. `maxLength: 80`, `pattern`: springdoc los saca de `@Size` y `@Pattern`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un ejemplo que no pasa la validación</strong><p>«Try it out» devuelve 400 con el ejemplo.</p><p><strong>Solución:</strong> Usa ejemplos válidos.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que <code>@Schema</code> valida</strong><p>Solo documenta.</p><p><strong>Solución:</strong> La validación sigue en <code>@NotBlank</code>, <code>@Pattern</code>…</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** «Try it out» del POST

<details markdown="1">
<summary>Ver respuesta</summary>

El cuerpo de ejemplo con «Torre de Cristal», «Puzle», 4.99 y «Lumen Games»

</details>

**2.** Esquema `JuegoRequest`

<details markdown="1">
<summary>Ver respuesta</summary>

`titulo` con `maxLength 80` y `genero` con el `pattern`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la anotación del ejemplo del título.

<details markdown="1">
<summary>Ver solución</summary>

```java
@Schema(example = "Torre de Cristal")
```

</details>

**B2.** ¿Valida algo `@Schema`?

<details markdown="1">
<summary>Ver solución</summary>

No: solo documenta.

</details>

### Estándar

**E1.** ¿Dónde ve el cliente que el género tiene que empezar por mayúscula?

<details markdown="1">
<summary>Ver solución</summary>

En la `description` y en el `pattern` del esquema.

</details>

### Reto (opcional)

Añade `@Schema(description = …)` al record `JuegoResponse` y explica qué significa cada campo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-2-2-1" data-grupo="spring-08-2-2"><span>Sé añadir ejemplos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-2-2" data-grupo="spring-08-2-2"><span>Sé de dónde salen las restricciones.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-2-3" data-grupo="spring-08-2-2"><span>He completado el TODO 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-2-4" data-grupo="spring-08-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-2-5" data-grupo="spring-08-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/03-comparar-con-lo-real/' | relative_url }}">08.2.3 · Comparar el contrato con lo real →</a>
</div>
