---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Comentarios y Javadoc"
search_title: "Lección 01 · Comentarios y Javadoc"
search_description: "Un comentario es texto para las personas: el compilador lo ignora. // comenta una línea; / ... /, varias; y / ... / es un comentario de documentación, o Javadoc, con el que la herramienta javadoc crea páginas web."
permalink: /java/leccion01/06-comentarios-y-javadoc/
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

# Comentarios y Javadoc

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir comentarios de una línea, de varias líneas y de documentación.
- Generar la documentación en HTML con `javadoc`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 4.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#comentario">comentario</a> es texto para las personas: el compilador lo ignora. <code>//</code> comenta una línea; <code>/* ... */</code>, varias; y <code>/** ... */</code> es un comentario de documentación, o <a href="{{ '/java/glosario/' | relative_url }}#javadoc">Javadoc</a>, con el que la herramienta <code>javadoc</code> crea páginas web.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/06.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/06.svg' | relative_url }}" alt="Tres paneles. A la izquierda, MisionMarte.java con sus tres tipos de comentario resaltados en colores. En el centro, tres etiquetas: // una línea, /* */ varias líneas y /** */ Javadoc; de esta última sale una flecha hacia una página web creada por javadoc. A la derecha, la salida del programa, sin ningún comentario." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, MisionMarte.java con sus tres tipos de comentario resaltados en colores. En el centro, tres etiquetas: // una línea, /* */ varias líneas y /** */ Javadoc; de esta última sale una flecha hacia una página web creada por javadoc. A la derecha, la salida del programa, sin ningún comentario.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Hay tres tipos de comentario: <code>//</code> para una línea, <code>/* */</code> para varias y <code>/** */</code> para el Javadoc.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El compilador ignora los comentarios. Con los <code>/** */</code>, la herramienta <code>javadoc</code> crea páginas web de documentación.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Solo los dos mensajes del programa: ningún comentario aparece en la salida.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Los comentarios son para las personas. El Javadoc se convierte en documentación web.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
/**
 * Pantalla de bienvenida de ASTRO PIXEL.
 *
 * @author Rayo
 * @version 1.0
 */
public class MisionMarte {

    /**
     * Muestra el titulo del juego y el primer mensaje.
     *
     * @param args argumentos de la linea de comandos (no se usan)
     */
    public static void main(String[] args) {
        // Titulo que se ve al arrancar
        System.out.println("*** ASTRO PIXEL ***");
        /*
         * Mensaje de bienvenida. Mas adelante
         * mostrara el nombre del piloto.
         */
        System.out.println("Bienvenido, piloto");
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo desde una terminal abierta en esa carpeta con `java MisionMarte.java`.

**Generar la documentación:**

```text
javadoc -d doc MisionMarte.java
```

Abre `doc/index.html` en el navegador: verás la página de la clase `MisionMarte` con tus textos.

**Resultado esperado**

```text
*** ASTRO PIXEL ***
Bienvenido, piloto
```

`javadoc` termina con `1 warning`: avisa de que el constructor de la clase no tiene comentario. Es un **aviso**, no un error, y la documentación se genera igual. Qué es un constructor lo verás en la lección 04.

### Línea a línea

1. El `/** ... */` de encima de la clase la describe. `@author` y `@version` son **etiquetas** de Javadoc.
2. El `/** ... */` de encima de `main` describe el método, y `@param args` explica su parámetro.
3. `// Titulo que se ve al arrancar` es un comentario de una línea: va desde `//` hasta el final de la línea.
4. `/* ... */` puede ocupar varias líneas. Sirve para explicaciones más largas.
5. Ningún comentario aparece en la salida: el compilador los ignora.
6. Comenta **por qué** haces algo, no lo evidente. `// muestra el titulo` encima de un `println` del título no aporta nada.

### Etiquetas de Javadoc que usarás

| Etiqueta | Para qué | Dónde |
|---|---|---|
| `@author` | Quién ha escrito la clase | Clase |
| `@version` | La versión de la clase | Clase |
| `@param` | Qué es cada parámetro | Método |
| `@return` | Qué devuelve el método (lección 04) | Método |

Por defecto, `javadoc` no muestra `@author` ni `@version`. Para verlos, añade `-author -version` al comando.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un comentario sin cerrar</strong><pre><code>/* Titulo del juego
System.out.println("*** ASTRO PIXEL ***");</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: unclosed comment
        /* Titulo del juego
        ^
MisionMarte.java:7: error: reached end of file while parsing
2 errors</code></pre><p><strong>Solución:</strong> Cierra el comentario con <code>*/</code>. Todo lo que hay entre <code>/*</code> y <code>*/</code>, también el código, se ignora.</p></div>

**Compruébalo.** Si escribes `//` delante de `System.out.println("Bienvenido, piloto");`, ¿qué sale?

<details markdown="1">
<summary>Ver respuesta</summary>

**Solo `*** ASTRO PIXEL ***`.** Esa sentencia queda comentada y no se ejecuta. Comentar una línea es una forma rápida de desactivarla mientras buscas un error.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para que la línea sea un comentario.

```java
___ Vidas iniciales del piloto
```

<details markdown="1">
<summary>Ver solución</summary>

// Vidas iniciales del piloto

</details>

**B2.** Completa la etiqueta de autor del Javadoc.

```java
/**
 * Pantalla de bienvenida de ASTRO PIXEL.
 *
 * ___ Rayo
 */
```

<details markdown="1">
<summary>Ver solución</summary>

```java
/**
 * Pantalla de bienvenida de ASTRO PIXEL.
 *
 * @author Rayo
 */
```

</details>

**B3.** Añade un comentario de una línea que explique para qué sirve el mensaje `Bienvenido, piloto`.

<details markdown="1">
<summary>Ver solución</summary>

```java
// Saludo al jugador antes de empezar la partida
System.out.println("Bienvenido, piloto");
```

</details>

### Estándar

**E1.** Pon tu nombre en `@author`, genera la documentación y abre `doc/MisionMarte.html`. ¿Qué frase aparece debajo del nombre de la clase?

Resultado esperado:

```text
Pantalla de bienvenida de ASTRO PIXEL.
```

**E2.** Vuelve a generarla con `javadoc -author -version -d doc MisionMarte.java`. ¿Qué datos nuevos aparecen en la página de la clase?

Resultado esperado:

```text
Version:
1.0
Author:
(tu nombre)
```

> La página generada está en inglés (*Version*, *Author*) porque esos títulos los pone `javadoc`; tus textos salen tal como los escribes.

### Reto (opcional)

Documenta con Javadoc el programa de la cuenta atrás del nivel 4 y genera su documentación. Después, abre la documentación oficial de una clase de Java, como [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html): está hecha con la misma herramienta.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n6-1" data-grupo="l01-n6"><span>Sé escribir los tres tipos de comentario.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n6-2" data-grupo="l01-n6"><span>Sé generar la documentación con <code>javadoc</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n6-3" data-grupo="l01-n6"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n6-4" data-grupo="l01-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/05-bytecode-y-portabilidad/' | relative_url }}">← Bytecode y portabilidad</a>
  <a href="{{ '/java/leccion01/07-diagnosticar-errores/' | relative_url }}">Diagnosticar errores →</a>
</div>
