---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Ficheros binarios"
search_title: "Lección 05 · Ficheros binarios"
search_description: "Un fichero binario guarda los datos tal como están en memoria, en bytes, no como texto: un int ocupa siempre 4 bytes. Es más compacto y rápido, pero no se puede leer con un editor. Con DataOutputStream escribes y con DataInputStream lees, en el mismo orden."
permalink: /java/leccion05/39-ficheros-binarios/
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

# Ficheros binarios

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Guardar y leer datos primitivos en binario con `DataOutputStream` y `DataInputStream`.
- Distinguir un fichero de texto de uno binario.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 3.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#fichero-binario">fichero binario</a> guarda los datos tal como están en memoria, en bytes, no como texto: un <code>int</code> ocupa siempre 4 bytes. Es más compacto y rápido, pero no se puede leer con un editor. Con <code>DataOutputStream</code> escribes y con <code>DataInputStream</code> lees, <strong>en el mismo orden</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/39.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/39.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con DataOutputStream y DataInputStream. En el centro, una tira de 19 casillas de bytes de colores: 6 para el texto Rayo, 4 para el int 3, 8 para el long 1250 y 1 para el boolean; debajo, las flechas de escritura y de lectura en el mismo orden. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con DataOutputStream y DataInputStream. En el centro, una tira de 19 casillas de bytes de colores: 6 para el texto Rayo, 4 para el int 3, 8 para el long 1250 y 1 para el boolean; debajo, las flechas de escritura y de lectura en el mismo orden. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>DataOutputStream</code> guarda el nombre, las vidas, los puntos y el escudo en binario; un <code>DataInputStream</code> los lee.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada dato se guarda en bytes, no como texto: un <code>int</code> ocupa 4 y un <code>long</code>, 8. Se lee en el mismo orden en que se escribió.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El tamaño del fichero (19 bytes) y la partida recuperada.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> En binario, el orden de lectura debe ser el mismo que el de escritura.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class MisionMarte {
    public static void main(String[] args) throws IOException {
        Path partida = Path.of("partida.dat");
        try (DataOutputStream out = new DataOutputStream(
                new BufferedOutputStream(Files.newOutputStream(partida)))) {
            out.writeUTF("Rayo");
            out.writeInt(3);
            out.writeLong(1250L);
            out.writeBoolean(true);
        }
        System.out.println("Bytes en el fichero: " + Files.size(partida));

        try (DataInputStream in = new DataInputStream(
                new BufferedInputStream(Files.newInputStream(partida)))) {
            String piloto = in.readUTF();
            int vidas = in.readInt();
            long puntos = in.readLong();
            boolean escudo = in.readBoolean();
            System.out.println(piloto + " | vidas: " + vidas + " | puntos: " + puntos + " | escudo: " + escudo);
        }
    }
}
```

Guarda el código en `MisionMarte.java`, en una carpeta vacía, y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Bytes en el fichero: 19
Rayo | vidas: 3 | puntos: 1250 | escudo: true
```

### Línea a línea

1. Los flujos se encadenan: `Files.newOutputStream` escribe bytes, `BufferedOutputStream` los agrupa para ir más rápido y `DataOutputStream` sabe convertir tipos de Java en bytes.
2. `writeUTF("Rayo")` ocupa 6 bytes: 2 con la longitud y 4 con las letras. `writeInt` ocupa 4, `writeLong` 8 y `writeBoolean` 1. Total: 19.
3. Para leer, `readUTF`, `readInt`, `readLong` y `readBoolean`, **en el mismo orden** que al escribir.
4. El fichero no tiene separadores: el programa que lee tiene que conocer exactamente su estructura.
5. Si abres `partida.dat` con un editor de texto, verás caracteres extraños: no es texto.

### Texto o binario

| | Fichero de texto | Fichero binario |
|---|---|---|
| Se lee con un editor | Sí | No |
| Tamaño de 1 250 000 | 7 bytes (un carácter por cifra) | 4 bytes (`int`) |
| Clases | `BufferedReader`, `BufferedWriter`, `Files.readString` | `DataInputStream`, `DataOutputStream`, `RandomAccessFile` |
| Cuándo | Configuración, registros, intercambio con otros programas | Datos numéricos, rapidez, tamaño fijo |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Leer en otro orden</strong><pre><code>int vidas = in.readInt();   // el fichero empieza por writeUTF</code></pre><p>Resultado:</p><pre><code>vidas: 283233</code></pre><p><strong>Solución:</strong> No da error, pero el valor no tiene sentido: se han interpretado como <code>int</code> los primeros 4 bytes del texto <code>Rayo</code>. Lee siempre en el mismo orden en que escribiste.</p></div>

**Compruébalo.** ¿Cuántos bytes ocupa un fichero con `writeInt(5)` y `writeInt(7)`?

<details markdown="1">
<summary>Ver respuesta</summary>

**8**: 4 bytes por cada `int`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la lectura del `long`.

```java
long puntos = in.___();
```

<details markdown="1">
<summary>Ver solución</summary>

```java
long puntos = in.readLong();
```

</details>

**B2.** ¿Cuántos bytes ocupa un `double` escrito con `writeDouble`?

<details markdown="1">
<summary>Ver solución</summary>

**8** bytes.

</details>

**B3.** Añade a la partida el combustible como `double` (75.5): escríbelo después del escudo y léelo también.

<details markdown="1">
<summary>Ver solución</summary>

```java
out.writeDouble(75.5);
// y al leer, después de readBoolean():
double combustible = in.readDouble();
```

</details>

### Estándar

**E1.** Guarda en binario un array con las vidas de 5 naves (3, 2, 5, 1, 4): primero cuántas hay y después cada una. Léelo y muestra el total.

Resultado esperado:

```text
Bytes: 24
Total de vidas: 15
```

**E2.** Guarda la misma partida en texto (`Rayo;3;1250;true`) y compara el tamaño de los dos ficheros.

Resultado esperado:

```text
Texto: 17 bytes
Binario: 19 bytes
```

> En el segundo ejercicio el texto ocupa menos porque los números son pequeños y `writeUTF` añade 2 bytes. Con números grandes, el binario gana. El texto se ha escrito con un salto de línea final de 1 byte.

### Reto (opcional)

Lee el fichero binario hasta el final sin saber cuántos números tiene: captura `EOFException`, que salta al intentar leer más allá del final.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n4-1" data-grupo="l05-n4"><span>Sé escribir y leer tipos primitivos en binario.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n4-2" data-grupo="l05-n4"><span>Sé por qué hay que leer en el mismo orden.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n4-3" data-grupo="l05-n4"><span>Sé distinguir texto de binario.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n4-4" data-grupo="l05-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/38-leer-y-escribir-linea-a-linea/' | relative_url }}">← Leer y escribir línea a línea</a>
  <a href="{{ '/java/leccion05/40-acceso-aleatorio/' | relative_url }}">Acceso aleatorio con RandomAccessFile →</a>
</div>
