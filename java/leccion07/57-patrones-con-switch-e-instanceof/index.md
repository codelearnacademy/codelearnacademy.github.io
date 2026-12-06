---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Patrones con switch e instanceof"
search_title: "Lección 07 · Patrones con switch e instanceof"
search_description: "Con los patrones de Java 21, un switch puede preguntar por el tipo de un objeto y, a la vez, sacar sus datos: case Vida(int cantidad) -> .... Si la jerarquía es sealed, el compilador comprueba que no falte ningún caso."
permalink: /java/leccion07/57-patrones-con-switch-e-instanceof/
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

# Patrones con switch e instanceof

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar patrones de tipo con `instanceof` y `switch` (Java 21).
- Desestructurar records con patrones de record y combinar con `when` en jerarquías selladas.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 4 y 5, y los records de la lección 06.

<div class="cla-note"><strong>En una frase</strong><p>Con los <a href="{{ '/java/glosario/' | relative_url }}#patron">patrones</a> de Java 21, un <code>switch</code> puede preguntar por el <strong>tipo</strong> de un objeto y, a la vez, sacar sus datos: <code>case Vida(int cantidad) -&gt; ...</code>. Si la jerarquía es <code>sealed</code>, el compilador comprueba que no falte ningún caso.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/57.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/57.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la interfaz sellada Premio, sus tres records y el switch. En el centro, cinco premios entran en un clasificador con tres compuertas: Escudo, Vida con la condición when cantidad mayor que 1 y su caso general, y Bomba, que abre sus componentes radio y nuclear. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la interfaz sellada Premio, sus tres records y el switch. En el centro, cinco premios entran en un clasificador con tres compuertas: Escudo, Vida con la condición when cantidad mayor que 1 y su caso general, y Bomba, que abre sus componentes radio y nuclear. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una interfaz sellada <code>Premio</code> con tres records. Un <code>switch</code> reconoce cada tipo y saca sus datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada <code>case</code> comprueba el tipo y, con los patrones de record, extrae sus componentes. <code>when</code> añade una condición.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Un mensaje distinto para cada premio y el escudo corto detectado con <code>instanceof</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Con los patrones de Java 21, un <code>switch</code> distingue tipos y extrae sus datos de una vez.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.List;

public class MisionMarte {

    sealed interface Premio permits Escudo, Vida, Bomba { }

    record Escudo(int segundos) implements Premio { }

    record Vida(int cantidad) implements Premio { }

    record Bomba(int radio, boolean nuclear) implements Premio { }

    static String recoger(Premio p) {
        return switch (p) {
            case Escudo e -> "Escudo durante " + e.segundos() + " s";
            case Vida(int cantidad) when cantidad > 1 -> "+" + cantidad + " vidas";
            case Vida v -> "+1 vida";
            case Bomba(int radio, boolean nuclear) -> nuclear ? "Bomba nuclear!" : "Bomba de radio " + radio;
        };
    }

    public static void main(String[] args) {
        List<Premio> premios = List.of(new Escudo(10), new Vida(1), new Vida(3), new Bomba(5, false), new Bomba(99, true));
        for (Premio p : premios) {
            System.out.println(recoger(p));
        }
        Object algo = new Escudo(5);
        if (algo instanceof Escudo(int s) && s < 10) {
            System.out.println("Escudo corto: " + s + " s");
        }
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Escudo durante 10 s
+1 vida
+3 vidas
Bomba de radio 5
Bomba nuclear!
Escudo corto: 5 s
```

### Línea a línea

1. `sealed interface Premio permits Escudo, Vida, Bomba` limita los tipos de premio a esos tres. Los records son `final`, así que la jerarquía queda cerrada.
2. `case Escudo e -> ...` es un **patrón de tipo**: si `p` es un `Escudo`, se guarda en `e` ya convertido.
3. `case Vida(int cantidad) when cantidad > 1` es un **patrón de record** con condición: extrae el componente y solo encaja si se cumple el `when`.
4. Los casos más concretos van antes: `Vida` con `when` antes del `Vida v` general.
5. El `switch` no necesita `default`: como `Premio` es sellado, el compilador sabe que están todos los casos.
6. `algo instanceof Escudo(int s) && s < 10` combina el patrón con una condición. Antes de Java 16 había que hacer el cast a mano: `((Escudo) algo).segundos()`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un switch al que le falta un tipo</strong><pre><code>return switch (p) {
    case Escudo e -&gt; "escudo";
};   // falta Vida</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:6: error: the switch expression does not cover all possible input values</code></pre><p><strong>Solución:</strong> Añade el caso que falta (<code>case Vida v -&gt; ...</code>). Gracias a <code>sealed</code>, el compilador avisa cuando añades un premio nuevo y olvidas tratarlo.</p></div>

**Compruébalo.** ¿Qué muestra `recoger(new Vida(2))`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`+2 vidas`**: encaja con el caso que tiene `when cantidad > 1`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el patrón de tipo.

```java
case ___ e -> "Escudo durante " + e.segundos() + " s";
```

<details markdown="1">
<summary>Ver solución</summary>

```java
case Escudo e -> "Escudo durante " + e.segundos() + " s";
```

</details>

**B2.** ¿Para qué sirve `when` en un caso del `switch`?

<details markdown="1">
<summary>Ver solución</summary>

Para añadir una **condición**: el caso solo encaja si el tipo coincide **y** la condición es verdadera.

</details>

**B3.** Escribe un `if` con `instanceof` que, si `algo` es una `Bomba`, muestre su radio.

<details markdown="1">
<summary>Ver solución</summary>

```java
if (algo instanceof Bomba b) {
    System.out.println("Radio: " + b.radio());
}
```

</details>

### Estándar

**E1.** Añade el premio `record Puntos(int cantidad)` a la jerarquía y trátalo en el `switch` para devolver `+500 puntos` con `new Puntos(500)`.

Resultado esperado:

```text
+500 puntos
```

**E2.** Escribe `static int valor(Premio p)` con un `switch` de patrones: un escudo vale sus segundos × 10, una vida 100 × cantidad y una bomba 50 (o 1000 si es nuclear). Suma el valor de los cinco premios del ejemplo.

Resultado esperado:

```text
Valor total: 1550
```

> Cálculo del segundo ejercicio: 100 (escudo de 10 s) + 100 (una vida) + 300 (tres vidas) + 50 (bomba) + 1000 (bomba nuclear) = 1550.

### Reto (opcional)

Convierte el `switch` del nivel 6 de la lección 03 (zonas) en uno de patrones sobre una jerarquía sellada `Zona` con records `Orbita`, `Asteroides` y `Marte(int gravedad)`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n6-1" data-grupo="l07-n6"><span>Sé usar patrones de tipo con <code>instanceof</code> y <code>switch</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n6-2" data-grupo="l07-n6"><span>Sé desestructurar un record en un <code>case</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n6-3" data-grupo="l07-n6"><span>Sé por qué <code>sealed</code> ayuda al <code>switch</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n6-4" data-grupo="l07-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/56-interfaces-como-contratos/' | relative_url }}">← Interfaces como contratos</a>
  <a href="{{ '/java/leccion07/58-herencia-o-composicion/' | relative_url }}">Herencia o composición →</a>
</div>
