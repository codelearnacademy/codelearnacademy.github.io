---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "enum, lambdas y Comparator"
search_title: "Lección 06 · enum, lambdas y Comparator"
search_description: "Un enum define un conjunto cerrado de valores, como las zonas del juego. Una lambda es un trozo de código que se pasa como dato: p -> p.puntos() > 900. Con ellas, Comparator crea criterios de orden: Comparator.comparingInt(Piloto::puntos)."
permalink: /java/leccion06/48-enum-lambdas-y-comparator/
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

# enum, lambdas y Comparator

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Definir un `enum` para un conjunto fijo de valores.
- Escribir lambdas y referencias a métodos, y ordenar listas con `Comparator`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 2 y 4.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#enum">enum</a> define un conjunto cerrado de valores, como las zonas del juego. Una <a href="{{ '/java/glosario/' | relative_url }}#lambda">lambda</a> es un trozo de código que se pasa como dato: <code>p -&gt; p.puntos() &gt; 900</code>. Con ellas, <code>Comparator</code> crea criterios de orden: <code>Comparator.comparingInt(Piloto::puntos)</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/48.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/48.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el enum Zona, el record Piloto y la lista que se ordena. En el centro, tres fichas de zona con su dificultad; debajo, tres pilotos se reordenan de mayor a menor puntuación con comparingInt reversed, y después por nombre; al final removeIf saca al piloto de la órbita. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el enum Zona, el record Piloto y la lista que se ordena. En el centro, tres fichas de zona con su dificultad; debajo, tres pilotos se reordenan de mayor a menor puntuación con comparingInt reversed, y después por nombre; al final removeIf saca al piloto de la órbita. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>enum</code> con las zonas, un <code>record</code> para los pilotos y una lista que se ordena con <code>Comparator</code> y lambdas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Una lambda es código que se pasa como dato: <code>p -&gt; p.zona() == Zona.ORBITA</code>. <code>Comparator.comparingInt</code> crea el criterio de orden.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las zonas con su dificultad, los pilotos de mayor a menor, ordenados por nombre y cuántos quedan sin la órbita.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>enum</code> para valores fijos, lambdas para pasar comportamiento y <code>Comparator</code> para ordenar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class MisionMarte {

    enum Zona {
        ORBITA(1), ASTEROIDES(2), MARTE(3);

        private final int dificultad;

        Zona(int dificultad) {
            this.dificultad = dificultad;
        }

        int getDificultad() {
            return dificultad;
        }
    }

    record Piloto(String nombre, int puntos, Zona zona) { }

    public static void main(String[] args) {
        for (Zona z : Zona.values()) {
            System.out.println(z + " dificultad " + z.getDificultad());
        }

        List<Piloto> pilotos = new ArrayList<>(List.of(
                new Piloto("Rayo", 1250, Zona.MARTE),
                new Piloto("Cometa", 980, Zona.ORBITA),
                new Piloto("Nova", 1430, Zona.ASTEROIDES)));

        pilotos.sort(Comparator.comparingInt(Piloto::puntos).reversed());
        pilotos.forEach(p -> System.out.println(p.nombre() + " " + p.puntos()));

        pilotos.sort(Comparator.comparing(Piloto::nombre));
        System.out.println("Por nombre: " + pilotos.stream().map(Piloto::nombre).toList());

        pilotos.removeIf(p -> p.zona() == Zona.ORBITA);
        System.out.println("Sin la orbita: " + pilotos.size());
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
ORBITA dificultad 1
ASTEROIDES dificultad 2
MARTE dificultad 3
Nova 1430
Rayo 1250
Cometa 980
Por nombre: [Cometa, Nova, Rayo]
Sin la orbita: 2
```

### Línea a línea

1. `enum Zona { ORBITA(1), ASTEROIDES(2), MARTE(3); ... }` crea tres valores fijos. Cada uno tiene su `dificultad`, como un objeto con atributos. `Zona.values()` los recorre.
2. `record Piloto(String nombre, int puntos, Zona zona) { }` es una clase de datos **inmutable**: Java crea solo el constructor, los métodos `nombre()`, `puntos()`, `zona()`, `equals`, `hashCode` y `toString`. Los records se amplían en la lección 07.
3. `Piloto::puntos` es una **referencia a método**: la forma corta de `p -> p.puntos()`.
4. `Comparator.comparingInt(Piloto::puntos).reversed()` ordena por puntos, de mayor a menor.
5. `forEach(p -> System.out.println(...))` ejecuta la lambda con cada elemento.
6. `removeIf(p -> p.zona() == Zona.ORBITA)` quita los que cumplen la condición. Los valores de un `enum` se comparan con `==`.

### Cómo se escribe una lambda

| Forma | Ejemplo |
|---|---|
| Un parámetro | `p -> p.puntos() > 900` |
| Varios parámetros | `(a, b) -> Integer.compare(a.puntos(), b.puntos())` |
| Varias líneas | `p -> { int doble = p.puntos() * 2; return doble > 2000; }` |
| Referencia a método | `Piloto::nombre`, `System.out::println`, `Integer::sum` |

Una lambda solo puede usar variables locales que no cambien (*efectivamente finales*).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Cambiar una variable usada en una lambda</strong><pre><code>int base = 10;
base = 20;
Runnable r = () -&gt; System.out.println(base);</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:6: error: local variables referenced from a lambda expression must be final or effectively final
        Runnable r = () -&gt; System.out.println(base);
                                              ^
1 error</code></pre><p><strong>Solución:</strong> Una lambda solo puede leer variables locales que no cambian después de asignarlas. Usa otra variable, o no reasignes <code>base</code>.</p></div>

**Compruébalo.** ¿Cómo comparas si la zona de un piloto es MARTE?

<details markdown="1">
<summary>Ver respuesta</summary>

**`p.zona() == Zona.MARTE`.** Cada valor de un `enum` existe una sola vez, así que basta con `==`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el `enum` con las tres dificultades.

```java
enum Dificultad { ___ }
```

<details markdown="1">
<summary>Ver solución</summary>

enum Dificultad { FACIL, NORMAL, DIFICIL }

</details>

**B2.** Escribe la referencia a método equivalente a `p -> p.nombre()`.

<details markdown="1">
<summary>Ver solución</summary>

`Piloto::nombre`.

</details>

**B3.** Ordena la lista de pilotos por puntos de menor a mayor.

<details markdown="1">
<summary>Ver solución</summary>

```java
pilotos.sort(Comparator.comparingInt(Piloto::puntos));
```

</details>

### Estándar

**E1.** Ordena los pilotos por zona (en el orden del `enum`) y, dentro de la misma zona, por nombre. Usa `Comparator.comparing(Piloto::zona).thenComparing(Piloto::nombre)` y muestra los nombres.

Resultado esperado:

```text
[Cometa, Nova, Rayo]
```

**E2.** Añade al `enum` un método `int bonus()` que devuelva `dificultad * 100` y muestra el bonus de cada zona.

Resultado esperado:

```text
ORBITA 100
ASTEROIDES 200
MARTE 300
```

> En el primer ejercicio, el orden coincide con el del ejemplo porque cada piloto está en una zona distinta: Cometa en ORBITA, Nova en ASTEROIDES y Rayo en MARTE.

### Reto (opcional)

Usa un `switch` con flechas sobre un `Zona` (lección 03) para devolver un mensaje distinto por zona. ¿Qué pasa si quitas un caso y no hay `default`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n5-1" data-grupo="l06-n5"><span>Sé definir y usar un <code>enum</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n5-2" data-grupo="l06-n5"><span>Sé escribir lambdas y referencias a métodos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n5-3" data-grupo="l06-n5"><span>Sé ordenar con <code>Comparator</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n5-4" data-grupo="l06-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/47-clases-y-metodos-genericos/' | relative_url }}">← Clases y métodos genéricos</a>
  <a href="{{ '/java/leccion06/49-streams-y-operaciones-agregadas/' | relative_url }}">Streams: operaciones agregadas →</a>
</div>
