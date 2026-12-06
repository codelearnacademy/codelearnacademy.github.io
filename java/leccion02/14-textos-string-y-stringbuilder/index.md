---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Textos: String y StringBuilder"
search_title: "Lección 02 · Textos: String y StringBuilder"
search_description: "Un String es un objeto: tiene datos (sus caracteres) y métodos (length, toUpperCase, substring…). Es inmutable: cada método devuelve un texto nuevo. Para comparar textos usa equals; == solo dice si son el mismo objeto. Para construir un texto poco a poco, StringBuilder."
permalink: /java/leccion02/14-textos-string-y-stringbuilder/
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

# Textos: String y StringBuilder

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar los métodos de `String` y comparar textos con `equals`.
- Construir textos con `StringBuilder` y reconocer qué es un objeto.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 5: crear un objeto con `new` y llamar a sus métodos.

<div class="cla-note"><strong>En una frase</strong><p>Un <code>String</code> es un objeto: tiene <strong>datos</strong> (sus caracteres) y <strong>métodos</strong> (<code>length</code>, <code>toUpperCase</code>, <code>substring</code>…). Es <a href="{{ '/java/glosario/' | relative_url }}#inmutable">inmutable</a>: cada método devuelve un texto nuevo. Para comparar textos usa <code>equals</code>; <code>==</code> solo dice si son el mismo objeto. Para construir un texto poco a poco, <code>StringBuilder</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/14.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/14.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código que limpia el nombre y construye el marcador. En el centro, el texto con espacios pasa por strip y por la mayúscula y queda Rayo; debajo, dos objetos Rayo distintos: == da false y equals da true; al final, StringBuilder añade : y 150 a PUNTOS. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código que limpia el nombre y construye el marcador. En el centro, el texto con espacios pasa por strip y por la mayúscula y queda Rayo; debajo, dos objetos Rayo distintos: == da false y equals da true; al final, StringBuilder añade : y 150 a PUNTOS. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se limpia un nombre con métodos de <code>String</code> y se construye un texto con <code>StringBuilder</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Un <code>String</code> no cambia: cada método devuelve un texto nuevo. <code>==</code> compara si es el mismo objeto; <code>equals</code>, si tienen el mismo texto.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p><code>Rayo</code>, 4, <code>R</code>, <code>true</code>, <code>false</code>, <code>true</code> y <code>PUNTOS: 150</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Los textos son objetos: se usan con métodos y se comparan con <code>equals</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        String escrito = "  rayo  ";
        String limpio = escrito.strip();
        String nombre = limpio.substring(0, 1).toUpperCase() + limpio.substring(1);
        System.out.println(nombre);
        System.out.println(nombre.length());
        System.out.println(nombre.charAt(0));
        System.out.println(nombre.contains("ay"));
        String otro = new String("Rayo");
        System.out.println(nombre == otro);
        System.out.println(nombre.equals(otro));
        StringBuilder marcador = new StringBuilder("PUNTOS");
        marcador.append(": ").append(150);
        System.out.println(marcador);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Rayo
