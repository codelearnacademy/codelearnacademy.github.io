---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Clases de la biblioteca: Math, Random y LocalDate"
search_title: "Lección 02 · Clases de la biblioteca: Math, Random y LocalDate"
search_description: "Java trae una biblioteca con miles de clases. Algunas se usan con métodos estáticos, escribiendo el nombre de la clase: Math.max(150, 90). De otras creas objetos: new Random(). Las que no están en java.lang se importan con import."
permalink: /java/leccion02/15-clases-de-la-biblioteca/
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

# Clases de la biblioteca: Math, Random y LocalDate

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Llamar a métodos estáticos como `Math.max` o `Integer.parseInt`.
- Importar y usar clases de la biblioteca de Java: `Random` y `LocalDate`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 5 y 6.

<div class="cla-note"><strong>En una frase</strong><p>Java trae una <a href="{{ '/java/glosario/' | relative_url }}#biblioteca">biblioteca</a> con miles de clases. Algunas se usan con <a href="{{ '/java/glosario/' | relative_url }}#static">métodos estáticos</a>, escribiendo el nombre de la clase: <code>Math.max(150, 90)</code>. De otras creas objetos: <code>new Random()</code>. Las que no están en <code>java.lang</code> se importan con <code>import</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/15.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/15.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con Math, Random y LocalDate. En el centro, tres cajas: Math con métodos estáticos sin new, Random creado con new y una semilla, y LocalDate de 15 de marzo de 2027 más 210 días; encima, las líneas import java.util.Random e import java.time.LocalDate. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con Math, Random y LocalDate. En el centro, tres cajas: Math con métodos estáticos sin new, Random creado con new y una semilla, y LocalDate de 15 de marzo de 2027 más 210 días; encima, las líneas import java.util.Random e import java.time.LocalDate. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se usan métodos estáticos de <code>Math</code> y objetos de <code>Random</code> y <code>LocalDate</code>, importados con <code>import</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>Math.max</code> se llama con el nombre de la clase. <code>Random</code> y <code>LocalDate</code> son clases de la biblioteca de Java que hay que importar.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los cálculos de <code>Math</code>, el <code>int</code> más grande, una tirada de dado y la fecha de llegada a Marte.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> La biblioteca de Java trae miles de clases listas para usar: impórtalas y llama a sus métodos.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.time.LocalDate;
import java.util.Random;

public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("Mayor: " + Math.max(150, 90));
        System.out.println("Raiz de 16: " + Math.sqrt(16));
        System.out.println("Redondeo de 75.6: " + Math.round(75.6));
        System.out.println("Valor absoluto de -5: " + Math.abs(-5));
        System.out.println("Int maximo: " + Integer.MAX_VALUE);
        Random dado = new Random(42);
        System.out.println("Tirada: " + (dado.nextInt(6) + 1));
        LocalDate despegue = LocalDate.of(2027, 3, 15);
        LocalDate llegada = despegue.plusDays(210);
        System.out.println("Llegada a Marte: " + llegada);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Mayor: 150
Raiz de 16: 4.0
Redondeo de 75.6: 76
Valor absoluto de -5: 5
Int maximo: 2147483647
Tirada: 3
Llegada a Marte: 2027-10-11
```

### Línea a línea

1. `Math.max`, `Math.sqrt`, `Math.round` y `Math.abs` son **métodos estáticos**: se llaman con el nombre de la clase, sin crear ningún objeto.
2. `Math` e `Integer` están en el paquete `java.lang`, que Java importa siempre. `Integer.MAX_VALUE` es una constante de la clase `Integer`.
3. `new Random(42)` crea un generador de números aleatorios. Con una **semilla** fija (42) da siempre la misma serie: útil para probar. Sin semilla, `new Random()`, cada partida es distinta.
4. `dado.nextInt(6)` da un número de 0 a 5; con `+ 1`, de 1 a 6.
5. `LocalDate.of(2027, 3, 15)` crea una fecha y `plusDays(210)` devuelve **otra** fecha, 210 días después.
6. `Integer`, `Double`, `Boolean`… son las **clases envolventes** de los tipos primitivos: guardan un `int`, un `double`… como objeto y traen métodos útiles como `parseInt`.

### Dónde está cada clase

| Clase | Paquete | ¿Hay que importarla? |
|---|---|---|
| `String`, `Math`, `Integer`, `System` | `java.lang` | No |
| `Scanner`, `Random` | `java.util` | Sí |
| `LocalDate` | `java.time` | Sí |

Para ver todo lo que ofrece una clase, consulta su página en la [documentación oficial de Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar el import</strong><pre><code>Random dado = new Random(42);   // sin import java.util.Random;</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: cannot find symbol
        Random dado = new Random(42);
        ^
  symbol:   class Random
  location: class MisionMarte</code></pre><p><strong>Solución:</strong> Java no sabe qué es <code>Random</code>. Añade <code>import java.util.Random;</code> al principio del archivo, antes de la clase.</p></div>

**Compruébalo.** ¿Hace falta crear un objeto para usar `Math.sqrt`?

<details markdown="1">
<summary>Ver respuesta</summary>

**No.** Es un método estático: se llama con el nombre de la clase, `Math.sqrt(16)`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la línea que importa `Random`.

```java
import java.___.Random;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
import java.util.Random;
```

</details>

**B2.** Muestra el menor de 75 y 40 con un método de `Math`.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(Math.min(75, 40));
```

</details>

**B3.** ¿Qué valores puede dar `dado.nextInt(10) + 1`?

<details markdown="1">
<summary>Ver solución</summary>

Los enteros del 1 al 10.

</details>

### Estándar

**E1.** Calcula la distancia entre dos puntos de la pantalla, (1, 2) y (4, 6), con `Math.sqrt` y `Math.pow`: la raíz de (4−1)² + (6−2)².

Resultado esperado:

```text
Distancia: 5.0
```

**E2.** Crea `LocalDate.of(2027, 3, 15)` y muestra la fecha 30 días después y el día de la semana de esa fecha con `getDayOfWeek()`.

Resultado esperado:

```text
Fecha: 2027-04-14
Dia: WEDNESDAY
```

> El día de la semana sale en inglés porque es una constante de Java (`WEDNESDAY`).

### Reto (opcional)

Simula 5 tiradas de un dado con `new Random()` (sin semilla) y ejecuta el programa dos veces. Después ponle la semilla 7 y vuelve a ejecutarlo dos veces. ¿Qué diferencia ves?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n7-1" data-grupo="l02-n7"><span>Sé llamar a métodos estáticos con el nombre de la clase.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n7-2" data-grupo="l02-n7"><span>Sé importar una clase de la biblioteca.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n7-3" data-grupo="l02-n7"><span>Sé usar <code>Random</code> y <code>LocalDate</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n7-4" data-grupo="l02-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/14-textos-string-y-stringbuilder/' | relative_url }}">← Textos: String y StringBuilder</a>
  <a href="{{ '/java/leccion02/16-metodos-parametros-y-retorno/' | relative_url }}">Métodos: parámetros y retorno →</a>
</div>
