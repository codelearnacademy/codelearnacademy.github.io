---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Leer y escribir línea a línea"
search_title: "Lección 05 · Leer y escribir línea a línea"
search_description: "Con ficheros grandes no conviene cargarlo todo de golpe. Un BufferedReader lee línea a línea: es un acceso secuencial, del principio al final. Cada línea se puede partir con split en sus campos. try-with-resources cierra los ficheros aunque haya errores."
permalink: /java/leccion05/38-leer-y-escribir-linea-a-linea/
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

# Leer y escribir línea a línea

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir con `BufferedWriter` y leer con `BufferedReader` dentro de un `try-with-resources`.
- Procesar cada línea: partirla con `split` y convertir sus datos.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 2 y los bucles `while` de la lección 03.

<div class="cla-note"><strong>En una frase</strong><p>Con ficheros grandes no conviene cargarlo todo de golpe. Un <code>BufferedReader</code> lee <strong>línea a línea</strong>: es un <a href="{{ '/java/glosario/' | relative_url }}#acceso-secuencial">acceso secuencial</a>, del principio al final. Cada línea se puede partir con <code>split</code> en sus campos. <code>try-with-resources</code> cierra los ficheros aunque haya errores.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/38.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/38.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con BufferedWriter y BufferedReader. En el centro, el fichero records.txt con tres líneas; una cinta lleva cada línea a la función split, que la corta en nombre y puntos, y un acumulador suma 1250, 980 y 1430. A la derecha, la tabla y el total 3660." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con BufferedWriter y BufferedReader. En el centro, el fichero records.txt con tres líneas; una cinta lleva cada línea a la función split, que la corta en nombre y puntos, y un acumulador suma 1250, 980 y 1430. A la derecha, la tabla y el total 3660.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>BufferedWriter</code> escribe tres récords y un <code>BufferedReader</code> los lee de uno en uno, en un bucle.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada línea se parte con <code>split(";")</code> en nombre y puntos. <code>try-with-resources</code> cierra los ficheros solo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La tabla de récords alineada y el total de puntos: 3660.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Línea a línea: lees, partes y procesas sin cargar todo el fichero en memoria.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class MisionMarte {
    public static void main(String[] args) {
        Path records = Path.of("records.txt");
        try (BufferedWriter out = Files.newBufferedWriter(records)) {
            out.write("Rayo;1250");
            out.newLine();
            out.write("Cometa;980");
            out.newLine();
            out.write("Nova;1430");
            out.newLine();
        } catch (IOException e) {
            System.out.println("No se pudo escribir: " + e.getMessage());
        }

        int total = 0;
        try (BufferedReader in = Files.newBufferedReader(records)) {
            String linea;
            while ((linea = in.readLine()) != null) {
                String[] partes = linea.split(";");
                int puntos = Integer.parseInt(partes[1]);
                total += puntos;
                System.out.printf("%-8s %5d%n", partes[0], puntos);
            }
        } catch (IOException e) {
            System.out.println("No se pudo leer: " + e.getMessage());
        }
        System.out.println("Total: " + total);
    }
}
```

Guarda el código en `MisionMarte.java`, en una carpeta vacía, y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Rayo      1250
Cometa     980
Nova      1430
Total: 3660
```

### Línea a línea

1. `Files.newBufferedWriter(records)` abre el fichero para escribir (lo crea o lo vacía). `newLine()` escribe el salto de línea del sistema.
2. Los dos `try (...)` son **try-with-resources**: el fichero se cierra al salir del bloque. Si no se cierra, lo escrito puede no llegar al disco.
3. `while ((linea = in.readLine()) != null)` lee una línea en cada vuelta; `readLine()` devuelve `null` al llegar al final.
4. `linea.split(";")` parte `"Rayo;1250"` en un array: `partes[0]` es `"Rayo"` y `partes[1]`, `"1250"`.
5. Los puntos se convierten con `Integer.parseInt` para poder sumarlos.
6. Este formato, un registro por línea con campos separados por `;`, es casi un CSV. En la lección 06 lo verás junto a JSON y XML.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Leer un fichero que no existe</strong><pre><code>Files.newBufferedReader(Path.of("no-existe.txt"))</code></pre><p>Resultado:</p><pre><code>No se pudo leer: java.nio.file.NoSuchFileException: no-existe.txt</code></pre><p><strong>Solución:</strong> El <code>catch</code> ha atendido el error y el programa sigue. Comprueba el nombre y la carpeta desde la que ejecutas, o comprueba antes con <code>Files.exists</code>.</p></div>

**Compruébalo.** ¿Qué devuelve `readLine()` cuando ya no quedan líneas?

<details markdown="1">
<summary>Ver respuesta</summary>

**`null`.** Por eso el bucle compara con `null` para terminar.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la condición del bucle de lectura.

```java
while ((linea = in.readLine()) ___ null) {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
while ((linea = in.readLine()) != null) {
```

</details>

**B2.** ¿Qué devuelve `"Nova;1430;3".split(";")`?

<details markdown="1">
<summary>Ver solución</summary>

Un array de 3 textos: `"Nova"`, `"1430"` y `"3"`.

</details>

**B3.** Escribe con el `BufferedWriter` un cuarto récord, `Astra;1100`.

<details markdown="1">
<summary>Ver solución</summary>

```java
out.write("Astra;1100");
out.newLine();
```

</details>

### Estándar

**E1.** Lee `records.txt` y muestra solo los pilotos con más de 1000 puntos.

Resultado esperado:

```text
Rayo
Nova
```

**E2.** Cuenta las líneas del fichero y calcula la media de puntos con dos decimales.

Resultado esperado:

```text
Records: 3
Media: 1220.00
```

> En un equipo en español, la media sale como `1220,00`.

### Reto (opcional)

Añade a cada línea un tercer campo con el nivel alcanzado y haz que el programa ignore, con un aviso en `System.err`, las líneas que no tengan 3 campos o cuyo número no se pueda convertir.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n3-1" data-grupo="l05-n3"><span>Sé escribir con <code>BufferedWriter</code> y leer con <code>BufferedReader</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n3-2" data-grupo="l05-n3"><span>Sé por qué hay que cerrar los ficheros.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n3-3" data-grupo="l05-n3"><span>Sé partir una línea con <code>split</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n3-4" data-grupo="l05-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/37-ficheros-con-path-y-files/' | relative_url }}">← Ficheros de texto con Path y Files</a>
  <a href="{{ '/java/leccion05/39-ficheros-binarios/' | relative_url }}">Ficheros binarios →</a>
</div>
