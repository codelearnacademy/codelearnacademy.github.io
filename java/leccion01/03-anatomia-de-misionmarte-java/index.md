---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Anatomía de MisionMarte.java"
search_title: "Lección 01 · Anatomía de MisionMarte.java"
search_description: "Todo programa Java está dentro de una clase. Al ejecutarlo, Java busca el método main y ejecuta sus sentencias en orden, de arriba abajo. Cada sentencia termina en ; y cada bloque va entre llaves { }."
permalink: /java/leccion01/03-anatomia-de-misionmarte-java/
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

# Anatomía de MisionMarte.java

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Reconocer las partes de un programa: clase, método `main`, bloques y sentencias.
- Mostrar mensajes con `println` y `print`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 y 2: el JDK funcionando.

<div class="cla-note"><strong>En una frase</strong><p>Todo programa Java está dentro de una <a href="{{ '/java/glosario/' | relative_url }}#clase">clase</a>. Al ejecutarlo, Java busca el <a href="{{ '/java/glosario/' | relative_url }}#metodo-main">método main</a> y ejecuta sus <a href="{{ '/java/glosario/' | relative_url }}#sentencia">sentencias</a> en orden, de arriba abajo. Cada sentencia termina en <code>;</code> y cada <a href="{{ '/java/glosario/' | relative_url }}#bloque">bloque</a> va entre llaves <code>{ }</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/03.svg' | relative_url }}" alt="Tres paneles. A la izquierda, MisionMarte.java con tres zonas de colores: la clase, el método main y las sentencias. En el centro, tres cajas, una dentro de otra: class MisionMarte, main y las cuatro sentencias numeradas, con una flecha hacia abajo que indica que se ejecutan en orden. A la derecha, la salida: el título, Piloto: Rayo y Pulsa START para despegar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, MisionMarte.java con tres zonas de colores: la clase, el método main y las sentencias. En el centro, tres cajas, una dentro de otra: class MisionMarte, main y las cuatro sentencias numeradas, con una flecha hacia abajo que indica que se ejecutan en orden. A la derecha, la salida: el título, Piloto: Rayo y Pulsa START para despegar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una clase, <code>MisionMarte</code>; dentro, el método <code>main</code>; dentro de <code>main</code>, cuatro sentencias.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Java empieza por <code>main</code> y ejecuta las sentencias en orden, de arriba abajo. <code>print</code> no salta de línea; <code>println</code>, sí.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Tres líneas: el título, <code>Piloto: Rayo</code> y <code>Pulsa START para despegar</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Clase, método <code>main</code> y sentencias que acaban en <code>;</code>, unas dentro de otras como cajas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("*** ASTRO PIXEL ***");
        System.out.print("Piloto: ");
        System.out.println("Rayo");
        System.out.println("Pulsa START para despegar");
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo desde una terminal abierta en esa carpeta con `java MisionMarte.java`.

**Resultado esperado**

```text
*** ASTRO PIXEL ***
Piloto: Rayo
Pulsa START para despegar
```

### Línea a línea

1. `public class MisionMarte { ... }` es la **clase**. Su nombre coincide con el del archivo: `MisionMarte.java`.
2. `public static void main(String[] args) { ... }` es el método **main**, el punto de entrada: Java empieza siempre por aquí. Cópialo tal cual; cada palabra la entenderás en lecciones posteriores.
3. Dentro de `main` hay cuatro **sentencias**. Se ejecutan en orden y cada una termina en `;`.
4. `print` escribe sin saltar de línea y `println` salta de línea al final. Por eso `Piloto: ` y `Rayo` salen en la misma línea.
5. Las **llaves** abren y cierran bloques: el de la clase y el de `main`. Cada `{` necesita su `}`. Sangra con 4 espacios lo que va dentro, para ver qué está dentro de qué.
6. Java distingue mayúsculas y minúsculas: `System` no es lo mismo que `system`.

### Cómo se escriben los nombres

| Qué | Estilo | Ejemplo |
|---|---|---|
| Clase | Cada palabra empieza en mayúscula (*UpperCamelCase*) | `MisionMarte`, `PantallaInicio` |
| Método | Empieza en minúscula; las demás palabras, en mayúscula (*lowerCamelCase*) | `main`, `println`, `mostrarTitulo` |
| Archivo | El nombre de la clase pública, más `.java` | `MisionMarte.java` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: La clase no se llama como el archivo</strong><pre><code>// archivo MisionMarte.java
public class Mision {
    ...
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:1: error: class Mision is public, should be declared in a file named Mision.java</code></pre><p><strong>Solución:</strong> Cambia el nombre de la clase a <code>MisionMarte</code> o renombra el archivo. Este error lo da <code>javac</code> (nivel 4). Con <code>java MisionMarte.java</code> el programa llega a ejecutarse, pero respeta siempre la regla: los proyectos se compilan con <code>javac</code>.</p></div>

**Compruébalo.** Si cambias el `print` de `Piloto: ` por `println`, ¿cuántas líneas tiene la salida?

<details markdown="1">
<summary>Ver respuesta</summary>

**4.** `Piloto: ` y `Rayo` salen en líneas distintas.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la sentencia que muestra el título.

```java
System.out.___("*** ASTRO PIXEL ***");
```

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println("*** ASTRO PIXEL ***");
```

</details>

**B2.** Completa la cabecera del método por el que empieza el programa.

```java
public static void ___(String[] args) {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
public static void main(String[] args) {
```

</details>

**B3.** Añade una sentencia para que la última línea de la salida sea `Vidas: 3`.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println("Vidas: 3");
```

</details>

### Estándar

**E1.** Escribe un programa `MisionMarte` que muestre este marco para la pantalla de inicio, con una sentencia por línea:

Resultado esperado:

```text
+---------------+
|  ASTRO PIXEL  |
+---------------+
```

**E2.** Consigue esta salida con tres sentencias: dos `print` y un `println`.

Resultado esperado:

```text
Nivel: 1 | Vidas: 3 | Puntos: 0
```

### Reto (opcional)

Dibuja la nave de ASTRO PÍXEL en arte ASCII, con al menos 4 líneas. Pista: para mostrar una barra invertida `\` dentro de un texto, escribe `\\`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n3-1" data-grupo="l01-n3"><span>Sé señalar la clase, el método <code>main</code> y las sentencias.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n3-2" data-grupo="l01-n3"><span>Sé la diferencia entre <code>print</code> y <code>println</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n3-3" data-grupo="l01-n3"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n3-4" data-grupo="l01-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/02-instalar-y-comprobar-el-jdk/' | relative_url }}">← Instalar y comprobar el JDK</a>
  <a href="{{ '/java/leccion01/04-compilar-y-ejecutar/' | relative_url }}">Compilar y ejecutar →</a>
</div>
