---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Guardar objetos: serialización"
search_title: "Lección 05 · Guardar objetos: serialización"
search_description: "Serializar es convertir un objeto en bytes para guardarlo o enviarlo; deserializar es reconstruirlo. La clase debe implementar Serializable. Al leerlo obtienes un objeto nuevo con los mismos datos."
permalink: /java/leccion05/41-serializar-objetos/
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

# Guardar objetos: serialización

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Guardar un objeto completo en un fichero con `ObjectOutputStream`.
- Recuperarlo con `ObjectInputStream` y saber qué exige `Serializable`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 4 y las clases con `toString` de la lección 04.

<div class="cla-note"><strong>En una frase</strong><p><a href="{{ '/java/glosario/' | relative_url }}#serializar">Serializar</a> es convertir un objeto en bytes para guardarlo o enviarlo; <strong>deserializar</strong> es reconstruirlo. La clase debe implementar <code>Serializable</code>. Al leerlo obtienes un objeto <strong>nuevo</strong> con los mismos datos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/41.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/41.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase Partida que implementa Serializable y el código que la guarda y la carga. En el centro, el objeto Partida con Rayo, nivel 3 y 1250 puntos entra en ObjectOutputStream y se convierte en una tira de bytes en partida.ser; ObjectInputStream crea un objeto nuevo idéntico. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase Partida que implementa Serializable y el código que la guarda y la carga. En el centro, el objeto Partida con Rayo, nivel 3 y 1250 puntos entra en ObjectOutputStream y se convierte en una tira de bytes en partida.ser; ObjectInputStream crea un objeto nuevo idéntico. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>La clase <code>Partida</code> implementa <code>Serializable</code>. Un <code>ObjectOutputStream</code> guarda el objeto entero y un <code>ObjectInputStream</code> lo recupera.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Java convierte el objeto en bytes con todos sus datos y, al leerlo, crea un objeto nuevo con esos datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La partida guardada, la cargada (iguales) y <code>Mismo objeto: false</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Serializar es guardar un objeto completo en un fichero y recuperarlo después.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.nio.file.Files;
import java.nio.file.Path;

public class MisionMarte {

    static class Partida implements Serializable {
        private static final long serialVersionUID = 1L;
        private final String piloto;
        private final int nivel;
        private final int puntos;

        Partida(String piloto, int nivel, int puntos) {
            this.piloto = piloto;
            this.nivel = nivel;
            this.puntos = puntos;
        }

        @Override
        public String toString() {
            return piloto + " | nivel " + nivel + " | " + puntos + " puntos";
        }
    }

    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Path fichero = Path.of("partida.ser");
        Partida guardada = new Partida("Rayo", 3, 1250);
        try (ObjectOutputStream out = new ObjectOutputStream(Files.newOutputStream(fichero))) {
            out.writeObject(guardada);
        }
        System.out.println("Guardada: " + guardada);

        try (ObjectInputStream in = new ObjectInputStream(Files.newInputStream(fichero))) {
            Partida cargada = (Partida) in.readObject();
            System.out.println("Cargada:  " + cargada);
            System.out.println("Mismo objeto: " + (cargada == guardada));
        }
    }
}
```

Guarda el código en `MisionMarte.java`, en una carpeta vacía, y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Guardada: Rayo | nivel 3 | 1250 puntos
Cargada:  Rayo | nivel 3 | 1250 puntos
Mismo objeto: false
```

### Línea a línea

1. `implements Serializable` marca la clase como serializable. Es una interfaz sin métodos: las interfaces se ven en la lección 07.
2. `serialVersionUID` identifica la versión de la clase. Si cambias la clase y no coincide, Java no podrá leer los ficheros antiguos.
3. `writeObject(guardada)` guarda el objeto con todos sus atributos.
4. `readObject()` devuelve un `Object`; el cast `(Partida)` lo convierte al tipo real. Puede lanzar `ClassNotFoundException`.
5. `cargada == guardada` es `false`: es otro objeto con los mismos datos.
6. La serialización de Java solo la entiende Java. Para intercambiar datos con otros programas se usa JSON o XML (lección 06) o una base de datos (lecciones 08 y 09).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Guardar un objeto que no es Serializable</strong><pre><code>static class Partida {   // sin implements Serializable</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.io.NotSerializableException: MisionMarte$Partida
	at java.base/java.io.ObjectOutputStream.writeObject0(ObjectOutputStream.java:1200)
	...</code></pre><p><strong>Solución:</strong> Añade <code>implements Serializable</code> a la clase. Todos sus atributos deben ser también serializables (<code>String</code> y los tipos primitivos lo son).</p></div>

**Compruébalo.** ¿Qué hace la palabra `transient` delante de un atributo?

<details markdown="1">
<summary>Ver respuesta</summary>

**Lo excluye de la serialización.** Al cargar el objeto, ese atributo tendrá su valor por defecto (0, `false` o `null`).

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la cabecera de la clase.

```java
static class Partida implements ___ {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
static class Partida implements Serializable {
```

</details>

**B2.** ¿Qué método de `ObjectInputStream` recupera el objeto?

<details markdown="1">
<summary>Ver solución</summary>

`readObject()`, seguido de un cast al tipo de la clase.

</details>

**B3.** Guarda una segunda partida, `new Partida("Nova", 5, 2100)`, en el mismo fichero, justo después de la primera.

<details markdown="1">
<summary>Ver solución</summary>

```java
out.writeObject(new Partida("Nova", 5, 2100));
```

</details>

### Estándar

**E1.** Lee las dos partidas del ejercicio anterior y muestra la que tiene más puntos.

Resultado esperado:

```text
Mejor: Nova | nivel 5 | 2100 puntos
```

**E2.** Guarda un array `Partida[]` con tres partidas en un solo `writeObject` y recupéralo. Muestra cuántas hay.

Resultado esperado:

```text
Partidas cargadas: 3
```

> Un array de objetos serializables también es serializable.

### Reto (opcional)

Añade un atributo `transient int vidasRestantes` a `Partida`, guárdala con 2 vidas y comprueba qué valor tiene al cargarla.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n6-1" data-grupo="l05-n6"><span>Sé hacer serializable una clase.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n6-2" data-grupo="l05-n6"><span>Sé guardar y cargar un objeto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n6-3" data-grupo="l05-n6"><span>Sé por qué el objeto cargado es otro.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n6-4" data-grupo="l05-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/40-acceso-aleatorio/' | relative_url }}">← Acceso aleatorio con RandomAccessFile</a>
  <a href="{{ '/java/leccion05/42-crear-una-ventana-javafx/' | relative_url }}">Crear una ventana con JavaFX y Scene Builder →</a>
</div>
