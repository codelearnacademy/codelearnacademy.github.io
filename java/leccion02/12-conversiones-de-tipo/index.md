---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Conversiones de tipo"
search_title: "Lección 02 · Conversiones de tipo"
search_description: "Una conversión implícita la hace Java sola, cuando el valor cabe sin perder nada: de int a double. Una conversión explícita o cast, como (int) 75.9, la pides tú, porque se puede perder información: los decimales o, si el número no cabe, su valor."
permalink: /java/leccion02/12-conversiones-de-tipo/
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

# Conversiones de tipo

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir las conversiones implícitas de las explícitas (cast).
- Convertir textos en números con `Integer.parseInt` y `Double.parseDouble`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 y 3.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#conversion-implicita">conversión implícita</a> la hace Java sola, cuando el valor cabe sin perder nada: de <code>int</code> a <code>double</code>. Una <a href="{{ '/java/glosario/' | relative_url }}#conversion-explicita">conversión explícita</a> o <em>cast</em>, como <code>(int) 75.9</code>, la pides tú, porque se puede perder información: los decimales o, si el número no cabe, su valor.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/12.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/12.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con las conversiones. En el centro, una caja pequeña int con 3 pasa sola a una caja grande double con 3.0; una caja double con 75.9 pasa por un embudo (int) y sale 75, perdiendo el .9; y el texto &quot;12&quot; pasa por Integer.parseInt y sale el número 12. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con las conversiones. En el centro, una caja pequeña int con 3 pasa sola a una caja grande double con 3.0; una caja double con 75.9 pasa por un embudo (int) y sale 75, perdiendo el .9; y el texto &quot;12&quot; pasa por Integer.parseInt y sale el número 12. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se pasa un <code>int</code> a <code>double</code>, un <code>double</code> a <code>int</code> con <code>(int)</code>, un <code>long</code> grande a <code>int</code> y un texto a número con <code>Integer.parseInt</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>De un tipo pequeño a uno grande, Java convierte solo. Al revés hay que pedirlo con un cast y se pueden perder datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>3.0, 75 (se pierde el .9), un número negativo por desbordamiento, 65, 3, 3.5 y 13.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Ampliar es automático; reducir necesita <code>(tipo)</code> y puede perder información.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        int vidas = 3;
        double vidasDecimal = vidas;
        double combustible = 75.9;
        int litros = (int) combustible;
        long grande = 3_000_000_000L;
        int desbordado = (int) grande;
        char letra = 'A';
        int codigo = letra;
        int nivel = Integer.parseInt("12");
        System.out.println("Implicita: " + vidasDecimal);
        System.out.println("Explicita: " + litros);
        System.out.println("Desbordamiento: " + desbordado);
        System.out.println("Codigo de A: " + codigo);
        System.out.println("Division entera: " + 7 / 2);
        System.out.println("Division real: " + 7 / 2.0);
        System.out.println("Nivel siguiente: " + (nivel + 1));
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Implicita: 3.0
Explicita: 75
Desbordamiento: -1294967296
Codigo de A: 65
Division entera: 3
Division real: 3.5
Nivel siguiente: 13
```

### Línea a línea

1. `double vidasDecimal = vidas;` es una conversión **implícita**: un `int` siempre cabe en un `double`.
2. `(int) combustible` es un **cast**: corta los decimales, no redondea. 75.9 pasa a 75.
3. `(int) grande` con 3 000 000 000 da un número negativo: no cabe en un `int` y se **desborda**. El compilador no avisa.
4. Un `char` es un número por dentro: `'A'` tiene el código 65.
5. `7 / 2` da 3 porque los dos son `int`. Si uno es `double` (`7 / 2.0`), el resultado es `double`: 3.5.
6. `Integer.parseInt("12")` convierte un **texto** en un `int`. Para decimales, `Double.parseDouble("75.9")`. Para el camino contrario, `String.valueOf(12)`.

### Hacia dónde convierte Java solo

`byte` → `short` → `int` → `long` → `float` → `double`

En ese sentido la conversión es automática. En el contrario necesitas un cast y puedes perder datos. Para redondear en lugar de cortar, usa `Math.round` (nivel 7).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Guardar un double en un int sin cast</strong><pre><code>double combustible = 75.9;
int litros = combustible;</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:4: error: incompatible types: possible lossy conversion from double to int
        int litros = combustible;
                     ^
1 error</code></pre><p><strong>Solución:</strong> Java avisa de que se pueden perder datos. Si de verdad quieres quitar los decimales, pídelo: <code>int litros = (int) combustible;</code>.</p></div>

**Compruébalo.** ¿Qué pasa con `Integer.parseInt("doce")`?

<details markdown="1">
<summary>Ver respuesta</summary>

**Se detiene con `NumberFormatException: For input string: "doce"`.** El texto no representa un número. En la lección 03 aprenderás a capturar este error.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el cast para guardar los litros sin decimales.

```java
int litros = ___ 42.7;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
int litros = (int) 42.7;
```

</details>

**B2.** ¿Qué valen `9 / 2`, `9 / 2.0` y `(double) 9 / 2`?

<details markdown="1">
<summary>Ver solución</summary>

`4`, `4.5` y `4.5`. En el último, el cast convierte el 9 en `double` antes de dividir.

</details>

**B3.** Convierte el texto `"250"` en un `int`, súmale 50 y muestra el resultado.

<details markdown="1">
<summary>Ver solución</summary>

```java
int puntos = Integer.parseInt("250");
System.out.println(puntos + 50);
```

</details>

### Estándar

**E1.** Calcula la media de tres partidas con 120, 95 y 100 puntos. Muestra la media entera y la media con decimales.

Resultado esperado:

```text
Media entera: 105
Media real: 105.0
```

**E2.** Convierte `"3.75"` en `double` con `Double.parseDouble`, multiplícalo por 4 y muestra el resultado como `double` y como `int`.

Resultado esperado:

```text
Total: 15.0
Total entero: 15
```

> En el primer ejercicio, para la media real divide entre `3.0`: si divides entre `3`, la división es entera.

### Reto (opcional)

Prueba `(byte) 200` y `(char) 66`. Explica cada resultado con la tabla de rangos del nivel 1.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n4-1" data-grupo="l02-n4"><span>Sé distinguir una conversión implícita de un cast.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n4-2" data-grupo="l02-n4"><span>Sé por qué <code>7 / 2</code> da 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n4-3" data-grupo="l02-n4"><span>Sé convertir un texto en número.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n4-4" data-grupo="l02-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/11-operadores-y-expresiones/' | relative_url }}">← Operadores y expresiones</a>
  <a href="{{ '/java/leccion02/13-leer-datos-con-scanner/' | relative_url }}">Leer datos con Scanner →</a>
</div>
