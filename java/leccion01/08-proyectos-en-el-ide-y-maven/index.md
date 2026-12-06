---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Proyectos en el IDE y con Maven"
search_title: "Lección 01 · Proyectos en el IDE y con Maven"
search_description: "Un proyecto es una carpeta con tu código y su configuración. El IDE, como IntelliJ IDEA o VS Code, te ayuda a escribir, compilar y ejecutar con un clic. Maven es la herramienta estándar para organizar y construir proyectos Java: todo se configura en el archivo pom.xml."
permalink: /java/leccion01/08-proyectos-en-el-ide-y-maven/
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

# Proyectos en el IDE y con Maven

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear un proyecto Java 21 en el IDE y ejecutarlo.
- Reconocer la estructura de un proyecto Maven: `pom.xml` y `src/main/java`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 2 y 4.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#proyecto">proyecto</a> es una carpeta con tu código y su configuración. El <a href="{{ '/java/glosario/' | relative_url }}#ide">IDE</a>, como IntelliJ IDEA o VS Code, te ayuda a escribir, compilar y ejecutar con un clic. <a href="{{ '/java/glosario/' | relative_url }}#maven">Maven</a> es la herramienta estándar para organizar y construir proyectos Java: todo se configura en el archivo <code>pom.xml</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/08.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/08.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el archivo pom.xml. En el centro, el árbol del proyecto arranque: pom.xml y las carpetas src, main, java y arcade con MisionMarte.java; al lado, el botón de ejecutar del IDE y el comando mvn compile, que deja los .class en target/classes. A la derecha, la salida: *** ASTRO PIXEL *** y Proyecto Maven listo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el archivo pom.xml. En el centro, el árbol del proyecto arranque: pom.xml y las carpetas src, main, java y arcade con MisionMarte.java; al lado, el botón de ejecutar del IDE y el comando mvn compile, que deja los .class en target/classes. A la derecha, la salida: *** ASTRO PIXEL *** y Proyecto Maven listo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>El <code>pom.xml</code> describe el proyecto. <code>MisionMarte.java</code> está en <code>src/main/java/arcade</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El IDE o el comando <code>mvn compile</code> compilan el proyecto y dejan los <code>.class</code> en <code>target/classes</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p><code>*** ASTRO PIXEL ***</code> y <code>Proyecto Maven listo</code>, igual desde el IDE que desde la terminal.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un proyecto Maven tiene siempre la misma estructura, y cualquier IDE sabe abrirlo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Crear el proyecto en IntelliJ IDEA:** *File → New → Project*. Elige **Java**, *Build system* **Maven**, *JDK* **21**, nombre `arranque` y, en *Advanced Settings*, *GroupId* `es.iespuerto.arcade`. El IDE crea las carpetas y el `pom.xml`.

**En VS Code:** paleta de comandos → *Java: Create Java Project* → **Maven**, y sigue el asistente.

Después, crea la carpeta `arcade` dentro de `src/main/java` y, dentro, este archivo. Revisa que el `pom.xml` tenga, al menos, lo siguiente:

**pom.xml**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>

  <groupId>es.iespuerto.arcade</groupId>
  <artifactId>arranque</artifactId>
  <version>1.0</version>
  <packaging>jar</packaging>

  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>
</project>
```

**src/main/java/arcade/MisionMarte.java**

```java
package arcade;

/**
 * Punto de entrada del proyecto ASTRO PIXEL.
 *
 * @author Rayo
 */
public class MisionMarte {

