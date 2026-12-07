---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "Pedir objetos al `ApplicationContext`"
search_title: "Spring · Nivel 02.1.3 · Pedir objetos al `ApplicationContext`"
search_description: "El ApplicationContext es el contenedor: lo arrancas con tu configuración y le pides los objetos ya montados."
permalink: /spring/leccion02/01-spring-con-maven/03-pedir-objetos-al-applicationcontext/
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

# Pedir objetos al `ApplicationContext`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.1 · Spring con Maven</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Arrancar el contenedor con `AnnotationConfigApplicationContext`.
- Pedir el catálogo con `getBean`.
- Cerrar el contenedor con try-with-resources.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>El <strong><code>ApplicationContext</code></strong> es el contenedor: lo arrancas con tu configuración y le pides los objetos ya montados.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de AppPixelPlay.java. En el centro, qué pasa en tres pasos: 1, Arrancar: Le das al contenedor tu clase de configuración; 2, Pedir: getBean devuelve el objeto ya montado; 3, Cerrar: Al cerrar, Spring avisa a los beans que lo necesitan. A la derecha, la salida: Catálogo listo con 2 su…; [EMAIL] Para ana@pixelp…; [EMAIL] Para leo@pixelp…; Juegos en el catálogo: 1; [SMS] Para ana@pixelpla…; ¿Mismo contador? false …; Catálogo cerrado. Debajo: ya no haces new: le pides los objetos al contenedor." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de AppPixelPlay.java. En el centro, qué pasa en tres pasos: 1, Arrancar: Le das al contenedor tu clase de configuración; 2, Pedir: getBean devuelve el objeto ya montado; 3, Cerrar: Al cerrar, Spring avisa a los beans que lo necesitan. A la derecha, la salida: Catálogo listo con 2 su…; [EMAIL] Para ana@pixelp…; [EMAIL] Para leo@pixelp…; Juegos en el catálogo: 1; [SMS] Para ana@pixelpla…; ¿Mismo contador? false …; Catálogo cerrado. Debajo: ya no haces new: le pides los objetos al contenedor.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>new AnnotationConfigApplicationContext(ConfiguracionPixelPlay.class)</code>: arranca el contenedor con la configuración: crea y conecta todos los beans.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Le das al contenedor tu clase de configuración. <code>getBean</code> devuelve el objeto ya montado. Al cerrar, Spring avisa a los beans que lo necesitan.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>Catálogo listo con 2 suscriptores</code>, <code>[EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> ya no haces <code>new</code>: le pides los objetos al contenedor.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/pixelplay/AppPixelPlay.java**

```java
/** Punto de entrada: arranca el contenedor de Spring y le pide los objetos ya montados. */
public class AppPixelPlay {

    public static void main(String[] args) {
        try (var contexto = new AnnotationConfigApplicationContext(ConfiguracionPixelPlay.class)) {
            CatalogoService catalogo = contexto.getBean(CatalogoService.class);
            catalogo.lanzar(new Juego("Órbita Cero", "Estrategia"));
            System.out.println("Juegos en el catálogo: " + catalogo.totalJuegos());

            contexto.getBean(BoletinService.class).enviar("ana@pixelplay.es");

            ContadorPartidas a = contexto.getBean(ContadorPartidas.class);
            ContadorPartidas b = contexto.getBean(ContadorPartidas.class);
            a.sumar();
            System.out.println("¿Mismo contador? " + (a == b) + " · partidas de a: " + a.getPartidas() + " · de b: " + b.getPartidas());
        }
    }
}
```

Ejecuta el programa:

```sh
mvn compile exec:java
```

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

1. `new AnnotationConfigApplicationContext(ConfiguracionPixelPlay.class)`: arranca el contenedor con la configuración: crea y conecta todos los beans.
2. `contexto.getBean(CatalogoService.class)`: pide el catálogo ya montado, con su notificador dentro.
3. `try (var contexto = …)`: al salir, se cierra el contenedor y se llama a los `@PreDestroy`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>NoSuchBeanDefinitionException: No qualifying bean of type &#x27;aula.pixelplay.CatalogoService&#x27;</code></pre><p>La clase no está marcada como componente (TODO 2).</p><p><strong>Solución:</strong> Pon <code>@Service</code> encima de <code>CatalogoService</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>UnsatisfiedDependencyException</code> … <code>List&lt;String&gt;</code></strong><p>Falta el bean de suscriptores (TODO 4).</p><p><strong>Solución:</strong> Crea el método <code>@Bean</code> en <code>ConfiguracionPixelPlay</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `mvn compile exec:java` con los TODO hechos

<details markdown="1">
<summary>Ver respuesta</summary>

Las siete líneas de la salida, de «Catálogo listo» a «Catálogo cerrado»

</details>

**2.** ¿Aparece algún `new CatalogoService` en el proyecto?

<details markdown="1">
<summary>Ver respuesta</summary>

No: lo crea Spring

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué línea arranca el contenedor?

<details markdown="1">
<summary>Ver solución</summary>

```java
var contexto = new AnnotationConfigApplicationContext(ConfiguracionPixelPlay.class);
```

</details>

**B2.** ¿Cómo pides el catálogo?

<details markdown="1">
<summary>Ver solución</summary>

```java
contexto.getBean(CatalogoService.class);
```

</details>

### Estándar

**E1.** Copia la salida esperada del programa.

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

Imprime los nombres de todos los beans con `contexto.getBeanDefinitionNames()`. ¿Cuántos son tuyos?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-1-3-1" data-grupo="spring-02-1-3"><span>Sé arrancar el contenedor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-3-2" data-grupo="spring-02-1-3"><span>Sé pedir un bean con <code>getBean</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-3-3" data-grupo="spring-02-1-3"><span>Sé por qué se cierra el contexto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-3-4" data-grupo="spring-02-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-1-3-5" data-grupo="spring-02-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/01-spring-con-maven/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/02-declarar-beans/' | relative_url }}">02.2 · Declarar beans →</a>
</div>
