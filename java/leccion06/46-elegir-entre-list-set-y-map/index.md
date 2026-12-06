---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Set, Map y Deque: elegir la colección"
search_title: "Lección 06 · Set, Map y Deque: elegir la colección"
search_description: "Java trae varias colecciones, cada una con su regla: un Set no admite repetidos, un Map guarda parejas clave-valor y busca por la clave, y un Deque saca elementos por los extremos, como una cola. Elegir bien hace el código más sencillo y rápido."
permalink: /java/leccion06/46-elegir-entre-list-set-y-map/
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

# Set, Map y Deque: elegir la colección

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar `Set` para evitar repetidos, `Map` para buscar por clave y `Deque` como cola.
- Elegir la colección adecuada y conocer las colecciones secuenciadas de Java 21.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 2.

<div class="cla-note"><strong>En una frase</strong><p>Java trae varias <a href="{{ '/java/glosario/' | relative_url }}#coleccion">colecciones</a>, cada una con su regla: un <code>Set</code> no admite repetidos, un <a href="{{ '/java/glosario/' | relative_url }}#map">Map</a> guarda parejas clave-valor y busca por la clave, y un <code>Deque</code> saca elementos por los extremos, como una cola. Elegir bien hace el código más sencillo y rápido.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/46.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/46.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con Set, Map y Deque. En el centro, tres recipientes: un Set donde las visitas repetidas Marte y Luna se quedan fuera; un Map con las etiquetas Rayo 1300 y Nova 1430; y una cola con Dron, Tanque y Jefe de la que sale Dron por delante. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con Set, Map y Deque. En el centro, tres recipientes: un Set donde las visitas repetidas Marte y Luna se quedan fuera; un Map con las etiquetas Rayo 1300 y Nova 1430; y una cola con Dron, Tanque y Jefe de la que sale Dron por delante. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>Set</code> quita repetidos, un <code>Map</code> asocia pilotos con récords y un <code>Deque</code> hace de cola de enemigos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada colección tiene una regla: el <code>Set</code> no repite, el <code>Map</code> busca por clave y el <code>Deque</code> saca por un extremo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las zonas sin repetir, el récord de Rayo (1300), 0 para Cometa, el <code>Map</code> ordenado y el primer enemigo de la cola.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Elige la colección según lo que necesites: orden, sin repetidos, buscar por clave o cola.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.SequencedSet;
import java.util.Set;
import java.util.TreeMap;
import java.util.TreeSet;

