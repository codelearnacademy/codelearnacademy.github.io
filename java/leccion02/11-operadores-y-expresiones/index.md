---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Operadores y expresiones"
search_title: "Lección 02 · Operadores y expresiones"
search_description: "Una expresión combina valores y operadores para calcular un resultado: puntos + bonus, vidas > 0, vidas > 0 && puntos >= 100. La precedencia decide qué se calcula primero, y los paréntesis la cambian."
permalink: /java/leccion02/11-operadores-y-expresiones/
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

# Operadores y expresiones

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar operadores aritméticos, de asignación, relacionales y lógicos.
- Aplicar la precedencia de operadores y el operador ternario.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 y 2.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#expresion">expresión</a> combina valores y <a href="{{ '/java/glosario/' | relative_url }}#operador">operadores</a> para calcular un resultado: <code>puntos + bonus</code>, <code>vidas &gt; 0</code>, <code>vidas &gt; 0 &amp;&amp; puntos &gt;= 100</code>. La <a href="{{ '/java/glosario/' | relative_url }}#precedencia">precedencia</a> decide qué se calcula primero, y los paréntesis la cambian.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/11.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/11.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código que suma puntos y calcula la medalla. En el centro, los puntos pasan de 120 a 150 con += 30 y a 151 con ++; debajo, vidas &gt; 0 &amp;&amp; puntos &gt;= 100 da true, y el ternario elige ORO; al final, 2 + 3 * 4 da 14 y (2 + 3) * 4 da 20. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código que suma puntos y calcula la medalla. En el centro, los puntos pasan de 120 a 150 con += 30 y a 151 con ++; debajo, vidas &gt; 0 &amp;&amp; puntos &gt;= 100 da true, y el ternario elige ORO; al final, 2 + 3 * 4 da 14 y (2 + 3) * 4 da 20. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se suman puntos con <code>+=</code> y <code>++</code>, se calcula si puede jugar con <code>&amp;&amp;</code> y la medalla con el operador ternario.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada operador hace una cosa: <code>%</code> da el resto, <code>/</code> entre enteros quita decimales y <code>*</code> va antes que <code>+</code>, salvo que uses paréntesis.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>151 puntos, unidades 1, mitad 75, <code>true</code>, <code>ORO</code>, 14 y 20.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Los operadores calculan; la precedencia decide el orden y los paréntesis lo cambian.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        int puntos = 120;
        int bonus = 30;
        puntos += bonus;
        puntos++;
        int vidas = 3;
        boolean puedeJugar = vidas > 0 && puntos >= 100;
        String medalla = puntos >= 150 ? "ORO" : "PLATA";
        System.out.println("Puntos: " + puntos);
        System.out.println("Unidades: " + puntos % 10);
        System.out.println("Mitad: " + puntos / 2);
        System.out.println("Puede jugar: " + puedeJugar);
        System.out.println("Medalla: " + medalla);
        System.out.println("Sin parentesis: " + (2 + 3 * 4));
        System.out.println("Con parentesis: " + ((2 + 3) * 4));
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Puntos: 151
Unidades: 1
Mitad: 75
Puede jugar: true
Medalla: ORO
Sin parentesis: 14
Con parentesis: 20
```

### Línea a línea

1. `puntos += bonus;` es lo mismo que `puntos = puntos + bonus;`. `puntos++` suma 1. Así, 120 pasa a 150 y después a 151.
2. `%` da el **resto** de la división: `151 % 10` es 1. `/` entre enteros da un entero: `151 / 2` es 75, sin decimales.
3. `vidas > 0 && puntos >= 100` es `true` solo si se cumplen **las dos** condiciones. Con `||` bastaría una.
4. `puntos >= 150 ? "ORO" : "PLATA"` es el **operador ternario**: si la condición es verdadera da el primer valor; si no, el segundo.
5. `2 + 3 * 4` da 14 porque `*` va antes que `+`. Con paréntesis, `(2 + 3) * 4` da 20.
6. Las operaciones van entre paréntesis dentro del `println` para que se calculen antes de unirse al texto.

### Operadores principales, de más a menos prioridad

| Grupo | Operadores | Ejemplo |
|---|---|---|
| Unarios | `++` `--` `!` | `puntos++`, `!pausa` |
| Multiplicativos | `*` `/` `%` | `puntos % 10` |
| Aditivos | `+` `-` | `vidas - 1` |
| Relacionales | `<` `<=` `>` `>=` | `vidas > 0` |
| Igualdad | `==` `!=` | `vidas == 0` |
| Lógicos | `&&` (y), `\|\|` (o) | `vidas > 0 && !pausa` |
| Ternario | `? :` | `vidas > 0 ? "VIVO" : "FIN"` |
| Asignación | `=` `+=` `-=` `*=` `/=` | `puntos += 50` |

Si dudas del orden, usa paréntesis: el código queda más claro.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Sumar números dentro de un texto</strong><pre><code>System.out.println("Total: " + 2 + 3);</code></pre><p>Resultado:</p><pre><code>Total: 23</code></pre><p><strong>Solución:</strong> No da error, pero el resultado no es el que querías. Se calcula de izquierda a derecha: <code>"Total: " + 2</code> es el texto <code>Total: 2</code>, y al añadir <code>3</code> queda <code>Total: 23</code>. Pon la suma entre paréntesis: <code>"Total: " + (2 + 3)</code>.</p></div>

**Compruébalo.** ¿Qué vale `10 - 2 * 3`?

<details markdown="1">
<summary>Ver respuesta</summary>

**4.** Primero `2 * 3` = 6 y después `10 - 6`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para sumar 50 a `puntos` con un operador de asignación compuesta.

```java
puntos ___ 50;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
puntos += 50;
```

</details>

**B2.** ¿Qué valen `17 / 5` y `17 % 5`?

<details markdown="1">
<summary>Ver solución</summary>

`17 / 5` vale `3` (división entera) y `17 % 5` vale `2` (el resto).

</details>

**B3.** Escribe la expresión que es `true` si `vidas` es mayor que 0 **y** `pausa` es `false`.

<details markdown="1">
<summary>Ver solución</summary>

vidas > 0 && !pausa

</details>

### Estándar

**E1.** Con `int enemigos = 7;` calcula y muestra los puntos (`enemigos * 50`), si hay bonus (`true` si hay 5 o más enemigos) y el rango con el ternario (`"AS"` si hay más de 6 enemigos; si no, `"NOVATO"`).

Resultado esperado:

```text
Puntos: 350
Bonus: true
Rango: AS
```

**E2.** Con `int segundos = 135;`, muestra los minutos y los segundos que quedan, usando `/` y `%`.

Resultado esperado:

```text
Tiempo: 2 min 15 s
```

### Reto (opcional)

Investiga la diferencia entre `x++` y `++x` cuando se usan dentro de una expresión, como `int y = x++;`. Escribe un ejemplo que lo demuestre.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n3-1" data-grupo="l02-n3"><span>Sé usar <code>+=</code>, <code>++</code>, <code>%</code> y la división entera.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n3-2" data-grupo="l02-n3"><span>Sé combinar condiciones con <code>&amp;&amp;</code> y <code>||</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n3-3" data-grupo="l02-n3"><span>Sé usar el operador ternario.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n3-4" data-grupo="l02-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/10-literales-constantes-y-var/' | relative_url }}">← Literales, constantes y var</a>
  <a href="{{ '/java/leccion02/12-conversiones-de-tipo/' | relative_url }}">Conversiones de tipo →</a>
</div>
