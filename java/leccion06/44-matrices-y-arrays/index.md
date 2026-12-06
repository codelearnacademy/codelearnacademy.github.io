---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Matrices y la clase Arrays"
search_title: "Lección 06 · Matrices y la clase Arrays"
search_description: "Una matriz es un array de arrays: perfecta para un mapa de casillas. mapa[fila][col] da una casilla. La clase Arrays trae métodos estáticos para trabajar con arrays: toString, sort, binarySearch, fill…"
permalink: /java/leccion06/44-matrices-y-arrays/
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

# Matrices y la clase Arrays

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear y recorrer matrices (arrays de dos dimensiones).
- Usar `Arrays` para mostrar, ordenar, buscar y rellenar.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los arrays y los bucles anidados de la lección 03.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#matriz">matriz</a> es un array de arrays: perfecta para un mapa de casillas. <code>mapa[fila][col]</code> da una casilla. La clase <a href="{{ '/java/glosario/' | relative_url }}#arrays">Arrays</a> trae métodos estáticos para trabajar con arrays: <code>toString</code>, <code>sort</code>, <code>binarySearch</code>, <code>fill</code>…</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/44.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/44.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con la matriz mapa y los métodos de Arrays. En el centro, una cuadrícula de 3 filas y 4 columnas con tres casillas marcadas con enemigos, y debajo un array desordenado que Arrays.sort convierte en 600, 980, 1250 y 1430. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con la matriz mapa y los métodos de Arrays. En el centro, una cuadrícula de 3 filas y 4 columnas con tres casillas marcadas con enemigos, y debajo un array desordenado que Arrays.sort convierte en 600, 980, 1250 y 1430. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una matriz de 3 filas y 4 columnas guarda el mapa; dos bucles anidados la recorren. Después, <code>Arrays</code> ordena, busca y rellena.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>mapa[fila][col]</code> da una casilla. <code>Arrays.sort</code> ordena el array y <code>binarySearch</code> busca en un array ya ordenado.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El tamaño del mapa, 3 casillas con enemigos, el mapa completo, las puntuaciones ordenadas y un array lleno de treses.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una matriz es un array de arrays; la clase <code>Arrays</code> trae los métodos para manejarlos.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.Arrays;

public class MisionMarte {
    public static void main(String[] args) {
        int[][] mapa = {
            {0, 1, 0, 0},
            {0, 0, 2, 0},
            {1, 0, 0, 0}
        };
        System.out.println("Filas: " + mapa.length + " | columnas: " + mapa[0].length);
        int enemigos = 0;
        for (int fila = 0; fila < mapa.length; fila++) {
            for (int col = 0; col < mapa[fila].length; col++) {
                if (mapa[fila][col] > 0) {
                    enemigos++;
                }
            }
        }
        System.out.println("Casillas con enemigos: " + enemigos);
        System.out.println(Arrays.deepToString(mapa));

        int[] puntos = {980, 1430, 600, 1250};
        Arrays.sort(puntos);
        System.out.println(Arrays.toString(puntos));
        System.out.println("Posicion de 1250: " + Arrays.binarySearch(puntos, 1250));
        int[] vidas = new int[4];
        Arrays.fill(vidas, 3);
        System.out.println(Arrays.toString(vidas));
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Filas: 3 | columnas: 4
Casillas con enemigos: 3
[[0, 1, 0, 0], [0, 0, 2, 0], [1, 0, 0, 0]]
[600, 980, 1250, 1430]
Posicion de 1250: 2
[3, 3, 3, 3]
```

### Línea a línea

1. `int[][] mapa = { {...}, {...}, {...} };` crea una matriz de 3 filas. `mapa.length` es el número de filas y `mapa[0].length`, el de columnas de la primera fila.
2. Para recorrerla hacen falta **dos bucles**: uno para las filas y otro, dentro, para las columnas.
3. `Arrays.deepToString(mapa)` muestra una matriz; `Arrays.toString(puntos)`, un array normal. `println(mapa)` solo mostraría algo como `[[I@1b6d3586`.
4. `Arrays.sort(puntos)` ordena el array de menor a mayor, cambiándolo.
5. `Arrays.binarySearch` busca en un array **ya ordenado** y devuelve la posición.
6. `Arrays.fill(vidas, 3)` pone el mismo valor en todas las casillas.

### Más métodos de Arrays

| Método | Qué hace |
|---|---|
| `Arrays.copyOf(a, n)` | Copia los `n` primeros elementos en un array nuevo |
| `Arrays.equals(a, b)` | ¿Mismo contenido? (`==` solo compara si es el mismo array) |
| `Arrays.asList(...)` | Ve el array como una lista de tamaño fijo |
| `Arrays.stream(a)` | Convierte el array en un stream (nivel 6) |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Salirse de la matriz</strong><pre><code>int[][] mapa = new int[3][4];
mapa[3][0] = 1;</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
	at MisionMarte.main(MisionMarte.java:5)</code></pre><p><strong>Solución:</strong> Las filas van de 0 a 2. El primer índice es la fila y el segundo, la columna: los dos empiezan en 0.</p></div>

**Compruébalo.** ¿Qué vale `mapa[1][2]` en el ejemplo?

<details markdown="1">
<summary>Ver respuesta</summary>

**2**: fila 1 (la segunda), columna 2 (la tercera).

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para crear un mapa vacío de 5 filas y 8 columnas.

```java
int[][] mapa = new int___;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
int[][] mapa = new int[5][8];
```

</details>

**B2.** ¿Qué método de `Arrays` muestra una matriz completa?

<details markdown="1">
<summary>Ver solución</summary>

`Arrays.deepToString(mapa)`.

</details>

**B3.** Ordena el array `{"Rayo", "Astra", "Nova"}` y muéstralo.

<details markdown="1">
<summary>Ver solución</summary>

```java
String[] naves = {"Rayo", "Astra", "Nova"};
Arrays.sort(naves);
System.out.println(Arrays.toString(naves));
```

</details>

### Estándar

**E1.** Muestra el mapa del ejemplo como una cuadrícula: `.` para las casillas vacías y `E` para las que tienen enemigos.

Resultado esperado:

```text
. E . .
. . E .
E . . .
```

**E2.** Suma cada fila del mapa y muestra los totales en un array con `Arrays.toString`.

Resultado esperado:

```text
[1, 2, 1]
```

### Reto (opcional)

Crea una matriz irregular, donde cada fila tenga distinto tamaño (`new int[3][]` y después `mapa[0] = new int[2];`…), y recórrela sin salirte de ninguna fila.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n1-1" data-grupo="l06-n1"><span>Sé crear y recorrer una matriz.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n1-2" data-grupo="l06-n1"><span>Sé usar <code>Arrays.toString</code>, <code>sort</code> y <code>fill</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n1-3" data-grupo="l06-n1"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n1-4" data-grupo="l06-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion06/45-listas-e-iteradores/' | relative_url }}">Listas: ArrayList e Iterator →</a>
</div>
