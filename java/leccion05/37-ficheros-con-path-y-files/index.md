---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Ficheros de texto con Path y Files"
search_title: "Lección 05 · Ficheros de texto con Path y Files"
search_description: "Un fichero guarda datos en el disco para que no se pierdan al cerrar el programa. En Java moderno, una ruta se representa con Path y la clase Files trae métodos para crear, escribir, leer y borrar. Las operaciones con ficheros pueden lanzar IOException, una excepción comprobada."
permalink: /java/leccion05/37-ficheros-con-path-y-files/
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

# Ficheros de texto con Path y Files

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear rutas con `Path` y carpetas con `Files.createDirectories`.
- Escribir y leer un fichero de texto completo con `Files`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1 y las excepciones de la lección 03.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#fichero">fichero</a> guarda datos en el disco para que no se pierdan al cerrar el programa. En Java moderno, una <a href="{{ '/java/glosario/' | relative_url }}#path">ruta</a> se representa con <code>Path</code> y la clase <code>Files</code> trae métodos para crear, escribir, leer y borrar. Las operaciones con ficheros pueden lanzar <code>IOException</code>, una excepción comprobada.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/37.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/37.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con Path y Files. En el centro, la carpeta partidas con el fichero piloto.txt; una flecha writeString lleva tres líneas al fichero y otra flecha readAllLines las devuelve como una lista de tres elementos. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con Path y Files. En el centro, la carpeta partidas con el fichero piloto.txt; una flecha writeString lleva tres líneas al fichero y otra flecha readAllLines las devuelve como una lista de tres elementos. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>Files.writeString</code> crea un fichero con tres líneas y <code>Files.readAllLines</code> las lee.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>Path</code> es la ruta del fichero. Los datos quedan guardados en el disco aunque el programa termine.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Que el fichero existe, su ruta y sus tres líneas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Con <code>Path</code> y <code>Files</code> guardas y recuperas texto en una o dos líneas de código.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class MisionMarte {
    public static void main(String[] args) throws IOException {
        Path carpeta = Path.of("partidas");
        Files.createDirectories(carpeta);
        Path fichero = carpeta.resolve("piloto.txt");

        Files.writeString(fichero, "Rayo\n3 vidas\n1250 puntos\n");
        System.out.println("Existe: " + Files.exists(fichero));
        System.out.println("Ruta: " + fichero);

        List<String> lineas = Files.readAllLines(fichero);
        System.out.println("Lineas: " + lineas.size());
        for (String linea : lineas) {
            System.out.println("> " + linea);
        }
    }
}
```

Guarda el código en `MisionMarte.java`, en una carpeta vacía, y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Existe: true
Ruta: partidas/piloto.txt
Lineas: 3
> Rayo
> 3 vidas
> 1250 puntos
```

En Windows la ruta se muestra como `partidas\piloto.txt`.

### Línea a línea

1. `Path.of("partidas")` representa una ruta **relativa**: se busca a partir de la carpeta desde la que ejecutas el programa.
2. `Files.createDirectories(carpeta)` crea la carpeta (y las intermedias) si no existe. Si ya existe, no hace nada.
3. `carpeta.resolve("piloto.txt")` une la carpeta y el nombre del fichero, con el separador correcto para cada sistema.
4. `Files.writeString` crea el fichero, o lo **sobrescribe** si ya existía, con el texto indicado.
5. `Files.readAllLines` devuelve todas las líneas en una `List<String>`. Las listas se ven a fondo en la lección 06; aquí basta con `size()` y el `for-each`.
6. `main` declara `throws IOException` para no tener que capturarla. En un programa de verdad, la capturarías para mostrar un mensaje claro.

### Métodos útiles de Files

| Método | Qué hace |
|---|---|
| `Files.exists(ruta)` | ¿Existe? |
| `Files.writeString(ruta, texto)` | Escribe (sobrescribe) |
| `Files.writeString(ruta, texto, StandardOpenOption.CREATE, StandardOpenOption.APPEND)` | Añade al final |
| `Files.readString(ruta)` | Lee todo el texto |
| `Files.readAllLines(ruta)` | Lee todas las líneas en una lista |
| `Files.size(ruta)` | Tamaño en bytes |
| `Files.deleteIfExists(ruta)` | Borra si existe |
| `Files.list(carpeta)` | Contenido de una carpeta |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: No tratar la IOException</strong><pre><code>Files.writeString(Path.of("a.txt"), "Rayo");   // main sin throws</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:4: error: unreported exception IOException; must be caught or declared to be thrown
        Files.writeString(Path.of("a.txt"), "Rayo");
                         ^
1 error</code></pre><p><strong>Solución:</strong> <code>IOException</code> es comprobada (lección 03). Añade <code>throws IOException</code> a <code>main</code> o rodea la llamada con <code>try</code> y <code>catch (IOException e)</code>.</p></div>

**Compruébalo.** Si ejecutas el programa dos veces, ¿cuántas líneas tiene el fichero?

<details markdown="1">
<summary>Ver respuesta</summary>

**3.** `writeString` sobrescribe el fichero cada vez. Para añadir, usa `StandardOpenOption.APPEND`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para comprobar si el fichero existe.

```java
boolean hay = Files.___(fichero);
```

<details markdown="1">
<summary>Ver solución</summary>

```java
boolean hay = Files.exists(fichero);
```

</details>

**B2.** ¿Qué excepción comprobada pueden lanzar los métodos de `Files`?

<details markdown="1">
<summary>Ver solución</summary>

**`IOException`**.

</details>

**B3.** Lee el fichero completo en un solo `String` con `Files.readString` y muéstralo.

<details markdown="1">
<summary>Ver solución</summary>

```java
String contenido = Files.readString(fichero);
System.out.print(contenido);
```

</details>

### Estándar

**E1.** Añade al fichero la línea `Nivel 4` sin borrar lo anterior, y muestra cuántas líneas tiene ahora.

Resultado esperado:

```text
Lineas: 4
```

**E2.** Muestra el tamaño del fichero en bytes con `Files.size` antes y después de añadir la línea del ejercicio anterior.

Resultado esperado:

```text
Antes: 25 bytes
Despues: 33 bytes
```

> Los bytes del segundo ejercicio son los de Linux y macOS, donde cada salto de línea ocupa 1 byte. En Windows, si escribes `System.lineSeparator()`, cada salto ocupa 2.

### Reto (opcional)

Captura la `IOException` en lugar de declararla y, si falla, muestra el mensaje por `System.err`. Provócala intentando escribir en una carpeta que no existe sin crearla antes.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n2-1" data-grupo="l05-n2"><span>Sé crear rutas con <code>Path</code> y carpetas con <code>Files</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n2-2" data-grupo="l05-n2"><span>Sé escribir y leer un fichero de texto completo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n2-3" data-grupo="l05-n2"><span>Sé tratar la <code>IOException</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n2-4" data-grupo="l05-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/36-consola-con-formato/' | relative_url }}">← La consola con formato: printf</a>
  <a href="{{ '/java/leccion05/38-leer-y-escribir-linea-a-linea/' | relative_url }}">Leer y escribir línea a línea →</a>
</div>
