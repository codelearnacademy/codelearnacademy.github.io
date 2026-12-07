---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "`@RequestMapping` y `@GetMapping`"
search_title: "Spring · Nivel 05.1.2 · `@RequestMapping` y `@GetMapping`"
search_description: "@RequestMapping('/api/juegos') en la clase fija la ruta común y @GetMapping en cada método añade el verbo y el resto de la ruta."
permalink: /spring/leccion05/01-el-controlador/02-requestmapping/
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

# `@RequestMapping` y `@GetMapping`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">05.1 · El controlador</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Asociar el controlador a `/api/juegos`.
- Asociar un método a GET.
- Completar el TODO 1.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@RequestMapping("/api/juegos")</code></strong> en la clase fija la ruta común y <strong><code>@GetMapping</code></strong> en cada método añade el verbo y el resto de la ruta.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/05-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/05-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Clase: Ruta común /api/juegos; 2, Método: Verbo y resto de la ruta; 3, Juntas: GET /api/juegos/{id}. A la derecha, qué comprobar: Sin el TODO 1 → 404: ninguna clase responde en /api/juegos; Con el TODO 1 pero sin el TODO 2 → 500. Debajo: la ruta se construye sumando la clase y el método." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Clase: Ruta común /api/juegos; 2, Método: Verbo y resto de la ruta; 3, Juntas: GET /api/juegos/{id}. A la derecha, qué comprobar: Sin el TODO 1 → 404: ninguna clase responde en /api/juegos; Con el TODO 1 pero sin el TODO 2 → 500. Debajo: la ruta se construye sumando la clase y el método.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@RequestMapping("/api/juegos")</code>: todas las rutas del controlador empiezan así.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Ruta común <code>/api/juegos</code>. Verbo y resto de la ruta. <code>GET /api/juegos/{id}</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Sin el TODO 1: <code>404</code>: ninguna clase responde en <code>/api/juegos</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la ruta se construye sumando la clase y el método.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
@RestController
@RequestMapping("/api/juegos")
public class JuegoController {
    private final JuegoServicio servicio;

    public JuegoController(JuegoServicio servicio) {
        this.servicio = servicio;
    }

    /** GET /api/juegos y GET /api/juegos?genero=Aventura */
    @GetMapping
    public List<Juego> listar(@RequestParam(required = false) String genero) {
        return servicio.listar(genero);
    }

    /** GET /api/juegos/3 */
    @GetMapping("/{id}")
    public Juego buscar(@PathVariable long id) {
        return servicio.buscar(id);
    }
}
```

Completa el TODO 1 y arranca. Pide http://localhost:8080/api/juegos.

### Línea a línea

1. `@RequestMapping("/api/juegos")`: todas las rutas del controlador empiezan así.
2. `@GetMapping`: `GET /api/juegos`.
3. `@GetMapping("/{id}")`: `GET /api/juegos/2`, `GET /api/juegos/3`…

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Error 404 en <code>/api/juegos</code> con el controlador escrito</strong><p>Falta <code>@RestController</code> o la ruta está mal escrita.</p><p><strong>Solución:</strong> Revisa las dos anotaciones de la clase.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Ambiguous mapping</code></pre><p>Dos métodos responden a la misma ruta y verbo.</p><p><strong>Solución:</strong> Cada combinación verbo + ruta, en un solo método.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Sin el TODO 1

<details markdown="1">
<summary>Ver respuesta</summary>

`404`: ninguna clase responde en `/api/juegos`

</details>

**2.** Con el TODO 1 pero sin el TODO 2

<details markdown="1">
<summary>Ver respuesta</summary>

`500`: el método lanza `TODO 2 sin hacer`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe las dos anotaciones de la clase.

<details markdown="1">
<summary>Ver solución</summary>

```java
@RestController
@RequestMapping("/api/juegos")
```

</details>

**B2.** ¿Qué ruta responde `@GetMapping("/{id}")`?

<details markdown="1">
<summary>Ver solución</summary>

`GET /api/juegos/{id}`.

</details>

### Estándar

**E1.** ¿Qué código devuelve la API si no completas el TODO 1?

<details markdown="1">
<summary>Ver solución</summary>

404.

</details>

### Reto (opcional)

Cambia la ruta común a `/api/v1/juegos`. ¿Qué peticiones de `peticiones.sh` dejan de funcionar?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-1-2-1" data-grupo="spring-05-1-2"><span>Sé fijar la ruta común.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-2-2" data-grupo="spring-05-1-2"><span>Sé asociar un método a GET.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-2-3" data-grupo="spring-05-1-2"><span>He completado el TODO 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-2-4" data-grupo="spring-05-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-2-5" data-grupo="spring-05-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/01-el-controlador/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion05/01-el-controlador/03-el-controlador-delega-en-el-servicio/' | relative_url }}">05.1.3 · El controlador delega en el servicio →</a>
</div>
