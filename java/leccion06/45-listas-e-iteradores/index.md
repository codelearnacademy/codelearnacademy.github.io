---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Listas: ArrayList e Iterator"
search_title: "Lección 06 · Listas: ArrayList e Iterator"
search_description: "Una lista es como un array que crece y se encoge. List<String> dice que guarda textos; new ArrayList<>() crea la lista. Un iterador la recorre elemento a elemento y es la forma segura de borrar mientras recorres."
permalink: /java/leccion06/45-listas-e-iteradores/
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

# Listas: ArrayList e Iterator

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar una `List` para guardar, consultar, cambiar y quitar elementos.
- Recorrer una lista con un `Iterator` y borrar mientras se recorre.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1 y los objetos de las lecciones 02 y 04.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#lista">lista</a> es como un array que <strong>crece y se encoge</strong>. <code>List&lt;String&gt;</code> dice que guarda textos; <code>new ArrayList&lt;&gt;()</code> crea la lista. Un <a href="{{ '/java/glosario/' | relative_url }}#iterador">iterador</a> la recorre elemento a elemento y es la forma segura de borrar mientras recorres.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/45.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/45.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con la ArrayList y el Iterator. En el centro, una fila de casillas que crece de 3 a 4 naves al añadir Astra en la posición 1; después se quita Cometa, se cambia Rayo por Rayo X y un iterador recorre la lista y saca a Astra. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con la ArrayList y el Iterator. En el centro, una fila de casillas que crece de 3 a 4 naves al añadir Astra en la posición 1; después se quita Cometa, se cambia Rayo por Rayo X y un iterador recorre la lista y saca a Astra. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una <code>ArrayList</code> con las naves del escuadrón: se añaden, se consultan, se cambian y se quitan. Un <code>Iterator</code> borra mientras recorre.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>La lista crece y se encoge sola, a diferencia de un array. <code>Iterator.remove()</code> borra sin romper el recorrido.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La lista con 4 naves, la primera, que Nova está, la lista tras los cambios y la lista sin las naves que empiezan por A.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una <code>List</code> es un array que crece; para borrar mientras la recorres, usa un <code>Iterator</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class MisionMarte {
    public static void main(String[] args) {
        List<String> escuadron = new ArrayList<>();
        escuadron.add("Rayo");
        escuadron.add("Cometa");
        escuadron.add("Nova");
        escuadron.add(1, "Astra");
        System.out.println(escuadron + " | tamano: " + escuadron.size());
        System.out.println("Primera: " + escuadron.get(0));
        System.out.println("Esta Nova: " + escuadron.contains("Nova"));

        escuadron.remove("Cometa");
        escuadron.set(0, "Rayo X");
        System.out.println(escuadron);

        Iterator<String> it = escuadron.iterator();
        while (it.hasNext()) {
            String nave = it.next();
            if (nave.startsWith("A")) {
                it.remove();
            }
        }
        System.out.println("Sin las que empiezan por A: " + escuadron);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
[Rayo, Astra, Cometa, Nova] | tamano: 4
Primera: Rayo
Esta Nova: true
[Rayo X, Astra, Nova]
Sin las que empiezan por A: [Rayo X, Nova]
```

### Línea a línea

1. `List<String> escuadron = new ArrayList<>();` crea una lista vacía de textos. Se declara con la **interfaz** `List` y se crea con la **clase** `ArrayList`.
2. `add("Rayo")` añade al final y `add(1, "Astra")`, en la posición 1, desplazando a los demás.
3. `get(0)` da el primero, `size()` cuántos hay y `contains` si está. `println(lista)` la muestra entre corchetes.
4. `remove("Cometa")` quita ese elemento y `set(0, "Rayo X")` cambia el de la posición 0.
5. `iterator()` da un `Iterator`: `hasNext()` pregunta si quedan elementos, `next()` da el siguiente y `remove()` borra el último que dio.
6. Las listas guardan objetos, no tipos primitivos: `List<Integer>`, no `List<int>`. Java convierte solo entre `int` e `Integer`.

### Listas que no se pueden cambiar

`List.of("Rayo", "Nova")` crea una lista **inmutable**: es rápida y segura, pero `add` o `remove` lanzan `UnsupportedOperationException`. Si necesitas cambiarla, cópiala: `new ArrayList<>(List.of(...))`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Borrar dentro de un for-each</strong><pre><code>for (String n : e) {
    if (n.startsWith("A")) {
        e.remove(n);
    }
}</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1095)
	...</code></pre><p><strong>Solución:</strong> No se puede cambiar una lista mientras un <code>for-each</code> la recorre. Usa un <code>Iterator</code> con <code>it.remove()</code>, o <code>e.removeIf(n -&gt; n.startsWith("A"))</code> (nivel 5).</p></div>

**Compruébalo.** Después de `add(1, "Astra")`, ¿en qué posición está Cometa?

<details markdown="1">
<summary>Ver respuesta</summary>

**En la 2.** Estaba en la 1 y Astra la ha desplazado.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para crear una lista de enteros.

```java
List<___> puntos = new ArrayList<>();
```

<details markdown="1">
<summary>Ver solución</summary>

```java
List<Integer> puntos = new ArrayList<>();
```

</details>

**B2.** ¿Qué método devuelve cuántos elementos tiene una lista?

<details markdown="1">
<summary>Ver solución</summary>

`size()`.

</details>

**B3.** Añade 1250 y 980 a la lista `puntos` y muestra la suma de los dos con `get`.

<details markdown="1">
<summary>Ver solución</summary>

```java
puntos.add(1250);
puntos.add(980);
System.out.println(puntos.get(0) + puntos.get(1));
```

</details>

### Estándar

**E1.** Crea una lista con las puntuaciones 1250, 300, 980, 450 y 1430 y, con un `Iterator`, quita las menores de 500. Muestra la lista resultante.

Resultado esperado:

```text
[1250, 980, 1430]
```

**E2.** Pide nombres con `Scanner` y añádelos a una lista hasta que se escriba `FIN`. Muestra cuántos hay y el último. Con Rayo, Nova y FIN:

Resultado esperado:

```text
Pilotos: 2
Ultimo: Nova
```

### Reto (opcional)

Investiga `ListIterator`, que permite recorrer una lista hacia atrás y cambiar elementos con `set`. Úsalo para poner en mayúsculas todos los nombres del escuadrón.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n2-1" data-grupo="l06-n2"><span>Sé crear una <code>List</code> y usar <code>add</code>, <code>get</code>, <code>set</code>, <code>remove</code> y <code>size</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n2-2" data-grupo="l06-n2"><span>Sé recorrer una lista con un <code>Iterator</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n2-3" data-grupo="l06-n2"><span>Sé borrar sin provocar <code>ConcurrentModificationException</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n2-4" data-grupo="l06-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/44-matrices-y-arrays/' | relative_url }}">← Matrices y la clase Arrays</a>
  <a href="{{ '/java/leccion06/46-elegir-entre-list-set-y-map/' | relative_url }}">Set, Map y Deque: elegir la colección →</a>
</div>
