---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "La consola con formato: printf"
search_title: "Lección 05 · La consola con formato: printf"
search_description: "La consola tiene tres flujos estándar: System.in (teclado), System.out (salida) y System.err (errores). Con printf escribes un texto con huecos que se rellenan con datos y un formato: %d para enteros, %.2f para decimales con 2 cifras o %-8s para un texto alineado en 8 caracteres."
permalink: /java/leccion05/36-consola-con-formato/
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

# La consola con formato: printf

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Mostrar datos con formato usando `printf` y `String.format`.
- Distinguir la salida estándar (`System.out`) de la de errores (`System.err`).

## Punto de partida
{: #punto-de-partida }

**Necesitas:** La lección 02: variables, `String` y `Scanner`.

<div class="cla-note"><strong>En una frase</strong><p>La consola tiene tres <a href="{{ '/java/glosario/' | relative_url }}#flujo">flujos estándar</a>: <code>System.in</code> (teclado), <code>System.out</code> (salida) y <code>System.err</code> (errores). Con <code>printf</code> escribes un texto con huecos que se rellenan con datos y un <a href="{{ '/java/glosario/' | relative_url }}#especificador-de-formato">formato</a>: <code>%d</code> para enteros, <code>%.2f</code> para decimales con 2 cifras o <code>%-8s</code> para un texto alineado en 8 caracteres.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/36.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/36.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con printf. En el centro, la plantilla Puntos: %06d recibe 1250 y sale 001250; Combustible %.2f recibe 75.4567 y sale 75.46; y una tabla con %-8s y %8s alinea Rayo a la izquierda y 1250 a la derecha. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con printf. En el centro, la plantilla Puntos: %06d recibe 1250 y sale 001250; Combustible %.2f recibe 75.4567 y sale 75.46; y una tabla con %-8s y %8s alinea Rayo a la izquierda y 1250 a la derecha. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>printf</code> y <code>String.format</code> escriben datos con huecos: <code>%s</code> para textos, <code>%d</code> para enteros y <code>%.2f</code> para decimales.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada hueco se rellena con el valor que le corresponde, en orden. El número y el signo <code>-</code> indican el ancho y la alineación.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los puntos con 6 cifras, el combustible con 2 decimales y una tabla alineada. El aviso va a la salida de errores.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Con <code>printf</code> decides cómo se ve cada dato: ancho, decimales y alineación.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        String piloto = "Rayo";
        int puntos = 1250;
        double combustible = 75.4567;
        System.out.printf("Piloto: %s%n", piloto);
        System.out.printf("Puntos: %06d%n", puntos);
        System.out.printf("Combustible: %.2f litros%n", combustible);
        System.out.printf("|%-8s|%8s|%n", "Rayo", "1250");
        String linea = String.format("%s tiene %d puntos", piloto, puntos);
        System.out.println(linea);
        System.err.println("Aviso: escudo al 10 %");
    }
}
```

Guarda el código en `MisionMarte.java`, en una carpeta vacía, y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Piloto: Rayo
Puntos: 001250
Combustible: 75.46 litros
|Rayo    |    1250|
Rayo tiene 1250 puntos
Aviso: escudo al 10 %
```

En un equipo configurado en español, `%.2f` escribe coma: `75,46`. El formato sigue el idioma del sistema. La última línea va a la salida de errores; en el IDE suele verse en rojo.

### Línea a línea

1. `%s` se sustituye por un texto y `%n` es un salto de línea (vale para cualquier sistema).
2. `%06d` escribe un entero con 6 cifras, rellenando con ceros: `001250`.
3. `%.2f` escribe un decimal **redondeado** a 2 cifras: 75.4567 pasa a 75.46.
4. `%-8s` ocupa 8 caracteres alineando a la izquierda; `%8s`, a la derecha. Así se hacen tablas.
5. `String.format` usa los mismos huecos, pero **devuelve** el texto en lugar de mostrarlo.
6. `System.err` es la salida de errores: se separa de la normal, por ejemplo para guardar solo los avisos en un fichero.

### Especificadores de formato más usados

| Hueco | Para | Ejemplo | Resultado |
|---|---|---|---|
| `%d` | Entero | `printf("%d", 42)` | `42` |
| `%5d` / `%05d` | Entero con ancho | `printf("%05d", 42)` | `00042` |
| `%.2f` | Decimal | `printf("%.2f", 3.14159)` | `3.14` |
| `%s` / `%-10s` | Texto | `printf("%-6s|", "Rayo")` | `Rayo  \|` |
| `%b` | `boolean` | `printf("%b", true)` | `true` |
| `%n` | Salto de línea | | |
| `%%` | El símbolo % | `printf("10 %%")` | `10 %` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un hueco que no coincide con el tipo</strong><pre><code>System.out.printf("Combustible: %d%n", 75.5);</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.util.IllegalFormatConversionException: d != java.lang.Double
	...
	at MisionMarte.main(MisionMarte.java:4)</code></pre><p><strong>Solución:</strong> <code>%d</code> es para enteros y <code>75.5</code> es un <code>double</code>. Usa <code>%.1f</code> o <code>%f</code>. El error salta al ejecutar, no al compilar.</p></div>

**Compruébalo.** ¿Qué muestra `System.out.printf("%04d|%-5s|%n", 7, "Nova");`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`0007|Nova |`**: el 7 con 4 cifras y Nova en 5 caracteres, alineada a la izquierda.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para mostrar los puntos con 8 cifras.

```java
System.out.printf("Puntos: ___%n", puntos);
```

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.printf("Puntos: %08d%n", puntos);
```

</details>

**B2.** ¿Qué hueco usarías para un decimal con una sola cifra decimal?

<details markdown="1">
<summary>Ver solución</summary>

`%.1f`.

</details>

**B3.** Guarda en un `String` el texto `Nivel 3 de 9` con `String.format`, usando dos variables.

<details markdown="1">
<summary>Ver solución</summary>

```java
String texto = String.format("Nivel %d de %d", nivel, total);
```

</details>

### Estándar

**E1.** Muestra esta tabla con `printf`, el nombre en 8 caracteres alineado a la izquierda y los puntos en 6 alineados a la derecha:

Resultado esperado:

```text
Rayo      1250
Cometa     980
Nova      1430
```

**E2.** Calcula el porcentaje de aciertos con 7 aciertos de 9 disparos y muéstralo con un decimal y el símbolo `%`.

Resultado esperado:

```text
Aciertos: 77.8 %
```

> En un equipo en español, el segundo ejercicio muestra `77,8 %`. Las dos salidas son correctas.

### Reto (opcional)

Investiga `Locale` y haz que `String.format(Locale.US, ...)` escriba siempre el punto decimal, sea cual sea el idioma del equipo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n1-1" data-grupo="l05-n1"><span>Sé usar <code>%d</code>, <code>%.2f</code>, <code>%s</code> y <code>%n</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n1-2" data-grupo="l05-n1"><span>Sé alinear columnas con el ancho del hueco.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n1-3" data-grupo="l05-n1"><span>Sé para qué sirve <code>System.err</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n1-4" data-grupo="l05-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion05/37-ficheros-con-path-y-files/' | relative_url }}">Ficheros de texto con Path y Files →</a>
</div>
