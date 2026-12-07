---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "`@RestController` frente a `@Controller`"
search_title: "Spring · Nivel 05.1.1 · `@RestController` frente a `@Controller`"
search_description: "Un @Controller devuelve el nombre de una página HTML; un @RestController devuelve datos que Spring escribe en JSON."
permalink: /spring/leccion05/01-el-controlador/01-restcontroller-y-controller/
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

# `@RestController` frente a `@Controller`

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">05.1 · El controlador</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué devuelve un `@Controller`.
- Explicar qué devuelve un `@RestController`.
- Elegir el adecuado para una API.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 04 terminada y el ZIP `05-juegos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p>Un <strong><code>@Controller</code></strong> devuelve el nombre de una página HTML; un <strong><code>@RestController</code></strong> devuelve datos que Spring escribe en JSON.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/05-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/05-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Dos formas de responder. En el centro, qué pasa en tres pasos: 1, Páginas: @Controller devuelve el nombre de una vista; 2, Datos: @RestController devuelve el cuerpo; 3, JSON: Jackson convierte el objeto con sus getters. A la derecha, qué comprobar: ¿Qué devuelve una API REST, HTML o JSON? → JSON; ¿Qué hace Jackson con getTitulo()? → Escribe el campo &quot;titulo&quot;…. Debajo: una API devuelve datos: @RestController." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Dos formas de responder. En el centro, qué pasa en tres pasos: 1, Páginas: @Controller devuelve el nombre de una vista; 2, Datos: @RestController devuelve el cuerpo; 3, JSON: Jackson convierte el objeto con sus getters. A la derecha, qué comprobar: ¿Qué devuelve una API REST, HTML o JSON? → JSON; ¿Qué hace Jackson con getTitulo()? → Escribe el campo &quot;titulo&quot;…. Debajo: una API devuelve datos: @RestController.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Controller</code>: para webs con plantillas (Thymeleaf): el String es el nombre de la vista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Controller</code> devuelve el nombre de una vista. <code>@RestController</code> devuelve el cuerpo. Jackson convierte el objeto con sus getters.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Qué devuelve una API REST, HTML o JSON?: JSON.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> una API devuelve datos: <code>@RestController</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Dos formas de responder**

```text
@Controller                          @RestController
public String inicio() {             public List<Juego> listar() {
    return "inicio";                     return servicio.listar(null);
}                                    }
→ busca la plantilla inicio.html     → escribe la lista en JSON
```

Abre `JuegoController` del proyecto de inicio y localiza el TODO 1.

### Línea a línea

1. `@Controller`: para webs con plantillas (Thymeleaf): el String es el nombre de la vista.
2. `@RestController`: `@Controller` + `@ResponseBody`: lo que devuelves es el cuerpo.
3. Jackson: convierte el objeto Java en JSON usando sus getters.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>@Controller</code> en una API</strong><p>Spring busca una plantilla con el nombre del valor devuelto.</p><p><strong>Solución:</strong> Usa <code>@RestController</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Campos sin getter</strong><p>Jackson no los ve y no salen en el JSON.</p><p><strong>Solución:</strong> El modelo tiene getters para cada campo.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Qué devuelve una API REST, HTML o JSON?

<details markdown="1">
<summary>Ver respuesta</summary>

JSON

</details>

**2.** ¿Qué hace Jackson con `getTitulo()`?

<details markdown="1">
<summary>Ver respuesta</summary>

Escribe el campo `"titulo"` en el JSON

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué anotación usa la API de PIXEL PLAY?

<details markdown="1">
<summary>Ver solución</summary>

`@RestController`.

</details>

**B2.** ¿Qué dos anotaciones reúne?

<details markdown="1">
<summary>Ver solución</summary>

`@Controller` y `@ResponseBody`.

</details>

### Estándar

**E1.** Si `Juego` no tuviera `getPrecio()`, ¿qué cambiaría en el JSON?

<details markdown="1">
<summary>Ver solución</summary>

No aparecería el campo `precio`.

</details>

### Reto (opcional)

Busca qué es Thymeleaf y escribe en una frase cuándo usarías `@Controller` en PIXEL PLAY.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-1-1-1" data-grupo="spring-05-1-1"><span>Sé qué devuelve <code>@Controller</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-1-2" data-grupo="spring-05-1-1"><span>Sé qué devuelve <code>@RestController</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-1-3" data-grupo="spring-05-1-1"><span>Sé cuál usar en una API.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-1-4" data-grupo="spring-05-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-1-5" data-grupo="spring-05-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/01-el-controlador/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion05/01-el-controlador/02-requestmapping/' | relative_url }}">05.1.2 · <code>@RequestMapping</code> y <code>@GetMapping</code> →</a>
</div>
