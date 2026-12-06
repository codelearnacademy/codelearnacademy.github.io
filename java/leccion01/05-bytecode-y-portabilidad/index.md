---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Bytecode y portabilidad"
search_title: "Lección 01 · Bytecode y portabilidad"
search_description: "El bytecode no es código de ningún procesador: son instrucciones para la JVM. Por eso el mismo MisionMarte.class funciona en cualquier sistema que tenga una JVM. Es la portabilidad de Java: «escribe una vez, ejecuta en cualquier parte»."
permalink: /java/leccion01/05-bytecode-y-portabilidad/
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

# Bytecode y portabilidad

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Ver el bytecode de un programa con `javap -c`.
- Explicar por qué el mismo `.class` funciona en Windows, Linux y macOS.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 4.

<div class="cla-note"><strong>En una frase</strong><p>El bytecode no es código de ningún procesador: son instrucciones para la JVM. Por eso el mismo <code>MisionMarte.class</code> funciona en cualquier sistema que tenga una JVM. Es la <a href="{{ '/java/glosario/' | relative_url }}#portabilidad">portabilidad</a> de Java: «escribe una vez, ejecuta en cualquier parte».</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/05.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/05.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la terminal con javac y javap -c. En el centro, un único cartucho, MisionMarte.class, del que salen tres flechas hacia tres pantallas: Windows, Linux y macOS, cada una con su JVM. A la derecha, el bytecode del método main: getstatic, ldc, invokevirtual y return." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la terminal con javac y javap -c. En el centro, un único cartucho, MisionMarte.class, del que salen tres flechas hacia tres pantallas: Windows, Linux y macOS, cada una con su JVM. A la derecha, el bytecode del método main: getstatic, ldc, invokevirtual y return.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>javap -c MisionMarte</code> abre el <code>.class</code> y muestra su bytecode.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El mismo <code>MisionMarte.class</code> funciona en Windows, Linux y macOS, porque cada sistema tiene su propia JVM.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las instrucciones de la JVM: <code>getstatic</code> (la consola), <code>ldc</code> (el texto), <code>invokevirtual</code> (llamar a <code>println</code>) y <code>return</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> El bytecode es para la JVM, no para tu procesador. Por eso Java es portable.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("Rumbo a Marte");
    }
}
```

**Compilar, ejecutar y ver el bytecode:**

```text
javac MisionMarte.java
java MisionMarte
javap -c MisionMarte
```

`java MisionMarte` muestra `Rumbo a Marte`. Después, `javap -c` lee el `.class` y enseña su bytecode.

**Resultado esperado**

```text
Compiled from "MisionMarte.java"
public class MisionMarte {
  public MisionMarte();
    Code:
       0: aload_0
       1: invokespecial #1                  // Method java/lang/Object."<init>":()V
       4: return

  public static void main(java.lang.String[]);
    Code:
       0: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;
       3: ldc           #13                 // String Rumbo a Marte
       5: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       8: return
}
```

### Línea a línea

1. `javap` viene con el JDK: lee un `.class` y muestra su contenido de forma legible. La opción `-c` pide el bytecode de cada método.
2. `getstatic` busca `System.out`, la consola.
3. `ldc` carga el texto `"Rumbo a Marte"`.
4. `invokevirtual` llama a `println` con ese texto, y `return` termina `main`.
5. Arriba aparece `public MisionMarte();`: es un constructor que `javac` añade solo. Lo entenderás en la lección 04.
6. No hace falta memorizar estas instrucciones. Basta con saber que el `.class` contiene instrucciones para la JVM, no para tu procesador.

### Cada Java tiene su versión de bytecode

`javap -v MisionMarte` muestra, entre otras cosas, la línea `major version: 65`: es el bytecode de **Java 21**. Una JVM puede ejecutar bytecode de su versión o de versiones anteriores, pero no de versiones más nuevas.

| Java | `major version` |
|---|---|
| 17 | 61 |
| 21 | 65 |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Ejecutar con una JVM más antigua</strong><pre><code>java MisionMarte   # compilado con un JDK más nuevo que la JVM</code></pre><p>Resultado:</p><pre><code>Error: LinkageError occurred while loading main class MisionMarte
	java.lang.UnsupportedClassVersionError: MisionMarte has been compiled by a more recent version of the Java Runtime (class file version 66.0), this version of the Java Runtime only recognizes class file versions up to 65.0</code></pre><p><strong>Solución:</strong> Es lo que responde Java 21 (versión 65) ante un <code>.class</code> de Java 22 (versión 66). Ejecuta con la misma versión con la que compilaste, o con una más nueva. Compruébalo con <code>java -version</code> y <code>javac -version</code>.</p></div>

**Compruébalo.** Compilas en Windows y copias `MisionMarte.class` a un ordenador con Linux y Java 21. ¿Hay que volver a compilar?

<details markdown="1">
<summary>Ver respuesta</summary>

**No.** El bytecode es el mismo en todos los sistemas: basta con `java MisionMarte`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el comando que muestra el bytecode.

```text
javap ___ MisionMarte
```

<details markdown="1">
<summary>Ver solución</summary>

```text
javap -c MisionMarte
```

</details>

**B2.** ¿Qué instrucción del bytecode carga el texto que se va a mostrar?

<details markdown="1">
<summary>Ver solución</summary>

`ldc`, que carga el texto `"Rumbo a Marte"`.

</details>

**B3.** Añade la sentencia `System.out.println("Etapa 1");`, vuelve a compilar y mira el bytecode. ¿Qué tres instrucciones se repiten?

<details markdown="1">
<summary>Ver solución</summary>

`getstatic`, `ldc` e `invokevirtual`: se repiten una vez por cada `println`.

</details>

### Estándar

**E1.** Ejecuta `javap -v MisionMarte` y busca la línea `major version`. ¿Qué número sale con Java 21?

Resultado esperado:

```text
  major version: 65
```

**E2.** Pide a un compañero con otro sistema operativo (o usa otro equipo del aula) que ejecute tu `MisionMarte.class` sin volver a compilarlo. Anota los dos sistemas.

Resultado esperado:

```text
Rumbo a Marte
```

### Reto (opcional)

Compila con `javac --release 17 MisionMarte.java` y mira otra vez el `major version`. ¿Qué número sale? ¿Para qué te serviría compilar así?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n5-1" data-grupo="l01-n5"><span>Sé ver el bytecode con <code>javap -c</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n5-2" data-grupo="l01-n5"><span>Sé explicar por qué Java es portable.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n5-3" data-grupo="l01-n5"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n5-4" data-grupo="l01-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/04-compilar-y-ejecutar/' | relative_url }}">← Compilar y ejecutar</a>
  <a href="{{ '/java/leccion01/06-comentarios-y-javadoc/' | relative_url }}">Comentarios y Javadoc →</a>
</div>
