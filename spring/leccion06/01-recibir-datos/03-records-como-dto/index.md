---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "Records como DTO"
search_title: "Spring · Nivel 06.1.3 · Records como DTO"
search_description: "Un record declara sus componentes una vez y Java genera los campos privados finales, el constructor y los accesores titulo(), genero()…"
permalink: /spring/leccion06/01-recibir-datos/03-records-como-dto/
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

# Records como DTO

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.1 · Recibir datos</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer un record y sus componentes.
- Usar sus accesores.
- Explicar por qué encaja como DTO.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Un <strong>record</strong> declara sus componentes una vez y Java genera los campos privados finales, el constructor y los accesores <code>titulo()</code>, <code>genero()</code>…</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoResponse.java. En el centro, qué pasa en tres pasos: 1, Declarar: Los componentes entre paréntesis; 2, Generar: Java crea campos, constructor y accesores; 3, Transportar: Inmutable, perfecto para un DTO. A la derecha, qué comprobar: ¿Tiene JuegoResponse un método setTitulo? → No; ¿Cómo se lee el precio de un JuegoRequest? → peticion.precio(). Debajo: un record es un DTO en una línea." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoResponse.java. En el centro, qué pasa en tres pasos: 1, Declarar: Los componentes entre paréntesis; 2, Generar: Java crea campos, constructor y accesores; 3, Transportar: Inmutable, perfecto para un DTO. A la derecha, qué comprobar: ¿Tiene JuegoResponse un método setTitulo? → No; ¿Cómo se lee el precio de un JuegoRequest? → peticion.precio(). Debajo: un record es un DTO en una línea.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>record JuegoResponse(long id, String titulo, …)</code>: componentes privados y finales: nadie los cambia desde fuera.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Los componentes entre paréntesis. Java crea campos, constructor y accesores. Inmutable, perfecto para un DTO.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Tiene <code>JuegoResponse</code> un método <code>setTitulo</code>?: no: los componentes son finales.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> un record es un DTO en una línea.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/dto/JuegoResponse.java**

```java
public record JuegoResponse(long id, String titulo, String genero, BigDecimal precio, String desarrolladora) {
}
```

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

Compara `JuegoResponse` con la clase `Juego`: cuenta las líneas de cada una.

### Línea a línea

1. `record JuegoResponse(long id, String titulo, …)`: componentes privados y finales: nadie los cambia desde fuera.
2. `peticion.titulo()`: el accesor: se llama como el componente, sin `get`.
3. Anotaciones en los componentes: la validación va en la declaración (06.3).
4. Inmutable: un DTO solo transporta: no necesita setters.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Escribir <code>peticion.getTitulo()</code></strong><p>Los records no usan <code>get</code>.</p><p><strong>Solución:</strong> Escribe <code>peticion.titulo()</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Intentar cambiar un componente</strong><p>Son finales.</p><p><strong>Solución:</strong> Crea otro record con los valores nuevos.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Tiene `JuegoResponse` un método `setTitulo`?

<details markdown="1">
<summary>Ver respuesta</summary>

No: los componentes son finales

</details>

**2.** ¿Cómo se lee el precio de un `JuegoRequest`?

<details markdown="1">
<summary>Ver respuesta</summary>

`peticion.precio()`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el record `JuegoResponse`.

<details markdown="1">
<summary>Ver solución</summary>

```java
public record JuegoResponse(long id, String titulo, String genero, BigDecimal precio, String desarrolladora) {
}
```

</details>

**B2.** ¿Qué accesor devuelve la desarrolladora?

<details markdown="1">
<summary>Ver solución</summary>

`desarrolladora()`.

</details>

### Estándar

**E1.** ¿Qué genera Java para un record con cinco componentes?

<details markdown="1">
<summary>Ver solución</summary>

Cinco campos privados finales, el constructor, cinco accesores, `equals`, `hashCode` y `toString`.

</details>

### Reto (opcional)

Imprime un `JuegoResponse` con `System.out.println` y explica de dónde sale el texto.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-1-3-1" data-grupo="spring-06-1-3"><span>Sé leer un record.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-3-2" data-grupo="spring-06-1-3"><span>Sé usar sus accesores.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-3-3" data-grupo="spring-06-1-3"><span>Sé por qué sirve como DTO.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-3-4" data-grupo="spring-06-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-3-5" data-grupo="spring-06-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/01-recibir-datos/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/02-responder-bien/' | relative_url }}">06.2 · Responder bien →</a>
</div>