public class MisionMarte {
    public static void main(String[] args) {
        List<String> visitas = List.of("Marte", "Luna", "Marte", "Europa", "Luna");
        Set<String> sinRepetir = new LinkedHashSet<>(visitas);
        SequencedSet<String> ordenado = new TreeSet<>(visitas);
        System.out.println("Set: " + sinRepetir);
        System.out.println("TreeSet: " + ordenado);

        Map<String, Integer> records = new HashMap<>();
        records.put("Rayo", 1250);
        records.put("Nova", 1430);
        records.put("Rayo", 1300);
        System.out.println("Record de Rayo: " + records.get("Rayo"));
        System.out.println("Cometa: " + records.getOrDefault("Cometa", 0));
        System.out.println("Ordenado: " + new TreeMap<>(records));

        Deque<String> cola = new ArrayDeque<>();
        cola.addLast("Dron");
        cola.addLast("Tanque");
        cola.addLast("Jefe");
        System.out.println("Primero en atacar: " + cola.pollFirst() + " | quedan: " + cola);
        System.out.println("Primero y ultimo: " + ordenado.getFirst() + ", " + ordenado.getLast());
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Set: [Marte, Luna, Europa]
TreeSet: [Europa, Luna, Marte]
Record de Rayo: 1300
Cometa: 0
Ordenado: {Nova=1430, Rayo=1300}
Primero en atacar: Dron | quedan: [Tanque, Jefe]
Primero y ultimo: Europa, Marte
```

### Línea a línea

1. `new LinkedHashSet<>(visitas)` quita los repetidos y mantiene el orden de llegada. `TreeSet` los ordena.
2. `records.put("Rayo", 1300)` **sustituye** el valor anterior: en un `Map` cada clave aparece una sola vez.
3. `get(clave)` devuelve el valor o `null` si no existe; `getOrDefault(clave, 0)` devuelve 0 en ese caso.
4. `HashMap` no garantiza ningún orden; `new TreeMap<>(records)` crea una copia ordenada por clave.
5. `ArrayDeque` es una cola: `addLast` añade al final y `pollFirst` saca el primero. Con `addFirst` y `pollFirst` sería una pila.
6. `SequencedSet` (Java 21) es la interfaz de las colecciones con orden: `getFirst()` y `getLast()` dan el primero y el último. También funcionan en `List`.

### ¿Qué colección elijo?

| Necesito… | Interfaz | Clase habitual |
|---|---|---|
| Orden por posición, con repetidos | `List` | `ArrayList` |
| Sin repetidos | `Set` | `HashSet` (rápido), `LinkedHashSet` (orden de llegada), `TreeSet` (ordenado) |
| Buscar un valor por su clave | `Map` | `HashMap`, `LinkedHashMap`, `TreeMap` (ordenado por clave) |
| Cola o pila | `Deque` | `ArrayDeque` |
| Primero y último elemento | `SequencedCollection` (Java 21) | `List`, `LinkedHashSet`, `TreeSet`, `ArrayDeque` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar un valor que no está en el Map</strong><pre><code>int x = r.get("Cometa");</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.lang.NullPointerException: Cannot invoke "java.lang.Integer.intValue()" because the return value of "java.util.Map.get(Object)" is null</code></pre><p><strong>Solución:</strong> <code>get</code> devuelve <code>null</code> y Java no puede convertir <code>null</code> en un <code>int</code>. Usa <code>getOrDefault("Cometa", 0)</code> o comprueba antes con <code>containsKey</code>.</p></div>

**Compruébalo.** ¿Cuántos elementos tiene `new HashSet<>(List.of("Rayo", "Rayo", "Nova"))`?

<details markdown="1">
<summary>Ver respuesta</summary>

**2**: un `Set` no guarda repetidos.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para crear un `Map` de pilotos a puntos.

```java
Map<String, ___> records = new HashMap<>();
```

<details markdown="1">
<summary>Ver solución</summary>

```java
Map<String, Integer> records = new HashMap<>();
```

</details>

**B2.** ¿Qué colección usarías para guardar los códigos de nave sin que se repitan, ordenados?

<details markdown="1">
<summary>Ver solución</summary>

Un **`TreeSet<String>`**.

</details>

**B3.** Añade Cometa con 980 puntos al `Map` y recorre sus claves con `keySet()`.

<details markdown="1">
<summary>Ver solución</summary>

```java
records.put("Cometa", 980);
for (String piloto : records.keySet()) {
    System.out.println(piloto + ": " + records.get(piloto));
}
```

</details>

### Estándar

**E1.** Cuenta cuántas veces aparece cada zona en `List.of("Marte", "Luna", "Marte", "Europa", "Marte")` con un `TreeMap` y `merge(zona, 1, Integer::sum)`.

Resultado esperado:

```text
{Europa=1, Luna=1, Marte=3}
```

**E2.** Usa un `ArrayDeque` como pila de acciones: haz `push` de MOVER, DISPARAR y SALTAR, y deshazlas con `pop` mostrando cada una.

Resultado esperado:

```text
SALTAR
DISPARAR
MOVER
```

> En el primer ejercicio, `Integer::sum` es una referencia a método: suma el valor anterior y el nuevo. Lo verás en el nivel 5.

### Reto (opcional)

Recorre un `Map` con `entrySet()` y muestra cada pareja con `getKey()` y `getValue()`. Después, haz lo mismo con `forEach((piloto, puntos) -> ...)`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n3-1" data-grupo="l06-n3"><span>Sé usar <code>Set</code>, <code>Map</code> y <code>Deque</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n3-2" data-grupo="l06-n3"><span>Sé elegir la colección según el problema.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n3-3" data-grupo="l06-n3"><span>Sé usar <code>getFirst</code> y <code>getLast</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n3-4" data-grupo="l06-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/45-listas-e-iteradores/' | relative_url }}">← Listas: ArrayList e Iterator</a>
  <a href="{{ '/java/leccion06/47-clases-y-metodos-genericos/' | relative_url }}">Clases y métodos genéricos →</a>
</div>
