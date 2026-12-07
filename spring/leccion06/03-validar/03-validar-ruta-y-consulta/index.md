---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "`@Positive`, `@Min` y `@Max` en ruta y consulta"
search_title: "Spring · Nivel 06.3.3 · `@Positive`, `@Min` y `@Max` en ruta y consulta"
search_description: "Las anotaciones de validación también van en los parámetros del método: un id negativo o un límite fuera de rango responden 400 sin llegar al servicio."
permalink: /spring/leccion06/03-validar/03-validar-ruta-y-consulta/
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

# `@Positive`, `@Min` y `@Max` en ruta y consulta

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 4</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.3 · Validar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Validar el id de la ruta con `@Positive`.
- Validar un parámetro de consulta con `@Min` y `@Max`.
- Completar el TODO 5.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Las anotaciones de validación también van en los <strong>parámetros</strong> del método: un id negativo o un límite fuera de rango responden 400 sin llegar al servicio.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-3-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-3-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Ruta: @Positive en el id; 2, Consulta: @Min y @Max en el límite; 3, Antes del servicio: Lo inválido no pasa de la entrada. A la derecha, qué comprobar: GET /api/juegos/-5 → 400; ?limite=2 → Dos juegos; ?limite=51 → 400. Debajo: valida cada dato que entra, venga de donde venga." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Ruta: @Positive en el id; 2, Consulta: @Min y @Max en el límite; 3, Antes del servicio: Lo inválido no pasa de la entrada. A la derecha, qué comprobar: GET /api/juegos/-5 → 400; ?limite=2 → Dos juegos; ?limite=51 → 400. Debajo: valida cada dato que entra, venga de donde venga.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Positive @PathVariable long id</code>: el id tiene que ser mayor que 0.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Positive</code> en el id. <code>@Min</code> y <code>@Max</code> en el límite. Lo inválido no pasa de la entrada.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>GET /api/juegos/-5</code>: <code>400</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> valida cada dato que entra, venga de donde venga.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** GET /api/juegos?genero=Aventura&limite=5 */
@GetMapping
public List<JuegoResponse> listar(@RequestParam(required = false) String genero,
                                  @RequestParam(defaultValue = "20") @Min(1) @Max(50) int limite) {
    return JuegoMapper.aRespuestas(servicio.listar(genero, limite));
}

/** GET /api/juegos/3 */
@GetMapping("/{id}")
public JuegoResponse buscar(
        @Positive
        @PathVariable long id) {
    return JuegoMapper.aRespuesta(servicio.buscar(id));
}
```

Completa el TODO 5 y prueba:

```sh
curl -i http://localhost:8080/api/juegos/-5
curl -i "http://localhost:8080/api/juegos?limite=2"
curl -i "http://localhost:8080/api/juegos?limite=51"
```

### Línea a línea

1. `@Positive @PathVariable long id`: el id tiene que ser mayor que 0.
2. `@RequestParam(defaultValue = "20")`: si no llega `limite`, vale 20.
3. `@Min(1) @Max(50)`: el límite va de 1 a 50.
4. Sin `@Validated`: desde Spring 6.1 los parámetros se validan solos si tienen anotaciones.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>-5</code> responde 404 en lugar de 400</strong><p>Falta <code>@Positive</code>.</p><p><strong>Solución:</strong> Añádelo delante de <code>@PathVariable</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Poner la comprobación en el servicio con un <code>if</code></strong><p>Funciona, pero mezcla la forma de la petición con las reglas.</p><p><strong>Solución:</strong> La forma se valida en la entrada.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `GET /api/juegos/-5`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`

</details>

**2.** `?limite=2`

<details markdown="1">
<summary>Ver respuesta</summary>

Dos juegos

</details>

**3.** `?limite=51`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`

</details>

**4.** `GET /api/juegos/0`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`: 0 no es positivo

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el parámetro `limite`.

<details markdown="1">
<summary>Ver solución</summary>

@RequestParam(defaultValue = "20") @Min(1) @Max(50) int limite

</details>

**B2.** ¿Qué responde `GET /api/juegos/0`?

<details markdown="1">
<summary>Ver solución</summary>

400.

</details>

### Estándar

**E1.** ¿Qué devuelve `GET /api/juegos?genero=Aventura&limite=1`?

<details markdown="1">
<summary>Ver solución</summary>

Una lista con un juego: «Castillo de Bits».

</details>

### Reto (opcional)

Añade `?precioMax=` con `@PositiveOrZero` y filtra en el servicio los juegos que no lo superan.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-3-3-1" data-grupo="spring-06-3-3"><span>Sé validar el id de la ruta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-3-2" data-grupo="spring-06-3-3"><span>Sé validar un parámetro de consulta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-3-3" data-grupo="spring-06-3-3"><span>He completado el TODO 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-3-4" data-grupo="spring-06-3-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-3-5" data-grupo="spring-06-3-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-3-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/03-validar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/03-validar/04-que-devuelve-un-400/' | relative_url }}">06.3.4 · Qué devuelve un 400 →</a>
</div>
