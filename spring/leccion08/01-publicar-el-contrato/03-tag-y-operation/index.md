---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "`@Tag` y `@Operation`"
search_title: "Spring · Nivel 08.1.3 · `@Tag` y `@Operation`"
search_description: "@Tag en el controlador agrupa sus operaciones y @Operation en cada método escribe el resumen que se ve en Swagger UI."
permalink: /spring/leccion08/01-publicar-el-contrato/03-tag-y-operation/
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

# `@Tag` y `@Operation`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.1 · Publicar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Agrupar las operaciones con `@Tag`.
- Resumir cada operación con `@Operation`.
- Completar el TODO 1.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@Tag</code></strong> en el controlador agrupa sus operaciones y <strong><code>@Operation</code></strong> en cada método escribe el resumen que se ve en Swagger UI.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Agrupar: @Tag en la clase; 2, Resumir: @Operation en cada método; 3, Ver: Reinicia y recarga Swagger UI. A la derecha, qué comprobar: Swagger UI sin @Tag → Un grupo llamado juego-controller; Con @Tag → El grupo «Juegos» con su descripción. Debajo: anotaciones que describen; el comportamiento no cambia." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Agrupar: @Tag en la clase; 2, Resumir: @Operation en cada método; 3, Ver: Reinicia y recarga Swagger UI. A la derecha, qué comprobar: Swagger UI sin @Tag → Un grupo llamado juego-controller; Con @Tag → El grupo «Juegos» con su descripción. Debajo: anotaciones que describen; el comportamiento no cambia.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Tag(name = "Juegos", …)</code>: un grupo en Swagger UI con su descripción.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Tag</code> en la clase. <code>@Operation</code> en cada método. Reinicia y recarga Swagger UI.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Swagger UI sin <code>@Tag</code>: un grupo llamado <code>juego-controller</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> anotaciones que describen; el comportamiento no cambia.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
@Tag(name = "Juegos", description = "Catálogo de juegos de PIXEL PLAY")
@RestController
@RequestMapping("/api/juegos")
public class JuegoController {
```

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** GET /api/juegos?genero=Aventura&limite=5 */
@GetMapping
@Operation(summary = "Lista los juegos", description = "Se puede filtrar por género y limitar el número de resultados (de 1 a 50).")
public List<JuegoResponse> listar(@RequestParam(required = false) String genero,
                                  @RequestParam(defaultValue = "20") @Min(1) @Max(50) int limite) {
    return JuegoMapper.aRespuestas(servicio.listar(genero, limite));
}
```

Completa el TODO 1 y recarga Swagger UI.

### Línea a línea

1. `@Tag(name = "Juegos", …)`: un grupo en Swagger UI con su descripción.
2. `@Operation(summary = …)`: la línea que acompaña a cada ruta.
3. `description`: texto largo que se ve al desplegar la operación.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: El cambio no aparece</strong><p>No has reiniciado la API.</p><p><strong>Solución:</strong> El contrato se genera al arrancar.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Poner <code>@Operation</code> en la clase</strong><p>Se usa en métodos.</p><p><strong>Solución:</strong> Una por método.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Swagger UI sin `@Tag`

<details markdown="1">
<summary>Ver respuesta</summary>

Un grupo llamado `juego-controller`

</details>

**2.** Con `@Tag`

<details markdown="1">
<summary>Ver respuesta</summary>

El grupo «Juegos» con su descripción

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el `@Tag` del controlador.

<details markdown="1">
<summary>Ver solución</summary>

```java
@Tag(name = "Juegos", description = "Catálogo de juegos de PIXEL PLAY")
```

</details>

**B2.** ¿Dónde se ve el `summary`?

<details markdown="1">
<summary>Ver solución</summary>

Junto a cada ruta en Swagger UI.

</details>

### Estándar

**E1.** ¿Cambia algo de lo que responde la API al añadir `@Operation`?

<details markdown="1">
<summary>Ver solución</summary>

No: solo cambia el contrato.

</details>

### Reto (opcional)

Divide las operaciones en dos etiquetas, «Consultas» y «Cambios», y mira cómo queda Swagger UI.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-1-3-1" data-grupo="spring-08-1-3"><span>Sé agrupar con <code>@Tag</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-3-2" data-grupo="spring-08-1-3"><span>Sé resumir con <code>@Operation</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-3-3" data-grupo="spring-08-1-3"><span>He completado el TODO 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-3-4" data-grupo="spring-08-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-3-5" data-grupo="spring-08-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/' | relative_url }}">08.2 · Detallar el contrato →</a>
</div>
