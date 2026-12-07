---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "PATCH con `CambioJuego`"
search_title: "Spring · Nivel 07.1.2 · PATCH con `CambioJuego`"
search_description: "PATCH envía solo lo que cambia: los campos que no llegan valen null y el mapper conserva el valor actual."
permalink: /spring/leccion07/01-modificar-y-borrar/02-patch-con-cambiojuego/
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

# PATCH con `CambioJuego`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.1 · Modificar y borrar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Recibir solo los campos que cambian.
- Combinar el juego actual con los cambios en el mapper.
- Completar el TODO 2.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>PATCH</strong> envía solo lo que cambia: los campos que no llegan valen <code>null</code> y el mapper conserva el valor actual.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de CambioJuego.java. En el centro, qué pasa en tres pasos: 1, Recibir: Solo los campos que cambian; 2, Combinar: Lo que llega pisa; lo null se conserva; 3, Guardar: El juego combinado sustituye al actual. A la derecha, qué comprobar: PATCH con {&quot;precio&quot;:7.50} → 200, precio 7.50; PATCH con {} → 200 y el juego igual; PATCH con {&quot;genero&quot;:&quot;rol&quot;} → 400. Debajo: PATCH: solo lo que cambia, el resto como estaba." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de CambioJuego.java. En el centro, qué pasa en tres pasos: 1, Recibir: Solo los campos que cambian; 2, Combinar: Lo que llega pisa; lo null se conserva; 3, Guardar: El juego combinado sustituye al actual. A la derecha, qué comprobar: PATCH con {&quot;precio&quot;:7.50} → 200, precio 7.50; PATCH con {} → 200 y el juego igual; PATCH con {&quot;genero&quot;:&quot;rol&quot;} → 400. Debajo: PATCH: solo lo que cambia, el resto como estaba.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>CambioJuego</code> sin <code>@NotNull</code>: puede faltar cualquier campo; lo que llega se valida igual.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Solo los campos que cambian. Lo que llega pisa; lo <code>null</code> se conserva. El juego combinado sustituye al actual.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>PATCH con <code>{"precio":7.50}</code>: <code>200</code>, precio 7.50 y género «Carreras» sin cambiar.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> PATCH: solo lo que cambia, el resto como estaba.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/dto/CambioJuego.java**

```java
public record CambioJuego(
        @Pattern(regexp = "^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$",
                 message = "debe empezar por mayúscula y llevar solo letras y espacios sueltos")
        String genero,
        @PositiveOrZero @Digits(integer = 5, fraction = 2) BigDecimal precio) {
}
```

**src/main/java/aula/juegos/mapper/JuegoMapper.java**

```java
/** Juego actual + cambios de un PATCH → juego nuevo. Lo que no llega (null) se queda como estaba. */
public static Juego aplicar(Juego actual, CambioJuego cambio) {
    return new Juego(actual.getId(),
            actual.getTitulo(),
            cambio.genero() != null ? cambio.genero().strip() : actual.getGenero(),
            cambio.precio() != null ? cambio.precio() : actual.getPrecio(),
            actual.getDesarrolladora());
}
```

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** PATCH /api/juegos/3: cambia solo los campos que llegan */
@PatchMapping("/{id}")
public JuegoResponse cambiar(@Positive @PathVariable long id, @Valid @RequestBody CambioJuego cambio) {
    Juego actual = servicio.buscar(id);
    Juego cambiado = JuegoMapper.aplicar(actual, cambio);
    return JuegoMapper.aRespuesta(servicio.actualizar(id, cambiado));
}
```

Completa el TODO 2 y cambia solo el precio:

```sh
curl -i -X PATCH http://localhost:8080/api/juegos/1 -H "Content-Type: application/json" -d @peticiones/cambio-precio.json
```

### Línea a línea

1. `CambioJuego` sin `@NotNull`: puede faltar cualquier campo; lo que llega se valida igual.
2. `cambio.precio() != null ? … : actual.getPrecio()`: si no llega, se queda el actual.
3. `servicio.buscar(id)` y después `actualizar`: primero el juego actual; después se guarda el combinado.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Tras el PATCH el género queda <code>null</code></strong><p>Se copia <code>cambio.genero()</code> sin mirar si es <code>null</code>.</p><p><strong>Solución:</strong> Usa el operador <code>?:</code> con el valor actual.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>JuegoRequest</code> para PATCH</strong><p><code>@NotBlank</code> exige todos los campos.</p><p><strong>Solución:</strong> Usa un DTO sin obligatorios: <code>CambioJuego</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** PATCH con `{"precio":7.50}`

<details markdown="1">
<summary>Ver respuesta</summary>

`200`, precio 7.50 y género «Carreras» sin cambiar

</details>

**2.** PATCH con `{}`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` y el juego igual

</details>

**3.** PATCH con `{"genero":"rol"}`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe cómo se calcula el género en `aplicar`.

<details markdown="1">
<summary>Ver solución</summary>

```java
cambio.genero() != null ? cambio.genero().strip() : actual.getGenero()
```

</details>

**B2.** ¿Qué vale `cambio.genero()` si el JSON no lo trae?

<details markdown="1">
<summary>Ver solución</summary>

`null`.

</details>

### Estándar

**E1.** Juego 1 y PATCH `{"genero":"Arcade"}`: ¿qué precio tiene después?

<details markdown="1">
<summary>Ver solución</summary>

14.99, el que tenía.

</details>

### Reto (opcional)

Añade la desarrolladora a `CambioJuego` con `@Size(max = 60)` y prueba un PATCH que solo cambie ese campo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-1-2-1" data-grupo="spring-07-1-2"><span>Sé recibir solo los cambios.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-2-2" data-grupo="spring-07-1-2"><span>Sé combinar actual y cambios.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-2-3" data-grupo="spring-07-1-2"><span>He completado el TODO 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-2-4" data-grupo="spring-07-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-2-5" data-grupo="spring-07-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/03-delete-y-204/' | relative_url }}">07.1.3 · DELETE y 204 →</a>
</div>
