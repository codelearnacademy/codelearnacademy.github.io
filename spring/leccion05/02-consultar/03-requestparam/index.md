---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "Filtrar con `@RequestParam`"
search_title: "Spring · Nivel 05.2.3 · Filtrar con `@RequestParam`"
search_description: "@RequestParam(required = false) lee ?genero=…; si no llega, vale null y se devuelven todos."
permalink: /spring/leccion05/02-consultar/03-requestparam/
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

# Filtrar con `@RequestParam`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 4</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">05.2 · Consultar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer un parámetro de consulta opcional.
- Filtrar sin distinguir mayúsculas.
- Completar el TODO 5.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@RequestParam(required = false)</code></strong> lee <code>?genero=…</code>; si no llega, vale <code>null</code> y se devuelven todos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/05-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/05-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Leer: @RequestParam(required = false); 2, Sin filtro: null → todos; 3, Con filtro: equalsIgnoreCase y strip(). A la derecha, qué comprobar: ?genero=aventura → Una lista con «Castillo de Bits»; ?genero=Deportes → []; Sin parámetro → Los tres juegos. Debajo: el parámetro afina la colección; no crea otra URL." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Leer: @RequestParam(required = false); 2, Sin filtro: null → todos; 3, Con filtro: equalsIgnoreCase y strip(). A la derecha, qué comprobar: ?genero=aventura → Una lista con «Castillo de Bits»; ?genero=Deportes → []; Sin parámetro → Los tres juegos. Debajo: el parámetro afina la colección; no crea otra URL.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>genero == null || genero.isBlank()</code>: sin filtro: todos los juegos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@RequestParam(required = false)</code>. <code>null</code> → todos. <code>equalsIgnoreCase</code> y <code>strip()</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>?genero=aventura</code>: una lista con «Castillo de Bits».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el parámetro afina la colección; no crea otra URL.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
/** Todos los juegos o, si llega un género, solo los de ese género (sin distinguir mayúsculas). */
public List<Juego> listar(String genero) {
    if (genero == null || genero.isBlank()) {
        return repositorio.findAll();
    }
    return repositorio.findAll().stream()
            .filter(juego -> juego.getGenero().equalsIgnoreCase(genero.strip()))
            .toList();
}
```

Completa el TODO 5 y prueba:

```sh
curl "http://localhost:8080/api/juegos?genero=aventura"
curl "http://localhost:8080/api/juegos?genero=Deportes"
```

### Línea a línea

1. `genero == null || genero.isBlank()`: sin filtro: todos los juegos.
2. `equalsIgnoreCase`: «aventura» y «Aventura» son el mismo género.
3. `strip()`: quita los espacios de los extremos: `?genero= Aventura` también funciona.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Required request parameter &#x27;genero&#x27; … is not present</code></pre><p>Falta <code>required = false</code>.</p><p><strong>Solución:</strong> Sin él, el parámetro es obligatorio y responde 400.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>equals</code></strong><p>«aventura» no coincide con «Aventura».</p><p><strong>Solución:</strong> Usa <code>equalsIgnoreCase</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `?genero=aventura`

<details markdown="1">
<summary>Ver respuesta</summary>

Una lista con «Castillo de Bits»

</details>

**2.** `?genero=Deportes`

<details markdown="1">
<summary>Ver respuesta</summary>

`[]`

</details>

**3.** Sin parámetro

<details markdown="1">
<summary>Ver respuesta</summary>

Los tres juegos

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el parámetro del controlador.

<details markdown="1">
<summary>Ver solución</summary>

@RequestParam(required = false) String genero

</details>

**B2.** ¿Qué vale `genero` sin `?genero=`?

<details markdown="1">
<summary>Ver solución</summary>

`null`.

</details>

### Estándar

**E1.** ¿Qué devuelve `?genero=ESTRATEGIA`?

<details markdown="1">
<summary>Ver solución</summary>

Una lista con «Órbita Cero».

</details>

### Reto (opcional)

Añade `?desarrolladora=` (es la misión de la lección) y combina los dos filtros.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-2-3-1" data-grupo="spring-05-2-3"><span>Sé leer un parámetro opcional.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-3-2" data-grupo="spring-05-2-3"><span>Sé filtrar sin mayúsculas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-3-3" data-grupo="spring-05-2-3"><span>He completado el TODO 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-3-4" data-grupo="spring-05-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-2-3-5" data-grupo="spring-05-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/02-consultar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion05/02-consultar/04-peticiones-que-no-encajan/' | relative_url }}">05.2.4 · Peticiones que no encajan →</a>
</div>
