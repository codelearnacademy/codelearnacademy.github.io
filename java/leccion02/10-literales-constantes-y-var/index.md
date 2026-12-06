---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Literales, constantes y var"
search_title: "Lección 02 · Literales, constantes y var"
search_description: "Un literal es un valor escrito tal cual en el código: 3, 75.5, 'A', 'Marte'. Una constante es un dato que no cambia; se declara con final y su nombre va en mayúsculas. Con var, Java deduce el tipo de una variable local a partir de su valor."
permalink: /java/leccion02/10-literales-constantes-y-var/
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

# Literales, constantes y var

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir literales de cada tipo y bloques de texto.
- Crear constantes con `final` y usar `var` para deducir el tipo.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#literal">literal</a> es un valor escrito tal cual en el código: <code>3</code>, <code>75.5</code>, <code>'A'</code>, <code>"Marte"</code>. Una <a href="{{ '/java/glosario/' | relative_url }}#constante">constante</a> es un dato que no cambia; se declara con <code>final</code> y su nombre va en mayúsculas. Con <a href="{{ '/java/glosario/' | relative_url }}#var">var</a>, Java deduce el tipo de una variable local a partir de su valor.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/10.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/10.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con las constantes MAX_VIDAS y GRAVEDAD_MARTE, dos variables var y un bloque de texto. En el centro, un candado sobre las constantes, una lupa que deduce int y String a partir de var, y el bloque de texto con sus dos líneas. A la derecha, la salida con el título y los datos de la misión." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con las constantes MAX_VIDAS y GRAVEDAD_MARTE, dos variables var y un bloque de texto. En el centro, un candado sobre las constantes, una lupa que deduce int y String a partir de var, y el bloque de texto con sus dos líneas. A la derecha, la salida con el título y los datos de la misión.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Dos constantes <code>static final</code>, dos variables con <code>var</code>, literales como <code>225_000_000L</code> y <code>1.5f</code>, y un bloque de texto con <code>"""</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las constantes no pueden cambiar. <code>var</code> deja que Java deduzca el tipo por el valor. El bloque de texto guarda varias líneas tal cual.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El título en dos líneas y los datos de la misión.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Constantes para lo que no cambia, <code>var</code> para no repetir el tipo y literales con la letra que indica su tipo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    static final int MAX_VIDAS = 9;
    static final double GRAVEDAD_MARTE = 3.71;

    public static void main(String[] args) {
        var nivel = 1;
        var base = "Olimpo";
        long distancia = 225_000_000L;
        float escala = 1.5f;
        char inicial = 'R';
        String titulo = """
                *** ASTRO PIXEL ***
                Destino: Marte
                """;
        System.out.print(titulo);
        System.out.println("Vidas maximas: " + MAX_VIDAS);
        System.out.println("Gravedad: " + GRAVEDAD_MARTE + " m/s2");
        System.out.println("Nivel " + nivel + " en la base " + base);
        System.out.println("Distancia: " + distancia + " km");
        System.out.println("Escala: " + escala + " | Inicial: " + inicial);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
*** ASTRO PIXEL ***
Destino: Marte
Vidas maximas: 9
Gravedad: 3.71 m/s2
Nivel 1 en la base Olimpo
Distancia: 225000000 km
Escala: 1.5 | Inicial: R
```

### Línea a línea

1. `static final int MAX_VIDAS = 9;` es una **constante de clase**: `final` impide cambiarla y `static` la hace única para todo el programa. Su nombre va en mayúsculas, con `_` entre palabras.
2. `var nivel = 1;` es un `int` y `var base = "Olimpo";` es un `String`: Java lo deduce del valor. `var` solo sirve para variables locales con valor inicial.
3. `225_000_000L` es un literal `long` (la `L`), y `1.5f`, un literal `float` (la `f`). Sin la `f`, `1.5` sería `double`.
4. `'R'` es un `char`, entre comillas simples; `"Olimpo"` es un `String`, entre comillas dobles.
5. Los `"""` abren y cierran un **bloque de texto** (desde Java 15): guarda varias líneas sin tener que escribir `\n`. Termina con un salto de línea, por eso se muestra con `print`.

### Literales de cada tipo

| Literal | Tipo | Nota |
|---|---|---|
| `3`, `-12`, `1_000` | `int` | El `_` solo separa cifras |
| `3L` | `long` | La `L` mayúscula se distingue mejor del 1 |
| `75.5`, `3.0` | `double` | Siempre con punto, nunca con coma |
| `1.5f` | `float` | Sin la `f` no compila al asignarlo a un `float` |
| `'A'`, `'\n'` | `char` | Comillas simples; `\n` es el salto de línea |
| `"Marte"`, `"""…"""` | `String` | Comillas dobles o bloque de texto |
| `true`, `false` | `boolean` | Sin comillas |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Cambiar una constante</strong><pre><code>final int MAX = 9;
MAX = 10;</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:4: error: cannot assign a value to final variable MAX
        MAX = 10;
        ^
1 error</code></pre><p><strong>Solución:</strong> Una variable <code>final</code> solo recibe valor una vez. Si el valor tiene que cambiar, no es una constante: quita <code>final</code>.</p></div>

**Compruébalo.** ¿Qué tipo deduce Java en `var distancia = 225_000_000L;`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`long`**, por la `L` del final del literal.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la constante de la puntuación por enemigo.

```java
static ___ int PUNTOS_POR_ENEMIGO = 50;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
static final int PUNTOS_POR_ENEMIGO = 50;
```

</details>

**B2.** ¿Qué tipo tiene cada variable? `var a = 7;`, `var b = 7.0;`, `var c = "7";`

<details markdown="1">
<summary>Ver solución</summary>

`a` es `int`, `b` es `double` y `c` es `String`.

</details>

**B3.** Escribe un bloque de texto con estas dos líneas y muéstralo con `print`: `GAME OVER` y `Pulsa START`.

<details markdown="1">
<summary>Ver solución</summary>

```java
String fin = """
        GAME OVER
        Pulsa START
        """;
System.out.print(fin);
```

</details>

### Estándar

**E1.** Añade la constante `static final int PUNTOS_POR_NIVEL = 1_000;` y una variable `var nivel = 4;`. Muestra los puntos necesarios para ese nivel (`PUNTOS_POR_NIVEL * nivel`).

Resultado esperado:

```text
Puntos para el nivel 4: 4000
```

**E2.** Escribe un bloque de texto con el marco de la pantalla de pausa y muéstralo:

Resultado esperado:

```text
+-------+
| PAUSA |
+-------+
```

### Reto (opcional)

Prueba a escribir `var x;` y `var y = null;`. Copia los dos errores y explica por qué `var` necesita un valor que indique el tipo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n2-1" data-grupo="l02-n2"><span>Sé escribir literales <code>long</code>, <code>float</code>, <code>char</code> y <code>String</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n2-2" data-grupo="l02-n2"><span>Sé declarar constantes con <code>final</code> y nombrarlas en mayúsculas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n2-3" data-grupo="l02-n2"><span>Sé cuándo puedo usar <code>var</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n2-4" data-grupo="l02-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/09-variables-y-tipos-primitivos/' | relative_url }}">← Variables y tipos primitivos</a>
  <a href="{{ '/java/leccion02/11-operadores-y-expresiones/' | relative_url }}">Operadores y expresiones →</a>
</div>
