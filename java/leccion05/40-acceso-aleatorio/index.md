---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Acceso aleatorio con RandomAccessFile"
search_title: "Lección 05 · Acceso aleatorio con RandomAccessFile"
search_description: "Con el acceso aleatorio saltas directamente a cualquier posición del fichero, sin leer lo anterior. Si todos los registros ocupan lo mismo (un int, 4 bytes), el registro i empieza en el byte i  4. seek(posicion) mueve el puntero y la siguiente lectura o escritura se hace ahí."
permalink: /java/leccion05/40-acceso-aleatorio/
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

# Acceso aleatorio con RandomAccessFile

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer y escribir en cualquier posición de un fichero con `RandomAccessFile` y `seek`.
- Calcular la posición de un registro de tamaño fijo.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 4.

<div class="cla-note"><strong>En una frase</strong><p>Con el <a href="{{ '/java/glosario/' | relative_url }}#acceso-aleatorio">acceso aleatorio</a> saltas directamente a cualquier posición del fichero, sin leer lo anterior. Si todos los registros ocupan lo mismo (un <code>int</code>, 4 bytes), el registro <code>i</code> empieza en el byte <code>i * 4</code>. <code>seek(posicion)</code> mueve el puntero y la siguiente lectura o escritura se hace ahí.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/40.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/40.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con RandomAccessFile y seek. En el centro, cuatro casillas de 4 bytes con 1250, 980, 1430 y 600 y sus posiciones en bytes 0, 4, 8 y 12; un puntero salta con seek(8) a la tercera casilla para leer 1430 y con seek(4) a la segunda, que cambia a 2000. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con RandomAccessFile y seek. En el centro, cuatro casillas de 4 bytes con 1250, 980, 1430 y 600 y sus posiciones en bytes 0, 4, 8 y 12; un puntero salta con seek(8) a la tercera casilla para leer 1430 y con seek(4) a la segunda, que cambia a 2000. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>RandomAccessFile</code> guarda cuatro puntuaciones; <code>seek</code> salta a una posición para leerla o cambiarla.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada registro ocupa 4 bytes, así que el registro 2 empieza en el byte 8. No hace falta leer los anteriores.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Cuatro registros, el registro 2 (1430) y la tabla con el registro 1 cambiado a 2000.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Acceso aleatorio: vas directo al registro que quieres, como en una tabla.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.io.IOException;
import java.io.RandomAccessFile;

public class MisionMarte {
    static final int TAM_REGISTRO = Integer.BYTES;

    public static void main(String[] args) throws IOException {
        try (RandomAccessFile tabla = new RandomAccessFile("puntos.dat", "rw")) {
            tabla.setLength(0);
            int[] puntos = {1250, 980, 1430, 600};
            for (int p : puntos) {
                tabla.writeInt(p);
            }
            System.out.println("Registros: " + tabla.length() / TAM_REGISTRO);

            tabla.seek(2L * TAM_REGISTRO);
            System.out.println("Registro 2: " + tabla.readInt());

            tabla.seek(1L * TAM_REGISTRO);
            tabla.writeInt(2000);

            tabla.seek(0);
            for (int i = 0; i < puntos.length; i++) {
                System.out.println("Posicion " + i + ": " + tabla.readInt());
            }
        }
    }
}
```

Guarda el código en `MisionMarte.java`, en una carpeta vacía, y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Registros: 4
Registro 2: 1430
Posicion 0: 1250
Posicion 1: 2000
Posicion 2: 1430
Posicion 3: 600
```

### Línea a línea

1. `new RandomAccessFile("puntos.dat", "rw")` abre el fichero para leer y escribir (`"r"` sería solo lectura). Si no existe, lo crea.
2. `setLength(0)` vacía el fichero para que cada ejecución empiece de cero.
3. `TAM_REGISTRO` vale `Integer.BYTES`, es decir, 4. Con registros de tamaño fijo, el número de registros es `length() / TAM_REGISTRO`.
4. `seek(2L * TAM_REGISTRO)` coloca el puntero en el byte 8, donde empieza el registro 2. `readInt()` lee ahí y avanza 4 bytes.
5. `seek(1L * TAM_REGISTRO)` y `writeInt(2000)` **sobrescriben** el registro 1 sin tocar los demás.
6. Así funcionan por dentro muchas bases de datos: registros de tamaño fijo y saltos directos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Leer más allá del final</strong><pre><code>t.writeInt(5);
t.seek(8);
System.out.println(t.readInt());</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.io.EOFException
	at java.base/java.io.RandomAccessFile.readFully(RandomAccessFile.java:500)
	...</code></pre><p><strong>Solución:</strong> El fichero solo tiene 4 bytes y el puntero está en el 8. Comprueba antes que <code>posicion + 4 &lt;= length()</code>.</p></div>

**Compruébalo.** ¿En qué byte empieza el registro 3 si cada registro ocupa 4 bytes?

<details markdown="1">
<summary>Ver respuesta</summary>

**En el 12**: 3 × 4.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para saltar al registro 3.

```java
tabla.___(3L * TAM_REGISTRO);
```

<details markdown="1">
<summary>Ver solución</summary>

```java
tabla.seek(3L * TAM_REGISTRO);
```

</details>

**B2.** ¿Qué modo abre el fichero solo para leer?

<details markdown="1">
<summary>Ver solución</summary>

`"r"`.

</details>

**B3.** Escribe la expresión que calcula cuántos registros tiene el fichero.

<details markdown="1">
<summary>Ver solución</summary>

tabla.length() / TAM_REGISTRO

</details>

### Estándar

**E1.** Añade un quinto registro, 750, al final del fichero (usa `seek(tabla.length())`) y muestra cuántos registros hay.

Resultado esperado:

```text
Registros: 5
```

**E2.** Escribe un método `static int leerRegistro(RandomAccessFile t, int i)` que devuelva el registro `i` o lance `IllegalArgumentException` si no existe. Prueba con 2 y con 9.

Resultado esperado:

```text
1430
registro no valido: 9
```

### Reto (opcional)

Guarda registros de piloto de tamaño fijo: el nombre en 10 caracteres (rellena con espacios y usa `writeChars`) y los puntos en un `int`. Calcula el tamaño de cada registro y lee el tercero directamente.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n5-1" data-grupo="l05-n5"><span>Sé abrir un <code>RandomAccessFile</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n5-2" data-grupo="l05-n5"><span>Sé calcular la posición de un registro.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n5-3" data-grupo="l05-n5"><span>Sé leer y modificar un registro con <code>seek</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n5-4" data-grupo="l05-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/39-ficheros-binarios/' | relative_url }}">← Ficheros binarios</a>
  <a href="{{ '/java/leccion05/41-serializar-objetos/' | relative_url }}">Guardar objetos: serialización →</a>
</div>
