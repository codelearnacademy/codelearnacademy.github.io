---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "Inyección por constructor con Spring"
search_title: "Spring · Nivel 02.2.3 · Inyección por constructor con Spring"
search_description: "Spring mira el constructor del bean y le pasa, para cada parámetro, el bean del tipo que pide."
permalink: /spring/leccion02/02-declarar-beans/03-inyeccion-por-constructor-con-spring/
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

# Inyección por constructor con Spring

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.2 · Declarar beans</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Ver cómo Spring llama al constructor del catálogo.
- Explicar de dónde salen los parámetros.
- Comparar con la lección 01.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Spring mira el <strong>constructor</strong> del bean y le pasa, para cada parámetro, el bean del tipo que pide.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de CatalogoService.java. En el centro, qué pasa en tres pasos: 1, Lee el constructor: Spring mira qué tipos pide; 2, Busca beans: Para cada parámetro, el bean de ese tipo; 3, Llama al constructor: Con esos beans: es la misma inyección de la lección 01, automática. A la derecha, qué comprobar: ¿Cuántos parámetros recibe el constructor? → Dos; ¿Quién llama al constructor? → El contenedor, al arrancar. Debajo: el constructor declara lo que necesita y Spring se lo da." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de CatalogoService.java. En el centro, qué pasa en tres pasos: 1, Lee el constructor: Spring mira qué tipos pide; 2, Busca beans: Para cada parámetro, el bean de ese tipo; 3, Llama al constructor: Con esos beans: es la misma inyección de la lección 01, automática. A la derecha, qué comprobar: ¿Cuántos parámetros recibe el constructor? → Dos; ¿Quién llama al constructor? → El contenedor, al arrancar. Debajo: el constructor declara lo que necesita y Spring se lo da.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>CatalogoService(Notificador notificador, List&lt;String&gt; suscriptores)</code>: Spring busca un bean <code>Notificador</code> y uno <code>List&lt;String&gt;</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Spring mira qué tipos pide. Para cada parámetro, el bean de ese tipo. Con esos beans: es la misma inyección de la lección 01, automática.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Cuántos parámetros recibe el constructor?: dos: el notificador y los suscriptores.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el constructor declara lo que necesita y Spring se lo da.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/pixelplay/CatalogoService.java**

```java
private final Notificador notificador;
private final List<String> suscriptores;

public CatalogoService(Notificador notificador, List<String> suscriptores) {
    this.notificador = notificador;
    this.suscriptores = suscriptores;
}
```

Compara este constructor con el de la lección 01 y anota qué ha cambiado.

### Línea a línea

1. `CatalogoService(Notificador notificador, List<String> suscriptores)`: Spring busca un bean `Notificador` y uno `List<String>`.
2. Un solo constructor: si la clase tiene un único constructor, Spring lo usa sin `@Autowired`.
3. Como en la lección 01: la clase es la misma: solo ha cambiado quién la llama.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>No default constructor found</code></pre><p>Hay varios constructores y ninguno marcado.</p><p><strong>Solución:</strong> Deja un solo constructor o márcalo con <code>@Autowired</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Poner <code>@Autowired</code> en un campo</strong><p>Funciona, pero el campo no puede ser <code>final</code> y cuesta probar la clase.</p><p><strong>Solución:</strong> Usa el constructor.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Cuántos parámetros recibe el constructor?

<details markdown="1">
<summary>Ver respuesta</summary>

Dos: el notificador y los suscriptores

</details>

**2.** ¿Quién llama al constructor?

<details markdown="1">
<summary>Ver respuesta</summary>

El contenedor, al arrancar

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué busca Spring para el parámetro `Notificador`?

<details markdown="1">
<summary>Ver solución</summary>

Un bean de tipo `Notificador`.

</details>

**B2.** ¿Por qué no hace falta `@Autowired`?

<details markdown="1">
<summary>Ver solución</summary>

Porque la clase tiene un único constructor.

</details>

### Estándar

**E1.** ¿Qué ha cambiado en `CatalogoService` respecto a la lección 01?

<details markdown="1">
<summary>Ver solución</summary>

Tiene `@Service`, recibe también los suscriptores y tiene métodos de ciclo de vida; la inyección es la misma.

</details>

### Reto (opcional)

Añade un segundo constructor sin parámetros. ¿Qué pasa al arrancar? ¿Cómo lo arreglas?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-2-3-1" data-grupo="spring-02-2-3"><span>Sé cómo inyecta Spring por constructor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-3-2" data-grupo="spring-02-2-3"><span>Sé cuándo no hace falta <code>@Autowired</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-3-3" data-grupo="spring-02-2-3"><span>Sé comparar con la inyección a mano.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-3-4" data-grupo="spring-02-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-3-5" data-grupo="spring-02-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/02-declarar-beans/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/' | relative_url }}">02.3 · Elegir y gestionar beans →</a>
</div>
