---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "break, continue y bucles anidados"
search_title: "Lección 03 · break, continue y bucles anidados"
search_description: "Las sentencias de salto cambian el recorrido de un bucle: continue salta a la siguiente vuelta, break sale del bucle y return sale del método. Un bucle anidado está dentro de otro: el interior da todas sus vueltas por cada vuelta del exterior."
permalink: /java/leccion03/21-break-continue-y-bucles-anidados/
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

# break, continue y bucles anidados

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar `break` para salir de un bucle y `continue` para saltar una vuelta.
- Anidar bucles para recorrer filas y columnas.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 4.

<div class="cla-note"><strong>En una frase</strong><p>Las <a href="{{ '/java/glosario/' | relative_url }}#salto">sentencias de salto</a> cambian el recorrido de un bucle: <code>continue</code> salta a la siguiente vuelta, <code>break</code> sale del bucle y <code>return</code> sale del método. Un bucle <strong>anidado</strong> está dentro de otro: el interior da todas sus vueltas por cada vuelta del exterior.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/21.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/21.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con continue, break y dos bucles anidados. En el centro, la fila de energías 40, 0, 25, menos 1 y 60: el 0 tiene una flecha que salta a la siguiente casilla con continue, el menos 1 tiene una barrera con break y el 60 queda gris. Debajo, un triángulo de asteriscos con filas y columnas. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con continue, break y dos bucles anidados. En el centro, la fila de energías 40, 0, 25, menos 1 y 60: el 0 tiene una flecha que salta a la siguiente casilla con continue, el menos 1 tiene una barrera con break y el 60 queda gris. Debajo, un triángulo de asteriscos con filas y columnas. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un bucle revisa la energía de los enemigos con <code>continue</code> y <code>break</code>; dos bucles anidados dibujan un triángulo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>continue</code> salta a la siguiente vuelta; <code>break</code> sale del bucle. En los anidados, el bucle interior da todas sus vueltas por cada vuelta del exterior.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Dos enemigos, un aviso de salto, la parada por el dato no válido y el triángulo de asteriscos.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>continue</code> salta una vuelta, <code>break</code> termina el bucle y un bucle dentro de otro recorre filas y columnas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        int[] energia = {40, 0, 25, -1, 60};
        for (int e : energia) {
            if (e == 0) {
                System.out.println("Enemigo ya derrotado: se salta");
                continue;
            }
            if (e < 0) {
                System.out.println("Dato no valido: se detiene el escaneo");
                break;
            }
            System.out.println("Enemigo con energia " + e);
        }

        for (int fila = 1; fila <= 3; fila++) {
            StringBuilder linea = new StringBuilder();
            for (int col = 1; col <= fila; col++) {
                linea.append("* ");
            }
            System.out.println(linea.toString().strip());
        }
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Enemigo con energia 40
Enemigo ya derrotado: se salta
Enemigo con energia 25
Dato no valido: se detiene el escaneo
*
* *
* * *
```

### Línea a línea

1. `continue` se salta el resto de la vuelta del 0 y pasa al 25.
2. `break` sale del bucle al encontrar el −1. El 60 no llega a revisarse.
3. El bucle exterior (`fila`) da 3 vueltas. Por cada una, el interior (`col`) da tantas vueltas como el número de fila.
4. El `StringBuilder` se crea de nuevo en cada fila; `strip()` quita el espacio final antes de mostrarla.
5. Usa `break` y `continue` con moderación: muchos saltos hacen el bucle difícil de seguir. A menudo basta una buena condición.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: break fuera de un bucle</strong><pre><code>if (e == 0) {
    break;
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:5: error: break outside switch or loop
            break;
            ^
1 error</code></pre><p><strong>Solución:</strong> <code>break</code> solo funciona dentro de un bucle o un <code>switch</code>. Si quieres terminar el método, usa <code>return</code>.</p></div>

**Compruébalo.** Si cambias el `break` por `continue`, ¿se revisa el enemigo con energía 60?

<details markdown="1">
<summary>Ver respuesta</summary>

**Sí.** `continue` solo se salta el −1 y el bucle sigue con el 60.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para salir del bucle cuando se encuentre un jefe.

```java
if (tipo.equals("Jefe")) {
    ___;
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
if (tipo.equals("Jefe")) {
    break;
}
```

</details>

**B2.** ¿Cuántas veces se ejecuta el `println` interior en dos bucles anidados de 3 y 4 vueltas?

<details markdown="1">
<summary>Ver solución</summary>

**12** veces: 3 × 4.

</details>

**B3.** Con un `for` del 1 al 10, muestra solo los impares usando `continue`.

<details markdown="1">
<summary>Ver solución</summary>

```java
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;
    }
    System.out.println(i);
}
```

</details>

### Estándar

**E1.** Con dos bucles anidados, dibuja una cuadrícula de 3 filas y 4 columnas de puntos, como la pantalla del radar:

Resultado esperado:

```text
. . . .
. . . .
. . . .
```

**E2.** Busca en `{40, 0, 25, -1, 60}` la posición del primer enemigo con energía mayor que 30 y para el bucle al encontrarla.

Resultado esperado:

```text
Primer enemigo fuerte en la posicion 0
```

### Reto (opcional)

Dibuja con bucles anidados la tabla de multiplicar del 1 al 5, alineada en columnas. Pista: `String.format("%4d", n)` ocupa siempre 4 caracteres.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n5-1" data-grupo="l03-n5"><span>Sé usar <code>break</code> y <code>continue</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n5-2" data-grupo="l03-n5"><span>Sé cuántas vueltas dan dos bucles anidados.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n5-3" data-grupo="l03-n5"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n5-4" data-grupo="l03-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/20-arrays-for-y-for-each/' | relative_url }}">← Arrays, for y for-each</a>
  <a href="{{ '/java/leccion03/22-capturar-excepciones/' | relative_url }}">Capturar excepciones: try, catch y finally →</a>
</div>
