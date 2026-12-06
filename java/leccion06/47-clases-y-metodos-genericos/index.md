---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Clases y métodos genéricos"
search_title: "Lección 06 · Clases y métodos genéricos"
search_description: "Con los genéricos, una clase o un método trabaja con un tipo que se decide al usarlo. List<String> y List<Integer> son la misma clase con distinto tipo. Tú también puedes crear los tuyos: class Caja<T>. El compilador comprueba que no mezcles tipos."
permalink: /java/leccion06/47-clases-y-metodos-genericos/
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

# Clases y métodos genéricos

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear una clase genérica con un parámetro de tipo `T`.
- Escribir métodos genéricos, también con límites como `T extends Comparable<T>`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 2 y 3 y las clases de la lección 04.

<div class="cla-note"><strong>En una frase</strong><p>Con los <a href="{{ '/java/glosario/' | relative_url }}#generico">genéricos</a>, una clase o un método trabaja con un tipo que se decide al usarlo. <code>List&lt;String&gt;</code> y <code>List&lt;Integer&gt;</code> son la misma clase con distinto tipo. Tú también puedes crear los tuyos: <code>class Caja&lt;T&gt;</code>. El compilador comprueba que no mezcles tipos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/47.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/47.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase Caja&lt;T&gt; y los métodos ultimo y mayor. En el centro, un molde Caja&lt;T&gt; del que salen una Caja&lt;String&gt; con Escudo y una Caja&lt;Integer&gt; con 500; debajo, el método mayor recibe una lista de nombres y una de puntos y devuelve Rayo y 1430. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase Caja&lt;T&gt; y los métodos ultimo y mayor. En el centro, un molde Caja&lt;T&gt; del que salen una Caja&lt;String&gt; con Escudo y una Caja&lt;Integer&gt; con 500; debajo, el método mayor recibe una lista de nombres y una de puntos y devuelve Rayo y 1430. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una clase genérica <code>Caja&lt;T&gt;</code> y dos métodos genéricos: <code>ultimo</code> y <code>mayor</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>T</code> es un tipo que se decide al usar la clase o el método: <code>Caja&lt;String&gt;</code>, <code>Caja&lt;Integer&gt;</code>. El compilador comprueba que no se mezclen.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El premio y el bonus de las cajas, y el último y el mayor de una lista de nombres y de una de puntos.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Con genéricos escribes el código una vez y sirve para cualquier tipo, con seguridad.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.List;

public class MisionMarte {

    static class Caja<T> {
        private final T contenido;

        Caja(T contenido) {
            this.contenido = contenido;
        }

        T getContenido() {
            return contenido;
        }
    }

    static <T> T ultimo(List<T> lista) {
        return lista.get(lista.size() - 1);
    }

    static <T extends Comparable<T>> T mayor(List<T> lista) {
        T max = lista.get(0);
        for (T elemento : lista) {
            if (elemento.compareTo(max) > 0) {
                max = elemento;
            }
        }
        return max;
    }

    public static void main(String[] args) {
        Caja<String> premio = new Caja<>("Escudo");
        Caja<Integer> bonus = new Caja<>(500);
        System.out.println("Premio: " + premio.getContenido());
        System.out.println("Bonus x2: " + bonus.getContenido() * 2);

        List<String> naves = List.of("Rayo", "Cometa", "Nova");
        List<Integer> puntos = List.of(1250, 1430, 980);
        System.out.println("Ultima nave: " + ultimo(naves));
        System.out.println("Ultimos puntos: " + ultimo(puntos));
        System.out.println("Mayor nombre: " + mayor(naves));
        System.out.println("Mayor puntuacion: " + mayor(puntos));
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Premio: Escudo
Bonus x2: 1000
Ultima nave: Nova
Ultimos puntos: 980
Mayor nombre: Rayo
Mayor puntuacion: 1430
```

### Línea a línea

1. `class Caja<T>` declara un **parámetro de tipo** `T`. Dentro de la clase, `T` se usa como cualquier otro tipo.
2. `new Caja<>("Escudo")` crea una `Caja<String>`. Con `<>` (el diamante), Java deduce el tipo de la declaración.
3. `bonus.getContenido() * 2` funciona sin cast, porque el compilador sabe que es un `Integer`.
4. `static <T> T ultimo(List<T> lista)` es un **método genérico**: el `<T>` antes del tipo de retorno lo declara.
5. `<T extends Comparable<T>>` es un **límite**: solo acepta tipos que se pueden comparar (`String`, `Integer`…), porque el método usa `compareTo`.
6. Sin genéricos habría que usar `Object` y hacer casts, y los errores aparecerían al ejecutar en lugar de al compilar.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Mezclar tipos en una clase genérica</strong><pre><code>Caja&lt;String&gt; c = new Caja&lt;&gt;(5);</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:4: error: incompatible types: cannot infer type arguments for Caja&lt;&gt;
        Caja&lt;String&gt; c = new Caja&lt;&gt;(5);
                                 ^
    reason: inference variable T has incompatible bounds
    ...</code></pre><p><strong>Solución:</strong> La caja se ha declarado de <code>String</code> y se le da un <code>int</code>. El compilador lo detecta: esa es la ventaja de los genéricos.</p></div>

**Compruébalo.** ¿Qué tipo devuelve `ultimo(List.of(1250, 1430))`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`Integer`**: `T` se deduce del tipo de la lista.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la declaración de una clase genérica `Par` con dos tipos.

```java
static class Par___ {
    private final A primero;
    private final B segundo;
    ...
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
static class Par<A, B> {
    private final A primero;
    private final B segundo;
    ...
}
```

</details>

**B2.** ¿Qué significa `<>` en `new Caja<>("Escudo")`?

<details markdown="1">
<summary>Ver solución</summary>

Es el **operador diamante**: Java deduce el tipo (`String`) a partir de la declaración.

</details>

**B3.** Crea una `Caja<Boolean>` con `true` y muestra su contenido.

<details markdown="1">
<summary>Ver solución</summary>

```java
Caja<Boolean> escudo = new Caja<>(true);
System.out.println(escudo.getContenido());
```

</details>

### Estándar

**E1.** Escribe el método genérico `static <T> T primero(List<T> lista)` y úsalo con una lista de naves y otra de puntos.

Resultado esperado:

```text
Rayo
1250
```

**E2.** Escribe `static <T extends Comparable<T>> T menor(List<T> lista)` y úsalo con las mismas listas del ejemplo.

Resultado esperado:

```text
Cometa
980
```

### Reto (opcional)

Crea una clase genérica `Inventario<T>` que guarde objetos en una `List<T>` privada, con `anadir`, `cantidad` y `obtener(int i)`. Úsala con naves (`String`) y con puntos (`Integer`).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n4-1" data-grupo="l06-n4"><span>Sé crear una clase genérica.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n4-2" data-grupo="l06-n4"><span>Sé escribir un método genérico.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n4-3" data-grupo="l06-n4"><span>Sé para qué sirve <code>T extends Comparable&lt;T&gt;</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n4-4" data-grupo="l06-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/46-elegir-entre-list-set-y-map/' | relative_url }}">← Set, Map y Deque: elegir la colección</a>
  <a href="{{ '/java/leccion06/48-enum-lambdas-y-comparator/' | relative_url }}">enum, lambdas y Comparator →</a>
</div>
