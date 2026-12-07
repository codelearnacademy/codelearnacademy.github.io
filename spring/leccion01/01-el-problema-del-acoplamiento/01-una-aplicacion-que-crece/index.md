---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "Una aplicación que crece"
search_title: "Spring · Nivel 01.1.1 · Una aplicación que crece"
search_description: "Una aplicación crece repartiendo el trabajo entre clases que colaboran: cada una hace una cosa."
permalink: /spring/leccion01/01-el-problema-del-acoplamiento/01-una-aplicacion-que-crece/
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

# Una aplicación que crece

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.1 · El problema del acoplamiento</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Ejecutar el proyecto de inicio de PIXEL PLAY.
- Identificar las clases y qué hace cada una.
- Explicar qué es un colaborador.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** JDK 21 y el ZIP `01-avisos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p>Una aplicación crece repartiendo el trabajo entre <strong>clases que colaboran</strong>: cada una hace una cosa.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de AppPixelPlay.java. En el centro, qué pasa en tres pasos: 1, Cada clase, una tarea: Juego guarda datos, CatalogoService gestiona el catálogo y NotificadorEmail envía avisos; 2, Colaboran entre sí: El catálogo usa al notificador para avisar: el notificador es su colaborador; 3, La clase principal arranca: AppPixelPlay crea el catálogo y lanza un juego. A la derecha, la salida: [EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cer; [EMAIL] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cer; Juegos en el catálogo: 1. Debajo: una aplicación es un grupo de clases que colaboran; cada una hace una sola cosa." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de AppPixelPlay.java. En el centro, qué pasa en tres pasos: 1, Cada clase, una tarea: Juego guarda datos, CatalogoService gestiona el catálogo y NotificadorEmail envía avisos; 2, Colaboran entre sí: El catálogo usa al notificador para avisar: el notificador es su colaborador; 3, La clase principal arranca: AppPixelPlay crea el catálogo y lanza un juego. A la derecha, la salida: [EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cer; [EMAIL] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cer; Juegos en el catálogo: 1. Debajo: una aplicación es un grupo de clases que colaboran; cada una hace una sola cosa.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>new CatalogoService()</code>: la clase principal crea el catálogo, que es el servicio de la plataforma.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>Juego</code> guarda datos, <code>CatalogoService</code> gestiona el catálogo y <code>NotificadorEmail</code> envía avisos. El catálogo usa al notificador para avisar: el notificador es su colaborador. <code>AppPixelPlay</code> crea el catálogo y lanza un juego.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>[EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!</code>, <code>[EMAIL] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> una aplicación es un grupo de clases que colaboran; cada una hace una sola cosa.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/AppPixelPlay.java**

```java
/** Punto de entrada: aquí se decide qué notificador usa el catálogo. */
public class AppPixelPlay {

    public static void main(String[] args) {
        CatalogoService catalogo = new CatalogoService();
        catalogo.lanzar(new Juego("Órbita Cero", "Estrategia"));
        System.out.println("Juegos en el catálogo: " + catalogo.totalJuegos());
    }
}
```

**src/Juego.java**

```java
/** Un juego de la plataforma PIXEL PLAY. Sus datos son privados y no cambian. */
public class Juego {
    private final String titulo;
    private final String genero;

    public Juego(String titulo, String genero) {
        this.titulo = titulo;
        this.genero = genero;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getGenero() {
        return genero;
    }
}
```

Compila y ejecuta desde la carpeta del proyecto:

```sh
javac -d out src/*.java
java -cp out AppPixelPlay
```

**Resultado esperado**

```text
[EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
[EMAIL] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
Juegos en el catálogo: 1
```

### Línea a línea

1. `new CatalogoService()`: la clase principal crea el catálogo, que es el servicio de la plataforma.
2. `catalogo.lanzar(...)`: lanzar un juego lo añade al catálogo y avisa a los suscriptores.
3. `private final String titulo`: `Juego` guarda sus datos en campos privados que no cambian: se leen con getters.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>javac: file not found: src/*.java</code></pre><p>Estás en otra carpeta.</p><p><strong>Solución:</strong> Entra en la carpeta que tiene <code>src/</code> antes de compilar.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Error: Could not find or load main class AppPixelPlay</code></pre><p>Falta <code>-cp out</code> o no has compilado.</p><p><strong>Solución:</strong> Compila con <code>-d out</code> y ejecuta con <code>-cp out</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `java -cp out AppPixelPlay`

<details markdown="1">
<summary>Ver respuesta</summary>

Dos líneas `[EMAIL] Para …` y `Juegos en el catálogo: 1`

</details>

**2.** Añade otro `catalogo.lanzar(...)` con «Rally Nebulosa» y vuelve a ejecutar

<details markdown="1">
<summary>Ver respuesta</summary>

Cuatro avisos y `Juegos en el catálogo: 2`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué tres clases colaboran para lanzar un juego?

<details markdown="1">
<summary>Ver solución</summary>

`AppPixelPlay` crea el catálogo, `CatalogoService` guarda y avisa, `NotificadorEmail` muestra el aviso.

</details>

**B2.** Lanza un segundo juego, «Castillo de Bits», y ejecuta.

<details markdown="1">
<summary>Ver solución</summary>

```java
catalogo.lanzar(new Juego("Castillo de Bits", "Aventura"));
```

</details>

### Estándar

**E1.** Copia la salida del programa original.

<details markdown="1">
<summary>Ver solución</summary>

```text
[EMAIL] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
[EMAIL] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
Juegos en el catálogo: 1
```

</details>

### Reto (opcional)

Dibuja las cuatro clases como cajas y une con una flecha cada clase con las que usa. ¿Cuál es la que más depende de las demás?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-1-1-1" data-grupo="spring-01-1-1"><span>Sé compilar y ejecutar el proyecto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-1-2" data-grupo="spring-01-1-1"><span>Sé qué hace cada clase.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-1-3" data-grupo="spring-01-1-1"><span>Sé qué es un colaborador.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-1-4" data-grupo="spring-01-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-1-5" data-grupo="spring-01-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/02-new-dentro-de-la-clase/' | relative_url }}">01.1.2 · <code>new</code> dentro de la clase →</a>
</div>
