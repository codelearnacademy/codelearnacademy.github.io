---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Diagnosticar errores"
search_title: "Lección 01 · Diagnosticar errores"
search_description: "Un error de compilación lo detecta javac antes de ejecutar: el programa ni siquiera arranca. Un error de ejecución aparece con el programa en marcha y lo detiene: Java lanza una excepción. En los dos casos, el mensaje dice dónde (archivo y línea) y qué ha pasado."
permalink: /java/leccion01/07-diagnosticar-errores/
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

# Diagnosticar errores

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir un error de compilación de un error de ejecución.
- Leer un mensaje de error: archivo, línea y causa.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 4.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#error-de-compilacion">error de compilación</a> lo detecta <code>javac</code> antes de ejecutar: el programa ni siquiera arranca. Un <a href="{{ '/java/glosario/' | relative_url }}#error-de-ejecucion">error de ejecución</a> aparece con el programa en marcha y lo detiene: Java lanza una <a href="{{ '/java/glosario/' | relative_url }}#excepcion">excepción</a>. En los dos casos, el mensaje dice <strong>dónde</strong> (archivo y línea) y <strong>qué</strong> ha pasado.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/07.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/07.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el programa que reparte el combustible entre las etapas. En el centro, dos caminos: uno se detiene en javac por un error de compilación, porque falta un punto y coma; el otro pasa javac, pero se detiene durante la ejecución por una división entre cero. A la derecha, la salida correcta: 90, 3 y 30." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el programa que reparte el combustible entre las etapas. En el centro, dos caminos: uno se detiene en javac por un error de compilación, porque falta un punto y coma; el otro pasa javac, pero se detiene durante la ejecución por una división entre cero. A la derecha, la salida correcta: 90, 3 y 30.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>El programa divide 90 de combustible entre 3 etapas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Si falta un <code>;</code>, <code>javac</code> se para: es un error de compilación. Si divides entre 0, compila, pero se detiene al ejecutarse: es un error de ejecución.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Con el código correcto: 90, 3 y 30. Con un error, el mensaje dice el archivo, la línea y la causa.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Lee primero la línea del error y corrige el primer error antes que los demás.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("Combustible total: " + 90);
        System.out.println("Etapas: " + 3);
        System.out.println("Combustible por etapa: " + 90 / 3);
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo desde una terminal abierta en esa carpeta con `java MisionMarte.java`.

**Resultado esperado**

```text
Combustible total: 90
Etapas: 3
Combustible por etapa: 30
```

### Línea a línea

1. `"Combustible total: " + 90` une el texto y el número: sale `Combustible total: 90`.
2. En `"Combustible por etapa: " + 90 / 3`, la división se hace antes que la unión, porque `/` va antes que `+`. Sale `30`.
3. Para leer un error, busca primero `MisionMarte.java:4`: el archivo y la **línea**. Después lee la causa.
4. Corrige **el primer error** y vuelve a compilar: a veces un solo fallo produce varios mensajes, o esconde otros.

### Errores frecuentes y su mensaje

| Qué falla | Tipo de error | Mensaje |
|---|---|---|
| Falta el `;` | Compilación | `error: ';' expected` |
| `printn` en lugar de `println` | Compilación | `error: cannot find symbol` |
| `system` en minúscula | Compilación | `error: package system does not exist` |
| Falta la comilla de cierre | Compilación | `error: unclosed string literal` |
| `Main` en lugar de `main` | Al ejecutar | `Error: Main method not found in class MisionMarte` |
| Dividir un entero entre 0 | Ejecución | `java.lang.ArithmeticException: / by zero` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Dividir entre cero</strong><pre><code>System.out.println("Combustible total: " + 90);
System.out.println("Combustible por etapa: " + 90 / 0);</code></pre><p>Resultado:</p><pre><code>Combustible total: 90
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at MisionMarte.main(MisionMarte.java:4)</code></pre><p><strong>Solución:</strong> Compila sin problemas, pero falla al ejecutarse. La primera línea sí sale; el programa se detiene en la línea 4. Un entero no se puede dividir entre 0: en la lección 03 aprenderás a comprobar el divisor con <code>if</code>.</p></div>

**Compruébalo.** El compilador dice `MisionMarte.java:5: error: ';' expected`. ¿Dónde miras primero?

<details markdown="1">
<summary>Ver respuesta</summary>

**En la línea 5.** El símbolo `^` del mensaje señala el punto exacto donde falta el punto y coma.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Clasifica estos dos fallos: *falta un `;`* y *dividir entre 0*. ¿Cuál es de compilación y cuál de ejecución?

<details markdown="1">
<summary>Ver solución</summary>

Falta un `;`: **compilación**. Dividir entre 0: **ejecución**.

</details>

**B2.** Corrige la sentencia: tiene dos errores.

```java
system.out.println("Etapas: " + 3)
```

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println("Etapas: " + 3);
```

</details>

**B3.** Este programa compila, pero al ejecutarlo sale `Error: Main method not found in class MisionMarte`. ¿Qué está mal?

```java
public static void Main(String[] args) {
```

<details markdown="1">
<summary>Ver solución</summary>

`Main` está en mayúscula. Debe ser `main`: Java distingue mayúsculas y minúsculas.

</details>

### Estándar

**E1.** Este programa tiene tres errores. Compílalo, lee los mensajes y corrígelos de uno en uno, empezando por el primero:

```java
public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("Nivel 1)
        System.out.printn("Vidas: " + 3);
        system.out.println("Puntos: " + 0);
    }
}
```

Resultado esperado:

```text
Nivel 1
Vidas: 3
Puntos: 0
```

**E2.** Añade al final de `main` la sentencia `System.out.println("Reserva: " + 90 % 0);`. ¿Compila? ¿Qué pasa al ejecutar? Copia la última línea del mensaje.

Resultado esperado:

```text
	at MisionMarte.main(MisionMarte.java:6)
```

> En el primer ejercicio, la primera compilación solo muestra 1 error: la comilla sin cerrar esconde los otros dos. Cuando la corriges, aparecen los demás. Por eso se corrige de uno en uno.

### Reto (opcional)

Busca qué significan las dos líneas que acompañan a `error: cannot find symbol`: `symbol:` y `location:`. Explícalas con tus palabras y pon un ejemplo propio.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n7-1" data-grupo="l01-n7"><span>Sé distinguir un error de compilación de uno de ejecución.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n7-2" data-grupo="l01-n7"><span>Sé encontrar en el mensaje el archivo y la línea del error.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n7-3" data-grupo="l01-n7"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n7-4" data-grupo="l01-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/06-comentarios-y-javadoc/' | relative_url }}">← Comentarios y Javadoc</a>
  <a href="{{ '/java/leccion01/08-proyectos-en-el-ide-y-maven/' | relative_url }}">Proyectos en el IDE y con Maven →</a>
</div>
