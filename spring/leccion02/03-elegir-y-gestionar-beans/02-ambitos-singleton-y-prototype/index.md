---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "Ámbitos: singleton y prototype"
search_title: "Spring · Nivel 02.3.2 · Ámbitos: singleton y prototype"
search_description: "Por defecto un bean es singleton (un objeto para todos); con @Scope('prototype') cada getBean crea uno nuevo."
permalink: /spring/leccion02/03-elegir-y-gestionar-beans/02-ambitos-singleton-y-prototype/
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

# Ámbitos: singleton y prototype

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.3 · Elegir y gestionar beans</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar el ámbito singleton.
- Usar `@Scope("prototype")`.
- Elegir el ámbito según el uso.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Por defecto un bean es <strong>singleton</strong> (un objeto para todos); con <strong><code>@Scope("prototype")</code></strong> cada <code>getBean</code> crea uno nuevo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ContadorPartidas.java. En el centro, qué pasa en tres pasos: 1, Singleton: Un único objeto para toda la aplicación; 2, Prototype: Un objeto nuevo cada vez que se pide; 3, Elegir: Servicios sin estado: singleton. Cosas de una sesión: prototype. A la derecha, qué comprobar: Línea de los contadores → ¿Mismo contador? false · partidas de…; Quita @Scope(&quot;prototype&quot;). Debajo: el ámbito decide cuántos objetos crea Spring." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ContadorPartidas.java. En el centro, qué pasa en tres pasos: 1, Singleton: Un único objeto para toda la aplicación; 2, Prototype: Un objeto nuevo cada vez que se pide; 3, Elegir: Servicios sin estado: singleton. Cosas de una sesión: prototype. A la derecha, qué comprobar: Línea de los contadores → ¿Mismo contador? false · partidas de…; Quita @Scope(&quot;prototype&quot;). Debajo: el ámbito decide cuántos objetos crea Spring.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Sin <code>@Scope</code>: singleton: el catálogo y los notificadores existen una sola vez.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Un único objeto para toda la aplicación. Un objeto nuevo cada vez que se pide. Servicios sin estado: singleton. Cosas de una sesión: prototype.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Línea de los contadores: <code>¿Mismo contador? false · partidas de a: 1 · de b: 0</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el ámbito decide cuántos objetos crea Spring.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/pixelplay/ContadorPartidas.java**

```java
/** Cuenta las partidas de una sesión de juego. Cada sesión necesita su propio contador. */
@Component
@Scope("prototype")
public class ContadorPartidas {
    private int partidas;

    public void sumar() {
        partidas++;
    }

    public int getPartidas() {
        return partidas;
    }
}
```

Ejecuta y mira la última línea antes de «Catálogo cerrado».

### Línea a línea

1. Sin `@Scope`: singleton: el catálogo y los notificadores existen una sola vez.
2. `@Scope("prototype")`: cada sesión de juego recibe su propio contador.
3. `a == b`: compara si son el mismo objeto.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Dos jugadores comparten el contador</strong><p>El bean es singleton.</p><p><strong>Solución:</strong> Usa <code>@Scope("prototype")</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Guardar datos de un usuario en un singleton</strong><p>Todos los usuarios verían los mismos datos.</p><p><strong>Solución:</strong> Los singletons no deben guardar estado de un usuario.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Línea de los contadores

<details markdown="1">
<summary>Ver respuesta</summary>

`¿Mismo contador? false · partidas de a: 1 · de b: 0`

</details>

**2.** Quita `@Scope("prototype")` y ejecuta

<details markdown="1">
<summary>Ver respuesta</summary>

`¿Mismo contador? true · partidas de a: 1 · de b: 1`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Cuántos `CatalogoService` crea Spring?

<details markdown="1">
<summary>Ver solución</summary>

Uno: es singleton.

</details>

**B2.** ¿Por qué el contador es prototype?

<details markdown="1">
<summary>Ver solución</summary>

Porque cada sesión necesita su propia cuenta.

</details>

### Estándar

**E1.** Sin prototype, ¿qué valor tiene `b.getPartidas()` después de `a.sumar()`?

<details markdown="1">
<summary>Ver solución</summary>

1, porque `a` y `b` son el mismo objeto.

</details>

### Reto (opcional)

Pide `ContadorPartidas` dentro de `CatalogoService` por el constructor. ¿Cuántos contadores se crean en total?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-3-2-1" data-grupo="spring-02-3-2"><span>Sé qué es un singleton.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-2-2" data-grupo="spring-02-3-2"><span>Sé usar prototype.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-2-3" data-grupo="spring-02-3-2"><span>Sé elegir el ámbito.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-2-4" data-grupo="spring-02-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-2-5" data-grupo="spring-02-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/03-ciclo-de-vida/' | relative_url }}">02.3.3 · Ciclo de vida →</a>
</div>
