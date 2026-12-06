---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Streams: operaciones agregadas"
search_title: "Lección 06 · Streams: operaciones agregadas"
search_description: "Un stream recorre una colección como una cadena de montaje: cada operación agregada recibe los elementos, hace su trabajo y los pasa a la siguiente. filter deja pasar algunos, map los transforma y una operación final, como toList o sum, recoge el resultado."
permalink: /java/leccion06/49-streams-y-operaciones-agregadas/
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

# Streams: operaciones agregadas

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Procesar colecciones con streams: `filter`, `map`, `sorted`, `limit`.
- Resumir datos con `sum`, `average`, `max` y `Collectors.groupingBy`, y tratar el resultado `Optional`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 5: lambdas y referencias a métodos.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#stream">stream</a> recorre una colección como una cadena de montaje: cada <a href="{{ '/java/glosario/' | relative_url }}#operacion-agregada">operación agregada</a> recibe los elementos, hace su trabajo y los pasa a la siguiente. <code>filter</code> deja pasar algunos, <code>map</code> los transforma y una operación final, como <code>toList</code> o <code>sum</code>, recoge el resultado.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/49.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/49.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la cadena de operaciones del stream. En el centro, una cinta transportadora con cinco partidas: filter deja pasar las de más de 900, sorted las ordena, map las convierte en nombres y toList las recoge; debajo, groupingBy separa las partidas en dos cajas, Luna y Marte, con sus totales. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la cadena de operaciones del stream. En el centro, una cinta transportadora con cinco partidas: filter deja pasar las de más de 900, sorted las ordena, map las convierte en nombres y toList las recoge; debajo, groupingBy separa las partidas en dos cajas, Luna y Marte, con sus totales. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una lista de partidas pasa por una cadena de operaciones: filtrar, ordenar, transformar y resumir.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada operación del stream entrega su resultado a la siguiente. Al final, <code>toList</code>, <code>sum</code> o <code>groupingBy</code> lo recogen.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los pilotos con más de 900 puntos, el total, la media, los puntos por zona y el mejor de la Luna.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un stream procesa una colección como una cadena de montaje: filtra, transforma y resume.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class MisionMarte {

    record Partida(String piloto, String zona, int puntos) { }

    public static void main(String[] args) {
        List<Partida> partidas = List.of(
                new Partida("Rayo", "Marte", 1250),
                new Partida("Nova", "Marte", 1430),
                new Partida("Cometa", "Luna", 980),
                new Partida("Rayo", "Luna", 700),
                new Partida("Astra", "Marte", 600));

        List<String> top = partidas.stream()
                .filter(p -> p.puntos() >= 900)
                .sorted((a, b) -> Integer.compare(b.puntos(), a.puntos()))
                .map(Partida::piloto)
                .toList();
        System.out.println("Mas de 900: " + top);

        int total = partidas.stream().mapToInt(Partida::puntos).sum();
        double media = partidas.stream().mapToInt(Partida::puntos).average().orElse(0);
        System.out.println("Total: " + total + " | media: " + media);

        Map<String, Integer> porZona = partidas.stream()
                .collect(Collectors.groupingBy(Partida::zona, TreeMap::new,
                        Collectors.summingInt(Partida::puntos)));
        System.out.println("Por zona: " + porZona);

        String mejorDeLuna = partidas.stream()
                .filter(p -> p.zona().equals("Luna"))
                .max((a, b) -> Integer.compare(a.puntos(), b.puntos()))
                .map(Partida::piloto)
                .orElse("nadie");
        System.out.println("Mejor en la Luna: " + mejorDeLuna);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Mas de 900: [Nova, Rayo, Cometa]
Total: 4960 | media: 992.0
Por zona: {Luna=1680, Marte=3280}
Mejor en la Luna: Cometa
```

### Línea a línea

1. `partidas.stream()` empieza la cadena. La lista original no cambia.
2. `filter(p -> p.puntos() >= 900)` deja pasar solo las partidas que cumplen la condición.
3. `sorted((a, b) -> ...)` ordena de mayor a menor, y `map(Partida::piloto)` convierte cada partida en el nombre de su piloto.
4. `toList()` es la **operación final**: recoge el resultado. Sin una operación final, el stream no hace nada.
5. `mapToInt(Partida::puntos)` crea un stream de `int` con `sum()` y `average()`. `average()` devuelve un `OptionalDouble`: `orElse(0)` da 0 si no hay datos.
6. `Collectors.groupingBy(Partida::zona, TreeMap::new, Collectors.summingInt(...))` agrupa por zona en un `TreeMap` y suma los puntos de cada grupo.
7. `max(...)` devuelve un `Optional`: puede estar vacío. `map` y `orElse("nadie")` lo tratan sin riesgo de `null`.

### Operaciones que más usarás

| Intermedias (devuelven otro stream) | Finales (dan el resultado) |
|---|---|
| `filter`, `map`, `sorted`, `distinct`, `limit`, `skip` | `toList`, `count`, `sum`, `average`, `max`, `min`, `forEach`, `anyMatch`, `collect` |

Un `Optional` representa un valor que puede no existir. Úsalo con `orElse`, `orElseThrow`, `ifPresent` o `map`; evita `get()` si no estás seguro de que tiene valor.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Pedir el valor de un Optional vacío</strong><pre><code>l.stream().filter(n -&gt; n &gt; 5).findFirst().get()</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.util.NoSuchElementException: No value present
	at java.base/java.util.Optional.get(Optional.java:143)</code></pre><p><strong>Solución:</strong> Ningún elemento cumple el filtro y el <code>Optional</code> está vacío. Usa <code>orElse(valorPorDefecto)</code> o comprueba con <code>isPresent()</code>.</p></div>

**Compruébalo.** ¿Qué devuelve `partidas.stream().filter(p -> p.zona().equals("Luna")).count()`?

<details markdown="1">
<summary>Ver respuesta</summary>

**2**: las partidas de Cometa y de Rayo en la Luna.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para quedarte solo con las partidas de Marte.

```java
partidas.stream().___(p -> p.zona().equals("Marte")).toList();
```

<details markdown="1">
<summary>Ver solución</summary>

```java
partidas.stream().filter(p -> p.zona().equals("Marte")).toList();
```

</details>

**B2.** ¿Qué operación convierte cada partida en su número de puntos?

<details markdown="1">
<summary>Ver solución</summary>

`map(Partida::puntos)`, o `mapToInt(Partida::puntos)` para tener un stream de `int`.

</details>

**B3.** Muestra si algún piloto tiene más de 1400 puntos con `anyMatch`.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(partidas.stream().anyMatch(p -> p.puntos() > 1400));
```

</details>

### Estándar

**E1.** Muestra los nombres de los pilotos, sin repetir y ordenados alfabéticamente, con `map`, `distinct` y `sorted`.

Resultado esperado:

```text
[Astra, Cometa, Nova, Rayo]
```

**E2.** Cuenta las partidas de cada zona con `Collectors.groupingBy(Partida::zona, TreeMap::new, Collectors.counting())`.

Resultado esperado:

```text
{Luna=2, Marte=3}
```

### Reto (opcional)

Calcula la media de puntos de cada piloto con `Collectors.averagingInt` y muestra el piloto con mejor media.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n6-1" data-grupo="l06-n6"><span>Sé encadenar <code>filter</code>, <code>map</code> y <code>sorted</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n6-2" data-grupo="l06-n6"><span>Sé usar <code>sum</code>, <code>average</code> y <code>groupingBy</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n6-3" data-grupo="l06-n6"><span>Sé tratar un <code>Optional</code> sin <code>get()</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n6-4" data-grupo="l06-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/48-enum-lambdas-y-comparator/' | relative_url }}">← enum, lambdas y Comparator</a>
  <a href="{{ '/java/leccion06/50-expresiones-regulares/' | relative_url }}">Expresiones regulares →</a>
</div>
