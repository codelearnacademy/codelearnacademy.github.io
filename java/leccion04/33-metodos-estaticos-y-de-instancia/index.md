---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Métodos estáticos y de instancia"
search_title: "Lección 04 · Métodos estáticos y de instancia"
search_description: "Un método de instancia trabaja con los datos de un objeto (los puntos de un jugador). Un método static pertenece a la clase y no necesita ningún objeto, como Math.max o Nave.MAX_VIDAS."
permalink: /java/leccion04/33-metodos-estaticos-y-de-instancia/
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

# Métodos estáticos y de instancia

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 9</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir lo que pertenece a la clase (`static`) de lo que pertenece a cada objeto.
- Llamar a métodos estáticos con el nombre de la clase.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 2 y 3.

<div class="cla-note"><strong>En una frase</strong><p>Un método de instancia trabaja con los datos de <strong>un objeto</strong> (los puntos de un jugador). Un método <a href="{{ '/java/glosario/' | relative_url }}#static">static</a> pertenece a <strong>la clase</strong> y no necesita ningún objeto, como <code>Math.max</code> o <code>Nave.MAX_VIDAS</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/33.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/33.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase Marcador. En el centro, una caja static con creados = 2 unida a dos marcadores, con 150 y 40 puntos. A la derecha, la salida: 000150, 000040 y Marcadores creados: 2." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase Marcador. En el centro, una caja static con creados = 2 unida a dos marcadores, con 150 y 40 puntos. A la derecha, la salida: 000150, 000040 y Marcadores creados: 2.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>Marcador</code> tiene un dato <code>static</code>, <code>creados</code>, y otro normal, <code>puntos</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada marcador tiene sus propios puntos: 150 y 40. En cambio, <code>creados</code> es uno solo para toda la clase y cuenta cuántos marcadores hay.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los puntos de cada jugador con 6 cifras y el número de marcadores creados: 2.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>static</code> pertenece a la clase; lo demás, a cada objeto.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        Marcador jugador1 = new Marcador();
        Marcador jugador2 = new Marcador();

        jugador1.sumar(150);
        jugador2.sumar(40);

        System.out.println(Marcador.formatear(jugador1.getPuntos()));
        System.out.println(Marcador.formatear(jugador2.getPuntos()));
        System.out.println("Marcadores creados: " + Marcador.getCreados());
    }
}

class Marcador {
    private static int creados = 0;   // compartido por todos los marcadores
    private int puntos = 0;           // cada marcador tiene el suyo

    Marcador() {
        creados++;
    }

    void sumar(int cantidad) {        // de instancia: usa los puntos de ESTE marcador
        puntos += cantidad;
    }

    int getPuntos() {
        return puntos;
    }

    static String formatear(int puntos) {   // estático: no necesita ningún marcador
        return String.format("%06d", puntos);
    }

    static int getCreados() {
        return creados;
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo con `java MisionMarte.java`. Desde JDK 11 no hace falta compilar antes con `javac` cuando todo está en un solo archivo.

**Resultado esperado**

```text
000150
000040
Marcadores creados: 2
```

### Línea a línea

1. `puntos` no es `static`: **cada marcador tiene el suyo** (150 y 40).
2. `creados` es `static`: hay **uno solo** para toda la clase. Cada `new Marcador()` le suma 1.
3. `jugador1.sumar(150)` se llama sobre un objeto. `Marcador.formatear(...)` se llama con el nombre de la clase.
4. `String.format("%06d", puntos)` escribe el número con 6 cifras, como en las máquinas recreativas. También es un método estático, de la clase `String`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Llamar a un método de instancia con el nombre de la clase</strong><pre><code>Marcador.sumar(10);</code></pre><p>Resultado:</p><pre><code>non-static method sumar(int) cannot be referenced from a static context</code></pre><p><strong>Solución:</strong> <code>sumar</code> necesita saber <strong>qué</strong> marcador suma. Llámalo sobre un objeto: <code>jugador1.sumar(10);</code></p></div>

**Compruébalo.** Si creas un tercer marcador, ¿qué muestra `Marcador.getCreados()`?

<details markdown="1">
<summary>Ver respuesta</summary>

**3.** `creados` es compartido: cada `new Marcador()` lo aumenta.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la llamada para mostrar los puntos con 6 cifras.

```java
System.out.println(Marcador.___(jugador1.getPuntos()));
```

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(Marcador.formatear(jugador1.getPuntos()));
```

</details>

**B2.** Clasifica estos métodos en «de instancia» o «estático»: `sumar`, `getPuntos`, `formatear`, `getCreados`.

<details markdown="1">
<summary>Ver solución</summary>

De instancia: `sumar` y `getPuntos`. Estáticos: `formatear` y `getCreados`.

</details>

**B3.** En el nivel 5, `Nave.MAX_VIDAS` es `public static final`. ¿Cómo muestras su valor desde `MisionMarte` sin crear ninguna nave?

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(Nave.MAX_VIDAS);
```

</details>

### Estándar

**E1.** Añade un campo `static int record`. En `sumar`, si los puntos superan el récord, actualízalo. Prueba: jugador1 suma 150; jugador2 suma 40 y después 200. Muestra el récord con `formatear`.

Resultado esperado:

```text
RECORD 000240
```

**E2.** Escribe `Marcador.sumar(10);` en `main` y compila. Copia el error, explica qué significa y corrígelo.

Resultado esperado:

```text
non-static method sumar(int) cannot be referenced from a static context
```

### Reto (opcional)

Crea una clase `Dado` con un método estático `tirar(int caras)` que devuelva un número aleatorio entre 1 y `caras`. Investiga `java.util.Random`. Simula 5 tiradas de un dado de 6 caras.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n6-1" data-grupo="l04-n6"><span>Sé cuándo un dato debe ser <code>static</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n6-2" data-grupo="l04-n6"><span>Sé llamar a un método estático y a uno de instancia.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n6-3" data-grupo="l04-n6"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n6-4" data-grupo="l04-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/32-paquetes-visibilidad-e-importaciones/' | relative_url }}">← Paquetes, visibilidad e importaciones</a>
  <a href="{{ '/java/leccion04/34-composicion-entre-objetos/' | relative_url }}">Composición entre objetos →</a>
</div>
