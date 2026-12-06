---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Capturar excepciones: try, catch y finally"
search_title: "Lección 03 · Capturar excepciones: try, catch y finally"
search_description: "Una excepción es un aviso de que algo ha ido mal. Si nadie la atiende, el programa se detiene. Con try y catch la atiendes: el código del try se intenta y, si lanza la excepción, se ejecuta el catch. El finally se ejecuta siempre."
permalink: /java/leccion03/22-capturar-excepciones/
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

# Capturar excepciones: try, catch y finally

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Capturar una excepción con `try` y `catch` para que el programa no se detenga.
- Usar `finally` y `try-with-resources`, y distinguir excepciones comprobadas y no comprobadas.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 y 3, y `Scanner` de la lección 02.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#excepcion">excepción</a> es un aviso de que algo ha ido mal. Si nadie la atiende, el programa se detiene. Con <a href="{{ '/java/glosario/' | relative_url }}#try-catch">try y catch</a> la atiendes: el código del <code>try</code> se intenta y, si lanza la excepción, se ejecuta el <code>catch</code>. El <code>finally</code> se ejecuta siempre.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/22.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/22.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el bucle que pide las vidas con try, catch y finally. En el centro, tres intentos: tres va al catch con Eso no es un numero; 12 pasa el try pero está fuera de rango; 3 pasa y sale del bucle; los tres pasan por finally. A la derecha, la conversación en la consola." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el bucle que pide las vidas con try, catch y finally. En el centro, tres intentos: tres va al catch con Eso no es un numero; 12 pasa el try pero está fuera de rango; 3 pasa y sale del bucle; los tres pasan por finally. A la derecha, la conversación en la consola.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un bucle pide las vidas; un <code>try</code> intenta convertir el texto y un <code>catch</code> atiende el error si no es un número.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Si <code>parseInt</code> falla, Java salta al <code>catch</code> en lugar de detener el programa. El <code>finally</code> se ejecuta siempre.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Dos avisos (no es un número, fuera de rango) y, al tercer intento, <code>Empiezas con 3 vidas</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>try</code> prueba, <code>catch</code> atiende el error y <code>finally</code> se ejecuta pase lo que pase.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.Scanner;

public class MisionMarte {
    public static void main(String[] args) {
        try (Scanner teclado = new Scanner(System.in)) {
            int vidas = -1;
            while (vidas < 1) {
                System.out.print("Vidas iniciales (1-9): ");
                try {
                    vidas = Integer.parseInt(teclado.nextLine());
                    if (vidas < 1 || vidas > 9) {
                        System.out.println("Fuera de rango");
                        vidas = -1;
                    }
                } catch (NumberFormatException e) {
                    System.out.println("Eso no es un numero");
                } finally {
                    System.out.println("(intento registrado)");
                }
            }
            System.out.println("Empiezas con " + vidas + " vidas");
        }
    }
}
```

Ejecútalo con `java MisionMarte.java` y escribe `tres`, después `12` y después `3`.

**Resultado esperado**

```text
Vidas iniciales (1-9): tres
Eso no es un numero
(intento registrado)
Vidas iniciales (1-9): 12
Fuera de rango
(intento registrado)
Vidas iniciales (1-9): 3
(intento registrado)
Empiezas con 3 vidas
```

### Línea a línea

1. `try (Scanner teclado = new Scanner(System.in)) { ... }` es un **try-with-resources**: cierra el `Scanner` automáticamente al terminar, aunque haya errores.
2. Dentro del bucle, `Integer.parseInt` puede lanzar `NumberFormatException`. Si lo hace, se salta el resto del `try` y se ejecuta el `catch`.
3. `catch (NumberFormatException e)` atiende **solo** ese tipo de excepción. `e` contiene los detalles; `e.getMessage()` da el mensaje.
4. `finally` se ejecuta tanto si hubo error como si no. Sirve para tareas que deben hacerse siempre.
5. Si el número está fuera de rango, no es una excepción: lo comprueba un `if` y se vuelve a pedir.
6. Para capturar varios tipos con el mismo código: `catch (NumberFormatException | ArithmeticException e)`.

### Dos familias de excepciones

| Tipo | Ejemplos | ¿Obliga el compilador a tratarlas? |
|---|---|---|
| **No comprobadas** (heredan de `RuntimeException`) | `NumberFormatException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`, `NullPointerException` | No. Suelen indicar un error de programación o un dato no válido |
| **Comprobadas** (heredan de `Exception`) | `IOException` (ficheros, lección 05) | Sí: hay que capturarlas o declararlas con `throws` |

Captura solo las excepciones que sabes tratar, y del tipo más concreto posible.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Capturar primero la excepción general</strong><pre><code>try {
    ...
} catch (Exception e) {
    ...
} catch (NumberFormatException e) {
    ...
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:7: error: exception NumberFormatException has already been caught
        } catch (NumberFormatException e) {
          ^
1 error</code></pre><p><strong>Solución:</strong> <code>Exception</code> incluye a <code>NumberFormatException</code>, así que el segundo <code>catch</code> nunca se usaría. Pon primero los <code>catch</code> más concretos.</p></div>

**Compruébalo.** Si escribes `5` a la primera, ¿cuántas veces sale `(intento registrado)`?

<details markdown="1">
<summary>Ver respuesta</summary>

**Una.** El `finally` se ejecuta en cada vuelta, y solo hay una.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la palabra que atiende el error.

```java
try {
    int n = Integer.parseInt(texto);
} ___ (NumberFormatException e) {
    System.out.println("No es un numero");
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
try {
    int n = Integer.parseInt(texto);
} catch (NumberFormatException e) {
    System.out.println("No es un numero");
}
```

</details>

**B2.** ¿Qué bloque se ejecuta siempre, haya excepción o no?

<details markdown="1">
<summary>Ver solución</summary>

El bloque **`finally`**.

</details>

**B3.** Captura la división entre cero de `90 / etapas` con `etapas = 0` y muestra `Etapas no validas`.

<details markdown="1">
<summary>Ver solución</summary>

```java
try {
    System.out.println(90 / etapas);
} catch (ArithmeticException e) {
    System.out.println("Etapas no validas");
}
```

</details>

### Estándar

**E1.** Escribe un método `static int aEntero(String texto, int porDefecto)` que devuelva el número o `porDefecto` si el texto no es un número. Prueba con `"42"` y `"cuarenta"`, con 0 por defecto.

Resultado esperado:

```text
42
0
```

**E2.** Muestra el mensaje de la excepción con `e.getMessage()` al convertir `"doce"`.

Resultado esperado:

```text
Error: For input string: "doce"
```

### Reto (opcional)

Lee dos números con `Scanner` y muestra su división entera. Captura en un solo `catch` con `|` los dos errores posibles: texto no numérico y división entre cero.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n6-1" data-grupo="l03-n6"><span>Sé usar <code>try</code> y <code>catch</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n6-2" data-grupo="l03-n6"><span>Sé para qué sirven <code>finally</code> y <code>try-with-resources</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n6-3" data-grupo="l03-n6"><span>Sé distinguir excepciones comprobadas y no comprobadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n6-4" data-grupo="l03-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/21-break-continue-y-bucles-anidados/' | relative_url }}">← break, continue y bucles anidados</a>
  <a href="{{ '/java/leccion03/23-lanzar-y-crear-excepciones/' | relative_url }}">Lanzar y crear excepciones →</a>
</div>
