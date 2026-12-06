---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Crear y consumir un JAR"
search_title: "Lección 04 · Crear y consumir un JAR"
search_description: "Un JAR es un archivo que empaqueta tus clases compiladas, como un cartucho de videojuego. Otro proyecto puede usarlo añadiéndolo a su classpath."
permalink: /java/leccion04/35-crear-y-consumir-un-jar/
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

# Crear y consumir un JAR

<div class="cla-badges"><span class="cla-badge">Nivel 9 de 9</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Empaquetar clases compiladas en un JAR.
- Usar ese JAR desde otro proyecto con el classpath.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 5: paquetes e `import`.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#jar">JAR</a> es un archivo que empaqueta tus clases compiladas, como un cartucho de videojuego. Otro proyecto puede usarlo añadiéndolo a su <a href="{{ '/java/glosario/' | relative_url }}#classpath">classpath</a>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/35.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/35.svg' | relative_url }}" alt="Tres paneles. A la izquierda, los tres comandos de la terminal. En el centro, las clases compiladas bajan hasta arcade-modelo.jar, dibujado como un cartucho, y de ahí al cliente arcade-app. A la derecha, la salida del cliente." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, los tres comandos de la terminal. En el centro, las clases compiladas bajan hasta arcade-modelo.jar, dibujado como un cartucho, y de ahí al cliente arcade-app. A la derecha, la salida del cliente.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Tres pasos en la terminal: compilar la biblioteca, crear el JAR y ejecutar el cliente con el JAR.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las clases compiladas se guardan en un archivo JAR, como en un cartucho. El cliente lo usa añadiéndolo al classpath con <code>-cp</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El cliente funciona con las clases del JAR: dispara, muestra la nave y vuelve a disparar.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un JAR reparte tus clases, y <code>-cp</code> le dice a Java dónde encontrarlas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**arcade-app/src/arcade/app/MisionMarte.java**

```java
package arcade.app;

import arcade.modelo.Arma;
import arcade.modelo.Nave;

public class MisionMarte {
    public static void main(String[] args) {
        Nave rayo = new Nave("Rayo", 3, new Arma("LASER", 10));
        System.out.println(rayo.disparar());

        rayo.recibirImpacto();
        System.out.println(rayo);

        rayo.cambiarArma(new Arma("MISIL", 25));
        System.out.println(rayo.disparar());
    }
}
```

**Compilar, empaquetar y ejecutar** (desde la carpeta `04-hangar` de la práctica guiada):

```text
javac -d arcade-modelo/out arcade-modelo/src/arcade/modelo/*.java
jar --create --file arcade-modelo.jar -C arcade-modelo/out .
javac -cp arcade-modelo.jar -d arcade-app/out arcade-app/src/arcade/app/MisionMarte.java
java -cp arcade-modelo.jar:arcade-app/out arcade.app.MisionMarte
```

En Windows, la última línea es `java -cp "arcade-modelo.jar;arcade-app/out" arcade.app.MisionMarte`.

<div class="cla-note"><strong>Antes de crear el JAR</strong><p>Completa la <a href="{{ '/java/leccion04/' | relative_url }}#practica-guiada">práctica guiada</a>. Con los TODO sin hacer, el cliente no muestra los disparos.</p></div>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/04-hangar.zip' | relative_url }}">Descargar el proyecto Hangar (04-hangar.zip)</a></div>

**Resultado esperado**

```text
Rayo dispara: LASER (10 de impacto)
Rayo | vidas: 2 | arma: LASER (10 de impacto)
Rayo dispara: MISIL (25 de impacto)
```

### Línea a línea

1. `javac -d arcade-modelo/out ...` compila la biblioteca y deja los `.class` en `out`.
2. `jar --create --file arcade-modelo.jar -C arcade-modelo/out .` mete todo lo que hay en `out` dentro del JAR.
3. `-cp arcade-modelo.jar` dice a `javac` y a `java` dónde buscar `Nave` y `Arma`.
4. En Windows, las rutas del classpath se separan con `;`. En Linux y macOS, con `:`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Compilar el cliente sin el JAR en el classpath</strong><pre><code>javac -d arcade-app/out arcade-app/src/arcade/app/MisionMarte.java</code></pre><p>Resultado:</p><pre><code>package arcade.modelo does not exist</code></pre><p><strong>Solución:</strong> Añade el JAR: <code>javac -cp arcade-modelo.jar -d arcade-app/out arcade-app/src/arcade/app/MisionMarte.java</code></p></div>

**Compruébalo.** Has cambiado `Nave.java`, pero el cliente sigue igual. ¿Qué has olvidado?

<details markdown="1">
<summary>Ver respuesta</summary>

**Volver a compilar la biblioteca y a crear el JAR.** El cliente usa el JAR, no tu archivo `.java`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el comando que crea el JAR.

```text
jar --___ --file arcade-modelo.jar -C arcade-modelo/out .
```

<details markdown="1">
<summary>Ver solución</summary>

```text
jar --create --file arcade-modelo.jar -C arcade-modelo/out .
```

</details>

**B2.** ¿Qué carácter separa las rutas del classpath en Windows?

<details markdown="1">
<summary>Ver solución</summary>

El punto y coma: `;`

</details>

**B3.** Ejecuta `jar --list --file arcade-modelo.jar`. ¿Qué archivos `.class` aparecen?

<details markdown="1">
<summary>Ver solución</summary>

`arcade/modelo/Nave.class` y `arcade/modelo/Arma.class`, además de `META-INF/MANIFEST.MF`.

</details>

### Estándar

**E1.** Añade a la biblioteca la clase `Marcador` del nivel 6 (en `arcade.modelo` y con `public`). Vuelve a crear el JAR y úsala desde el cliente para mostrar `000150`.

Resultado esperado:

```text
000150
```

**E2.** Ejecuta el cliente ya compilado **sin** el JAR en el classpath: `java -cp arcade-app/out arcade.app.MisionMarte`. Copia el error y explica qué ha pasado.

Resultado esperado:

```text
Exception in thread "main" java.lang.NoClassDefFoundError: arcade/modelo/Nave
```

### Reto (opcional)

Investiga la opción `--main-class` de `jar` y crea un JAR ejecutable del cliente que se lance con `java -jar`. Pista: el cliente necesita también las clases de la biblioteca.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n9-1" data-grupo="l04-n9"><span>Sé crear un JAR con <code>jar --create</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n9-2" data-grupo="l04-n9"><span>Sé usar un JAR con <code>-cp</code> al compilar y al ejecutar.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n9-3" data-grupo="l04-n9"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n9-4" data-grupo="l04-n9"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n9" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/herencia-simple/' | relative_url }}">← Herencia simple</a>
  <a href="{{ '/java/leccion04/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
