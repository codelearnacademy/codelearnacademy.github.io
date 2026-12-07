---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "Quién crea los objetos"
search_title: "Spring · Nivel 01.3.1 · Quién crea los objetos"
search_description: "Inversión de control: la decisión de qué objetos se crean y cómo se conectan sale de la clase."
permalink: /spring/leccion01/03-ioc-di-y-dip/01-quien-crea-los-objetos/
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

# Quién crea los objetos

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.3 · IoC, DI y DIP</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar la inversión de control con el ejemplo de PIXEL PLAY.
- Comparar quién crea los objetos antes y después.
- Anticipar qué hará Spring en la lección 02.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 01.2 terminada.

<div class="cla-note"><strong>En una frase</strong><p><strong>Inversión de control</strong>: la decisión de qué objetos se crean y cómo se conectan sale de la clase.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Antes (inicio). En el centro, qué pasa en tres pasos: 1, Antes: El catálogo creaba su notificador: tenía el control; 2, Después: AppPixelPlay crea y conecta: el control se ha invertido; 3, Con Spring: Un contenedor creará y conectará los objetos por ti. A la derecha, qué comprobar: ¿Quién llama a new NotificadorEmail() en tu solución? →…; ¿Quién lo llamará en la lección 02? → Spring. Debajo: la inversión de control responde a quién crea y conecta los objetos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Antes (inicio). En el centro, qué pasa en tres pasos: 1, Antes: El catálogo creaba su notificador: tenía el control; 2, Después: AppPixelPlay crea y conecta: el control se ha invertido; 3, Con Spring: Un contenedor creará y conectará los objetos por ti. A la derecha, qué comprobar: ¿Quién llama a new NotificadorEmail() en tu solución? →…; ¿Quién lo llamará en la lección 02? → Spring. Debajo: la inversión de control responde a quién crea y conecta los objetos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Antes: <code>CatalogoService</code> controla la creación de su colaborador.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El catálogo creaba su notificador: tenía el control. <code>AppPixelPlay</code> crea y conecta: el control se ha invertido. Un contenedor creará y conectará los objetos por ti.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Quién llama a <code>new NotificadorEmail()</code> en tu solución?: <code>AppPixelPlay</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la inversión de control responde a quién crea y conecta los objetos.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Antes (inicio) y después (solución)**

```java
// Antes: el catálogo crea y decide
private final NotificadorEmail notificador = new NotificadorEmail();

// Después: AppPixelPlay crea y decide
Notificador notificador = new NotificadorEmail();
CatalogoService catalogo = new CatalogoService(notificador);

// Lección 02: Spring crea y decide
// (AppPixelPlay solo le pide el catálogo ya montado)
```

Compara `CatalogoService` del proyecto de inicio con el de tu solución y marca qué líneas han desaparecido.

### Línea a línea

1. Antes: `CatalogoService` controla la creación de su colaborador.
2. Después: el control ha pasado a `AppPixelPlay`: se ha invertido.
3. Con Spring: el control pasará a un contenedor que crea y conecta los objetos por ti.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que IoC es lo mismo que usar interfaces</strong><p>Las interfaces ayudan, pero IoC trata de <strong>quién crea</strong> los objetos.</p><p><strong>Solución:</strong> Pregúntate: ¿quién hace el <code>new</code>?</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que sin Spring no hay IoC</strong><p>Tu <code>AppPixelPlay</code> ya la aplica a mano.</p><p><strong>Solución:</strong> Spring solo la automatiza.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Quién llama a `new NotificadorEmail()` en tu solución?

<details markdown="1">
<summary>Ver respuesta</summary>

`AppPixelPlay`

</details>

**2.** ¿Quién lo llamará en la lección 02?

<details markdown="1">
<summary>Ver respuesta</summary>

Spring, a través de su contenedor

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Quién controlaba la creación del notificador antes y quién ahora?

<details markdown="1">
<summary>Ver solución</summary>

Antes `CatalogoService`; ahora `AppPixelPlay`.

</details>

**B2.** ¿Qué hará Spring en la lección 02?

<details markdown="1">
<summary>Ver solución</summary>

Crear los objetos y conectarlos: pasará el notificador al catálogo por ti.

</details>

### Estándar

**E1.** Explica la inversión de control en una frase con el ejemplo del catálogo.

<details markdown="1">
<summary>Ver solución</summary>

La decisión de qué notificador usa el catálogo ya no la toma el catálogo, sino quien lo crea.

</details>

### Reto (opcional)

Busca en la documentación de Spring la palabra «container». ¿Qué crees que es, con lo que sabes ahora?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-3-1-1" data-grupo="spring-01-3-1"><span>Sé explicar la inversión de control.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-1-2" data-grupo="spring-01-3-1"><span>Sé quién crea los objetos en cada versión.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-1-3" data-grupo="spring-01-3-1"><span>Sé qué hará Spring.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-1-4" data-grupo="spring-01-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-1-5" data-grupo="spring-01-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/03-ioc-di-y-dip/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/03-ioc-di-y-dip/02-tres-ideas-distintas/' | relative_url }}">01.3.2 · Tres ideas distintas →</a>
</div>
