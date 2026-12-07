---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "Ciclo de vida"
search_title: "Spring · Nivel 02.3.3 · Ciclo de vida"
search_description: "Spring llama a @PostConstruct cuando el bean está listo y a @PreDestroy al cerrar el contexto."
permalink: /spring/leccion02/03-elegir-y-gestionar-beans/03-ciclo-de-vida/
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

# Ciclo de vida

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.3 · Elegir y gestionar beans</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Ejecutar código al crear un bean.
- Ejecutar código al cerrar el contexto.
- Ordenar los mensajes de la salida.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Spring llama a <strong><code>@PostConstruct</code></strong> cuando el bean está listo y a <strong><code>@PreDestroy</code></strong> al cerrar el contexto.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-3-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-3-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de CatalogoService.java. En el centro, qué pasa en tres pasos: 1, Nace: Spring llama al constructor y pone las dependencias; 2, Listo: Llama a @PostConstruct; 3, Muere: Al cerrar el contexto, llama a @PreDestroy. A la derecha, la salida: Catálogo listo con 2 su…; [EMAIL] Para ana@pixelp…; [EMAIL] Para leo@pixelp…; Juegos en el catálogo: 1; [SMS] Para ana@pixelpla…; ¿Mismo contador? false …; Catálogo cerrado. Debajo: Spring avisa a tu bean al nacer y al morir." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de CatalogoService.java. En el centro, qué pasa en tres pasos: 1, Nace: Spring llama al constructor y pone las dependencias; 2, Listo: Llama a @PostConstruct; 3, Muere: Al cerrar el contexto, llama a @PreDestroy. A la derecha, la salida: Catálogo listo con 2 su…; [EMAIL] Para ana@pixelp…; [EMAIL] Para leo@pixelp…; Juegos en el catálogo: 1; [SMS] Para ana@pixelpla…; ¿Mismo contador? false …; Catálogo cerrado. Debajo: Spring avisa a tu bean al nacer y al morir.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@PostConstruct</code>: se ejecuta después del constructor, con las dependencias ya puestas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Spring llama al constructor y pone las dependencias. Llama a <code>@PostConstruct</code>. Al cerrar el contexto, llama a <code>@PreDestroy</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>Catálogo listo con 2 suscriptores</code>, <code>[EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Spring avisa a tu bean al nacer y al morir.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/pixelplay/CatalogoService.java**

```java
@PostConstruct
void alArrancar() {
    System.out.println("Catálogo listo con " + suscriptores.size() + " suscriptores");
}

@PreDestroy
void alCerrar() {
    System.out.println("Catálogo cerrado");
}
```

Ejecuta y localiza la primera y la última línea.

**Resultado esperado**

```text
Catálogo listo con 2 suscriptores
[EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
[EMAIL] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
Juegos en el catálogo: 1
[SMS] Para ana@pixelplay.es: Esta semana: 3 juegos nuevos en PIXEL PLAY
¿Mismo contador? false · partidas de a: 1 · de b: 0
Catálogo cerrado
```

### Línea a línea

1. `@PostConstruct`: se ejecuta después del constructor, con las dependencias ya puestas.
2. `@PreDestroy`: se ejecuta al cerrar el contexto: buen sitio para liberar recursos.
3. Orden en la salida: primera línea: «Catálogo listo»; última: «Catálogo cerrado».

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>cannot find symbol: class PostConstruct</code></pre><p>Falta la dependencia <code>jakarta.annotation-api</code>.</p><p><strong>Solución:</strong> Añádela al <code>pom.xml</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar los suscriptores en el constructor da <code>null</code></strong><p>No pasa con inyección por constructor.</p><p><strong>Solución:</strong> Con inyección por campo sí: usa <code>@PostConstruct</code> o el constructor.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Primera línea

<details markdown="1">
<summary>Ver respuesta</summary>

`Catálogo listo con 2 suscriptores`

</details>

**2.** Última línea

<details markdown="1">
<summary>Ver respuesta</summary>

`Catálogo cerrado`

</details>

**3.** Quita el `try` del contexto

<details markdown="1">
<summary>Ver respuesta</summary>

No aparece «Catálogo cerrado»: nadie cierra el contexto

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Cuándo se ejecuta `alArrancar`?

<details markdown="1">
<summary>Ver solución</summary>

Al crearse el bean, con sus dependencias ya inyectadas.

</details>

**B2.** ¿Qué cierra el contexto en `AppPixelPlay`?

<details markdown="1">
<summary>Ver solución</summary>

El try-with-resources.

</details>

### Estándar

**E1.** Copia la salida completa.

<details markdown="1">
<summary>Ver solución</summary>

```text
Catálogo listo con 2 suscriptores
[EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
[EMAIL] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
Juegos en el catálogo: 1
[SMS] Para ana@pixelplay.es: Esta semana: 3 juegos nuevos en PIXEL PLAY
¿Mismo contador? false · partidas de a: 1 · de b: 0
Catálogo cerrado
```

</details>

### Reto (opcional)

Añade `@PostConstruct` a `NotificadorEmail`. ¿Sale su mensaje antes o después de «Catálogo listo»? Razónalo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-3-3-1" data-grupo="spring-02-3-3"><span>Sé usar <code>@PostConstruct</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-3-2" data-grupo="spring-02-3-3"><span>Sé usar <code>@PreDestroy</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-3-3" data-grupo="spring-02-3-3"><span>Sé el orden de la salida.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-3-4" data-grupo="spring-02-3-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-3-5" data-grupo="spring-02-3-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-3-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
