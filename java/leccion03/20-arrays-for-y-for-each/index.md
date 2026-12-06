---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Arrays, for y for-each"
search_title: "Lección 03 · Arrays, for y for-each"
search_description: "Un array guarda varios valores del mismo tipo en posiciones numeradas desde 0. puntuaciones[0] es el primero y puntuaciones.length, cuántos hay. El for recorre las posiciones; el for-each da directamente cada valor."
permalink: /java/leccion03/20-arrays-for-y-for-each/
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

# Arrays, for y for-each

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear un array y acceder a sus posiciones.
- Recorrerlo con un `for` con índice y con un `for-each`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 y 3.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#array">array</a> guarda varios valores del mismo tipo en posiciones numeradas desde 0. <code>puntuaciones[0]</code> es el primero y <code>puntuaciones.length</code>, cuántos hay. El <code>for</code> recorre las posiciones; el <a href="{{ '/java/glosario/' | relative_url }}#for-each">for-each</a> da directamente cada valor.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/20.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/20.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con el array y los dos bucles. En el centro, cuatro casillas con los índices 0 a 3 y los valores 120, 340, 90 y 510; un for con i recorre los índices y un for-each entrega cada valor a un acumulador total y a un marcador mejor. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con el array y los dos bucles. En el centro, cuatro casillas con los índices 0 a 3 y los valores 120, 340, 90 y 510; un for con i recorre los índices y un for-each entrega cada valor a un acumulador total y a un marcador mejor. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un array con 4 puntuaciones, un <code>for</code> con índice para mostrarlas y un <code>for-each</code> para sumar y buscar la mejor.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El array guarda los valores en posiciones de 0 a 3. El <code>for</code> usa la posición; el <code>for-each</code> da cada valor directamente.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las 4 partidas, el total (1060) y la mejor (510).</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un array guarda varios valores del mismo tipo; los bucles los recorren.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        int[] puntuaciones = {120, 340, 90, 510};
        System.out.println("Partidas: " + puntuaciones.length);

        for (int i = 0; i < puntuaciones.length; i++) {
            System.out.println("Partida " + (i + 1) + ": " + puntuaciones[i]);
        }

        int total = 0;
        int mejor = puntuaciones[0];
        for (int p : puntuaciones) {
            total += p;
            if (p > mejor) {
                mejor = p;
            }
        }
        System.out.println("Total: " + total);
        System.out.println("Mejor: " + mejor);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Partidas: 4
Partida 1: 120
Partida 2: 340
Partida 3: 90
Partida 4: 510
Total: 1060
Mejor: 510
```

### Línea a línea

1. `int[] puntuaciones = {120, 340, 90, 510};` crea un array de 4 enteros. También se puede crear vacío: `new int[4]` (todo a 0).
2. `puntuaciones.length` vale 4. Las posiciones van de **0** a **3**.
3. `for (int i = 0; i < puntuaciones.length; i++)` tiene tres partes: inicio, condición y paso. `i` recorre 0, 1, 2 y 3.
4. `(i + 1)` solo sirve para mostrar «Partida 1» en lugar de «Partida 0».
5. `for (int p : puntuaciones)` se lee «para cada `p` de `puntuaciones`». Es más corto, pero no da la posición ni permite cambiar el array.
6. `mejor` empieza con el primer valor y se actualiza cada vez que aparece uno mayor.

### ¿for o for-each?

| Necesito… | Uso |
|---|---|
| Solo leer cada valor | `for-each` |
| La posición, o recorrer solo una parte | `for` con índice |
| Cambiar los valores del array | `for` con índice: `puntuaciones[i] = 0;` |

Las matrices (arrays de dos dimensiones) y la clase `Arrays` se ven en la lección 06.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Salirse del array</strong><pre><code>for (int i = 0; i &lt;= p.length; i++) {
    System.out.println(p[i]);
}</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4
	at MisionMarte.main(MisionMarte.java:5)</code></pre><p><strong>Solución:</strong> Con <code>&lt;=</code>, <code>i</code> llega a 4, y la última posición es 3. Usa <code>i &lt; p.length</code>.</p></div>

**Compruébalo.** ¿Qué vale `puntuaciones[2]`?

<details markdown="1">
<summary>Ver respuesta</summary>

**90**: la tercera casilla, porque se empieza a contar en 0.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el `for-each`.

```java
for (int p ___ puntuaciones) {
    System.out.println(p);
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
for (int p : puntuaciones) {
    System.out.println(p);
}
```

</details>

**B2.** Crea un array `String[] pilotos` con Rayo, Cometa y Nova, y muestra el último usando `length`.

<details markdown="1">
<summary>Ver solución</summary>

```java
String[] pilotos = {"Rayo", "Cometa", "Nova"};
System.out.println(pilotos[pilotos.length - 1]);
```

</details>

**B3.** Con un `for` con índice, pon a 0 todas las puntuaciones del array.

<details markdown="1">
<summary>Ver solución</summary>

```java
for (int i = 0; i < puntuaciones.length; i++) {
    puntuaciones[i] = 0;
}
```

</details>

### Estándar

**E1.** Con el array del ejemplo, muestra la peor puntuación y la media con decimales.

Resultado esperado:

```text
Peor: 90
Media: 265.0
```

**E2.** Cuenta cuántas partidas superan los 200 puntos y muéstralas con su posición.

Resultado esperado:

```text
Partida 2: 340
Partida 4: 510
Superan 200: 2
```

> Para la media con decimales, divide entre `(double) puntuaciones.length` o multiplica por `1.0` (lección 02).

### Reto (opcional)

Recorre el array al revés con un `for` (desde la última posición hasta la 0) y crea otro array con los valores invertidos.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n4-1" data-grupo="l03-n4"><span>Sé crear un array y usar <code>length</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n4-2" data-grupo="l03-n4"><span>Sé recorrerlo con <code>for</code> y con <code>for-each</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n4-3" data-grupo="l03-n4"><span>Sé por qué las posiciones empiezan en 0.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n4-4" data-grupo="l03-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/19-repetir-con-while-y-do-while/' | relative_url }}">← Repetir con while y do-while</a>
  <a href="{{ '/java/leccion03/21-break-continue-y-bucles-anidados/' | relative_url }}">break, continue y bucles anidados →</a>
</div>