4
R
true
false
true
PUNTOS: 150
```

### Línea a línea

1. `escrito.strip()` devuelve el texto sin espacios en los extremos. `escrito` **no cambia**: los `String` son inmutables.
2. `substring(0, 1)` da el primer carácter y `substring(1)`, el resto. Con `toUpperCase()` el nombre queda `Rayo`.
3. `length()` cuenta los caracteres (4) y `charAt(0)` da el primero. Las posiciones empiezan en 0.
4. `new String("Rayo")` crea **otro objeto** con el mismo texto. Por eso `==` da `false` y `equals` da `true`.
5. `new StringBuilder("PUNTOS")` crea un objeto que **sí** cambia: `append` le añade texto. Es lo que usarás para construir textos en bucles.
6. Las clases como `String`, `Scanner` o `StringBuilder` son los **moldes**; cada valor creado es un **objeto**. Es la idea central de la programación orientada a objetos.

### Métodos de String que más usarás

| Método | Qué hace | Ejemplo con `"Rayo"` |
|---|---|---|
| `length()` | Número de caracteres | `4` |
| `charAt(i)` | Carácter en la posición `i` | `charAt(1)` → `'a'` |
| `substring(a, b)` | Trozo desde `a` hasta antes de `b` | `substring(0, 2)` → `"Ra"` |
| `toUpperCase()`, `toLowerCase()` | Mayúsculas, minúsculas | `"RAYO"`, `"rayo"` |
| `strip()` | Quita los espacios de los extremos | `"  Rayo "` → `"Rayo"` |
| `contains(t)`, `startsWith(t)` | ¿Contiene o empieza por `t`? | `contains("ay")` → `true` |
| `equals(t)`, `equalsIgnoreCase(t)` | ¿Mismo texto? | `equals("rayo")` → `false` |
| `isBlank()` | ¿Vacío o solo espacios? | `false` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Comparar textos con ==</strong><pre><code>String a = "Rayo";
String b = new String("Rayo");
if (a == b) { ... }</code></pre><p>Resultado:</p><pre><code>distintos</code></pre><p><strong>Solución:</strong> No da error, pero <code>==</code> pregunta si es <strong>el mismo objeto</strong>, y aquí hay dos. Para comparar el texto usa <code>a.equals(b)</code>. Con lo que lee un <code>Scanner</code> pasa lo mismo.</p></div>

**Compruébalo.** ¿Qué muestra `"Marte".charAt(5)`?

<details markdown="1">
<summary>Ver respuesta</summary>

**Un error:** `StringIndexOutOfBoundsException: Index 5 out of bounds for length 5`. Las posiciones van de 0 a 4.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para comparar el texto escrito con `"START"`.

```java
boolean empezar = escrito.___("START");
```

<details markdown="1">
<summary>Ver solución</summary>

```java
boolean empezar = escrito.equals("START");
```

</details>

**B2.** ¿Qué devuelve `"cometa".substring(0, 3).toUpperCase()`?

<details markdown="1">
<summary>Ver solución</summary>

`"COM"`.

</details>

**B3.** Crea un `StringBuilder` con `"VIDAS"` y añádele `": "` y `3`. Muéstralo.

<details markdown="1">
<summary>Ver solución</summary>

```java
StringBuilder linea = new StringBuilder("VIDAS");
linea.append(": ").append(3);
System.out.println(linea);
```

</details>

### Estándar

**E1.** A partir de `String codigo = "marte-2027";`, muestra el destino en mayúsculas, el año y la longitud del código.

Resultado esperado:

```text
Destino: MARTE
Ano: 2027
Longitud: 10
```

**E2.** Con un `StringBuilder`, construye la barra de vida `[###.....]` para 3 vidas de 8 (usa `append` 8 veces) y muéstrala.

Resultado esperado:

```text
[###.....]
```

> En el segundo ejercicio, más adelante lo harás con un bucle (lección 03). Por ahora basta con varias llamadas a `append`, o con `"#".repeat(3)`.

### Reto (opcional)

Pide un nombre con `Scanner` y comprueba con `equalsIgnoreCase` si es `"rayo"`, sin importar las mayúsculas. ¿Qué pasaría con `==`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n6-1" data-grupo="l02-n6"><span>Sé usar <code>length</code>, <code>charAt</code>, <code>substring</code> y <code>toUpperCase</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n6-2" data-grupo="l02-n6"><span>Sé comparar textos con <code>equals</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n6-3" data-grupo="l02-n6"><span>Sé construir un texto con <code>StringBuilder</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n6-4" data-grupo="l02-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/13-leer-datos-con-scanner/' | relative_url }}">← Leer datos con Scanner</a>
  <a href="{{ '/java/leccion02/15-clases-de-la-biblioteca/' | relative_url }}">Clases de la biblioteca: Math, Random y LocalDate →</a>
</div>
