---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Leer datos con Scanner"
search_title: "Lección 02 · Leer datos con Scanner"
search_description: "Scanner es una clase de la biblioteca de Java. Con new Scanner(System.in) creas un objeto que lee del teclado, y con sus métodos (nextLine, nextInt…) obtienes lo que escribe el jugador. Es tu primer objeto: más adelante crearás los tuyos."
permalink: /java/leccion02/13-leer-datos-con-scanner/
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

# Leer datos con Scanner

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear un objeto `Scanner` con `new` y leer datos del teclado.
- Evitar el problema de mezclar `nextInt` y `nextLine`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 y 4.

<div class="cla-note"><strong>En una frase</strong><p><code>Scanner</code> es una clase de la biblioteca de Java. Con <code>new Scanner(System.in)</code> creas un <a href="{{ '/java/glosario/' | relative_url }}#objeto">objeto</a> que lee del teclado, y con sus <a href="{{ '/java/glosario/' | relative_url }}#metodo">métodos</a> (<code>nextLine</code>, <code>nextInt</code>…) obtienes lo que escribe el jugador. Es tu primer objeto: más adelante crearás los tuyos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/13.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/13.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el programa que pregunta el nombre y las vidas. En el centro, el teclado envía Rayo y 3 al objeto Scanner, que los entrega a nextLine y a nextInt, y de ahí pasan a las variables piloto y vidas. A la derecha, la conversación en la consola y el saludo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el programa que pregunta el nombre y las vidas. En el centro, el teclado envía Rayo y 3 al objeto Scanner, que los entrega a nextLine y a nextInt, y de ahí pasan a las variables piloto y vidas. A la derecha, la conversación en la consola y el saludo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se crea un objeto <code>Scanner</code> con <code>new</code> y se usan sus métodos <code>nextLine</code> y <code>nextInt</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El programa se para en cada lectura hasta que escribes y pulsas Intro. Lo escrito se guarda en una variable.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las dos preguntas con tus respuestas y el saludo con tus datos.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>Scanner</code> es un objeto de una clase de Java: lo creas con <code>new</code> y lees con sus métodos.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.Scanner;

public class MisionMarte {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print("Nombre del piloto: ");
        String piloto = teclado.nextLine();
        System.out.print("Vidas iniciales: ");
        int vidas = teclado.nextInt();
        System.out.println("Bienvenido, " + piloto + ". Empiezas con " + vidas + " vidas.");
        teclado.close();
    }
}
```

Ejecútalo con `java MisionMarte.java` y escribe un nombre y un número, pulsando Intro después de cada uno.

**Resultado esperado**

```text
Nombre del piloto: Rayo
Vidas iniciales: 3
Bienvenido, Rayo. Empiezas con 3 vidas.
```

`Rayo` y `3` son lo que escribes tú: el programa espera en cada `next…`.

### Línea a línea

1. `import java.util.Scanner;` permite usar la clase `Scanner`, que está en el paquete `java.util`.
2. `new Scanner(System.in)` **crea un objeto** de la clase `Scanner`: `new` llama a su **constructor**, y `System.in` es el teclado.
3. `teclado.nextLine()` lee una línea entera de texto. `teclado.nextInt()` lee un número entero. Son **métodos del objeto**: se llaman con un punto.
4. `print` (sin `ln`) deja el cursor en la misma línea, para que el jugador escriba al lado de la pregunta.
5. `teclado.close()` cierra el Scanner cuando ya no se necesita.

### La trampa de nextInt y nextLine

`nextInt()` lee el número, pero deja en espera el Intro que pulsaste. Si después llamas a `nextLine()`, recoge ese Intro vacío y parece que «se salta» la pregunta. La solución más sencilla: lee **todo** con `nextLine()` y convierte:

```java
int vidas = Integer.parseInt(teclado.nextLine());
double combustible = Double.parseDouble(teclado.nextLine());
```

Así, además, los decimales se escriben siempre con punto (`75.5`), sin depender del idioma del ordenador.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Escribir texto donde se espera un número</strong><pre><code>Vidas iniciales: tres</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.util.InputMismatchException
	at java.base/java.util.Scanner.throwFor(Scanner.java:947)
	...
	at MisionMarte.main(MisionMarte.java:9)</code></pre><p><strong>Solución:</strong> <code>nextInt()</code> no puede convertir <code>tres</code> en un número. Por ahora, escribe un número. En la lección 03 aprenderás a capturar el error y volver a preguntar.</p></div>

**Compruébalo.** ¿Qué palabra crea el objeto `Scanner`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`new`**, que llama al constructor de la clase: `new Scanner(System.in)`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la línea que crea el objeto.

```java
Scanner teclado = ___ Scanner(System.in);
```

<details markdown="1">
<summary>Ver solución</summary>

```java
Scanner teclado = new Scanner(System.in);
```

</details>

**B2.** ¿Qué método lee una línea completa de texto?

<details markdown="1">
<summary>Ver solución</summary>

`nextLine()`.

</details>

**B3.** Pregunta la base de destino y muéstrala con el mensaje `Rumbo a ` seguido de lo escrito.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.print("Base de destino: ");
String base = teclado.nextLine();
System.out.println("Rumbo a " + base);
```

</details>

### Estándar

**E1.** Pregunta el número de enemigos derribados y muestra los puntos (50 por enemigo). Lee con `nextLine` y convierte con `Integer.parseInt`. Con 4:

Resultado esperado:

```text
Enemigos derribados: 4
Puntos: 200
```

**E2.** Pregunta el nombre y el combustible (decimal). Muestra un mensaje con los dos datos. Con Cometa y 62.5:

Resultado esperado:

```text
Nombre: Cometa
Combustible: 62.5
Cometa despega con 62.5 litros
```

### Reto (opcional)

Pregunta tres puntuaciones con `nextInt()` y después el nombre con `nextLine()`. ¿Qué pasa? Arréglalo de dos formas distintas.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n5-1" data-grupo="l02-n5"><span>Sé crear un <code>Scanner</code> con <code>new</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n5-2" data-grupo="l02-n5"><span>Sé leer textos y números del teclado.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n5-3" data-grupo="l02-n5"><span>Sé evitar la trampa de <code>nextInt</code> y <code>nextLine</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n5-4" data-grupo="l02-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/12-conversiones-de-tipo/' | relative_url }}">← Conversiones de tipo</a>
  <a href="{{ '/java/leccion02/14-textos-string-y-stringbuilder/' | relative_url }}">Textos: String y StringBuilder →</a>
</div>