    /**
     * Muestra la pantalla de inicio.
     *
     * @param args argumentos de la linea de comandos (no se usan)
     */
    public static void main(String[] args) {
        System.out.println("*** ASTRO PIXEL ***");
        System.out.println("Proyecto Maven listo");
    }
}
```

**Ejecutar:** en el IDE, pulsa el triángulo verde que aparece junto a `main`. Desde la terminal, en la carpeta `arranque`:

```text
mvn compile
java -cp target/classes arcade.MisionMarte
```

La primera vez, Maven descarga de internet lo que necesita: tarda un poco.

**Resultado esperado**

```text
*** ASTRO PIXEL ***
Proyecto Maven listo
```

### Línea a línea

1. `groupId`, `artifactId` y `version` identifican el proyecto: quién lo hace, cómo se llama y qué versión es.
2. `maven.compiler.release` con el valor `21` indica que se compila para Java 21. `sourceEncoding` con `UTF-8` evita problemas con las tildes.
3. Maven espera el código en `src/main/java`. Las carpetas que siguen (`arcade`) forman el [paquete]({{ '/java/glosario/' | relative_url }}#paquete) de la clase; por eso el archivo empieza con `package arcade;`.
4. `mvn compile` deja los `.class` en `target/classes`. Por eso `java` usa `-cp target/classes` y el nombre completo de la clase: `arcade.MisionMarte`.
5. Los paquetes, el classpath (`-cp`) y los JAR se ven a fondo en la lección 04. Por ahora basta con saber dónde va cada cosa.

### Estructura de un proyecto Maven

| Ruta | Qué contiene |
|---|---|
| `pom.xml` | La configuración del proyecto |
| `src/main/java` | El código del programa, organizado en paquetes |
| `src/test/java` | Las pruebas automáticas (lección 03) |
| `target` | Lo que genera Maven al compilar. No se edita ni se entrega |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Ejecutar sin el nombre del paquete</strong><pre><code>java -cp target/classes MisionMarte</code></pre><p>Resultado:</p><pre><code>Error: Could not find or load main class MisionMarte
Caused by: java.lang.ClassNotFoundException: MisionMarte</code></pre><p><strong>Solución:</strong> La clase está en el paquete <code>arcade</code>, así que su nombre completo es <code>arcade.MisionMarte</code>: <code>java -cp target/classes arcade.MisionMarte</code>.</p></div>

**Compruébalo.** ¿En qué carpeta va una clase nueva, `Creditos`, del paquete `arcade`?

<details markdown="1">
<summary>Ver respuesta</summary>

**En `src/main/java/arcade/Creditos.java`**, con `package arcade;` en la primera línea.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la propiedad que elige la versión de Java del proyecto.

```xml
<maven.compiler.release>___</maven.compiler.release>
```

<details markdown="1">
<summary>Ver solución</summary>

```xml
<maven.compiler.release>21</maven.compiler.release>
```

</details>

**B2.** Completa la primera línea de `MisionMarte.java` en el proyecto.

```java
___ arcade;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
package arcade;
```

</details>

**B3.** Crea el proyecto `arranque` en tu IDE, añade `MisionMarte.java` y ejecútalo con el botón del IDE. ¿Dónde aparece la salida?

<details markdown="1">
<summary>Ver solución</summary>

En el panel inferior del IDE: la ventana **Run** en IntelliJ IDEA o la **terminal** en VS Code.

</details>

### Estándar

**E1.** Añade al proyecto la clase `arcade.Creditos`, con su `main`, que muestre `Creado por` y tu nombre. Ejecútala desde el IDE y desde la terminal, después de `mvn compile`, con `java -cp target/classes arcade.Creditos`.

Resultado esperado:

```text
Creado por Rayo
```

**E2.** Ejecuta `mvn package` y busca el archivo nuevo de `target`: se llama como el `artifactId` y la `version`. Ejecuta tu programa con `java -cp target/arranque-1.0.jar arcade.MisionMarte`.

Resultado esperado:

```text
*** ASTRO PIXEL ***
Proyecto Maven listo
```

### Reto (opcional)

Abre el mismo proyecto en el otro IDE (si usaste IntelliJ IDEA, en VS Code, o al revés). ¿Funciona sin cambiar nada? Explica qué papel tiene el `pom.xml`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n8-1" data-grupo="l01-n8"><span>Sé crear y ejecutar un proyecto en mi IDE.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n8-2" data-grupo="l01-n8"><span>Sé qué hay en <code>pom.xml</code>, <code>src/main/java</code> y <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n8-3" data-grupo="l01-n8"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n8-4" data-grupo="l01-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/07-diagnosticar-errores/' | relative_url }}">← Diagnosticar errores</a>
  <a href="{{ '/java/leccion01/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
