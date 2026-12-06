---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Expresiones regulares"
search_title: "Lección 06 · Expresiones regulares"
search_description: "Una expresión regular describe un patrón de texto. [A-Z]{2}-d{4} significa «dos letras mayúsculas, un guion y cuatro cifras», como un código de nave. Pattern guarda el patrón y Matcher lo aplica a un texto para validar, buscar o extraer partes."
permalink: /java/leccion06/50-expresiones-regulares/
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

# Expresiones regulares

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir patrones con clases de caracteres, cuantificadores y grupos.
- Validar, buscar y extraer texto con `Pattern` y `Matcher`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los `String` de la lección 02.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#expresion-regular">expresión regular</a> describe un patrón de texto. <code>[A-Z]{2}-\d{4}</code> significa «dos letras mayúsculas, un guion y cuatro cifras», como un código de nave. <code>Pattern</code> guarda el patrón y <code>Matcher</code> lo aplica a un texto para validar, buscar o extraer partes.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/50.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/50.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con Pattern y Matcher. En el centro, el patrón dividido en tres piezas de colores: [A-Z]{2} para dos mayúsculas, el guion y \d{4} para cuatro cifras; debajo, cuatro códigos con una marca verde o roja, y el texto del registro con los dos códigos resaltados por find. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con Pattern y Matcher. En el centro, el patrón dividido en tres piezas de colores: [A-Z]{2} para dos mayúsculas, el guion y \d{4} para cuatro cifras; debajo, cuatro códigos con una marca verde o roja, y el texto del registro con los dos códigos resaltados por find. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un patrón <code>[A-Z]{2}-\d{4}</code> valida códigos de nave, extrae sus partes y los busca dentro de un texto.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>matches</code> comprueba si el texto entero encaja con el patrón; <code>find</code> busca trozos que encajan. Los paréntesis forman grupos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Qué códigos son válidos, la serie y el número de XR-0042, los dos códigos encontrados en el texto, un email válido y 3 nombres.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una expresión regular describe un patrón de texto para validar, buscar o partir.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MisionMarte {

    static final Pattern CODIGO_NAVE = Pattern.compile("([A-Z]{2})-(\\d{4})");

    public static void main(String[] args) {
        String[] codigos = {"AP-2027", "ap-2027", "AP-27", "XR-0042"};
        for (String c : codigos) {
            System.out.println(c + " valido: " + CODIGO_NAVE.matcher(c).matches());
        }

        Matcher m = CODIGO_NAVE.matcher("XR-0042");
        if (m.matches()) {
            System.out.println("Serie: " + m.group(1) + " | numero: " + m.group(2));
        }

        String registro = "Rayo despego con AP-2027 y Nova con XR-0042";
        Matcher buscador = CODIGO_NAVE.matcher(registro);
        while (buscador.find()) {
            System.out.println("Encontrado: " + buscador.group());
        }

        System.out.println("piloto@arcade.es".matches("[\\w.]+@[\\w.]+\\.[a-z]{2,}"));
        System.out.println("Rayo,  Nova ;Cometa".split("\\s*[,;]\\s*").length);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
AP-2027 valido: true
ap-2027 valido: false
AP-27 valido: false
XR-0042 valido: true
Serie: XR | numero: 0042
Encontrado: AP-2027
Encontrado: XR-0042
true
3
```

### Línea a línea

1. `Pattern.compile("([A-Z]{2})-(\\d{4})")` prepara el patrón. En Java, la barra invertida se escribe doble dentro de un texto: `\\d` es `\d`.
2. `[A-Z]` es una letra mayúscula y `{2}`, exactamente dos veces. `\d` es una cifra y `{4}`, cuatro.
3. `matcher(c).matches()` es `true` solo si **todo** el texto encaja. Por eso `ap-2027` (minúsculas) y `AP-27` (dos cifras) fallan.
4. Los paréntesis crean **grupos**: `group(1)` es la serie y `group(2)`, el número.
5. `find()` busca el siguiente trozo que encaja; en un bucle, los encuentra todos. `group()` da el trozo encontrado.
6. `String` también acepta patrones: `matches` valida y `split("\\s*[,;]\\s*")` parte por comas o puntos y comas, con o sin espacios.

### Piezas de una expresión regular

| Pieza | Significa | Ejemplo |
|---|---|---|
| `[abc]`, `[A-Z]`, `[0-9]` | Un carácter del conjunto | `[A-Z]` → `R` |
| `\d`, `\w`, `\s` | Cifra, letra o cifra o `_`, espacio | `\d` → `7` |
| `.` | Cualquier carácter | |
| `*`, `+`, `?` | 0 o más, 1 o más, 0 o 1 | `\d+` → `2027` |
| `{n}`, `{n,m}` | Exactamente n, entre n y m | `\d{2,4}` |
| `( )` | Grupo | `([A-Z]{2})` |
| `^`, `$` | Principio y final del texto | `^AP` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un patrón mal escrito</strong><pre><code>Pattern.compile("[A-Z]{2-\\d{4}");</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.util.regex.PatternSyntaxException: Unclosed counted closure near index 7
[A-Z]{2-\d{4}
       ^</code></pre><p><strong>Solución:</strong> Falta cerrar la llave de <code>{2}</code>. El error salta al compilar el patrón, al ejecutar; el mensaje señala la posición con <code>^</code>.</p></div>

**Compruébalo.** ¿Encaja `"AP-2027X"` con el patrón usando `matches()`?

<details markdown="1">
<summary>Ver respuesta</summary>

**No.** `matches` exige que encaje el texto entero, y sobra la `X`. Con `find()` sí encontraría `AP-2027`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el patrón: tres cifras.

```java
Pattern.compile("\\d___")
```

<details markdown="1">
<summary>Ver solución</summary>

Pattern.compile("\\d{3}")

</details>

**B2.** ¿Qué significa `[A-Z]+`?

<details markdown="1">
<summary>Ver solución</summary>

**Una o más** letras mayúsculas.

</details>

**B3.** Comprueba con `String.matches` si un nombre de piloto tiene solo letras y entre 3 y 10 caracteres.

<details markdown="1">
<summary>Ver solución</summary>

```java
boolean valido = nombre.matches("[A-Za-z]{3,10}");
```

</details>

### Estándar

**E1.** Valida matrículas de nave con 3 letras mayúsculas, un guion y 3 cifras, y prueba con `ABC-123`, `AB-123` y `ABC-12A`.

Resultado esperado:

```text
ABC-123: true
AB-123: false
ABC-12A: false
```

**E2.** Extrae todos los números del texto `"Rayo 1250, Nova 1430 y Cometa 980"` con `find` y súmalos.

Resultado esperado:

```text
Total: 3660
```

### Reto (opcional)

Escribe un patrón para fechas `dd/mm/aaaa` con grupos para el día, el mes y el año, y conviértelas en un `LocalDate` (lección 02).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n7-1" data-grupo="l06-n7"><span>Sé leer y escribir patrones sencillos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n7-2" data-grupo="l06-n7"><span>Sé validar con <code>matches</code> y buscar con <code>find</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n7-3" data-grupo="l06-n7"><span>Sé extraer partes con grupos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n7-4" data-grupo="l06-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/49-streams-y-operaciones-agregadas/' | relative_url }}">← Streams: operaciones agregadas</a>
  <a href="{{ '/java/leccion06/51-leer-y-modificar-xml-y-json/' | relative_url }}">Leer y modificar XML y JSON →</a>
</div>
