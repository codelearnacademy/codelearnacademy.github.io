---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Composición entre objetos"
search_title: "Lección 04 · Composición entre objetos"
search_description: "Una nave tiene un arma. Eso es composición: un objeto guarda otro y le delega parte del trabajo. Si cambias el arma, la nave dispara distinto sin tocar su código."
permalink: /java/leccion04/34-composicion-entre-objetos/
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

# Composición entre objetos

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 9</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Reconocer una relación «tiene un».
- Hacer que un objeto delegue trabajo en otro y rechazar colaboradores nulos.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 4.

<div class="cla-note"><strong>En una frase</strong><p>Una nave <strong>tiene un</strong> arma. Eso es <a href="{{ '/java/glosario/' | relative_url }}#composicion">composición</a>: un objeto guarda otro y le <a href="{{ '/java/glosario/' | relative_url }}#delegacion">delega</a> parte del trabajo. Si cambias el arma, la nave dispara distinto sin tocar su código.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/34.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/34.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase Nave con su campo arma. En el centro, la nave Rayo con un arma LASER y, tras una flecha cambiarArma, con un arma MISIL. A la derecha, la salida: dos disparos, con LASER y con MISIL." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase Nave con su campo arma. En el centro, la nave Rayo con un arma LASER y, tras una flecha cambiarArma, con un arma MISIL. A la derecha, la salida: dos disparos, con LASER y con MISIL.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>La nave guarda un arma en un campo privado y no permite que sea nula.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>La nave tiene un arma LASER. Al cambiarla por un MISIL, dispara distinto sin tocar el código de <code>Nave</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Dos disparos: el primero con el LASER y el segundo con el MISIL.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Composición: un objeto tiene otro y le encarga parte del trabajo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.Objects;

public class MisionMarte {
    public static void main(String[] args) {
        Nave rayo = new Nave("Rayo", 3, new Arma("LASER", 10));
        System.out.println(rayo.disparar());

        rayo.cambiarArma(new Arma("MISIL", 25));
        System.out.println(rayo.disparar());
    }
}

class Arma {
    private final String nombre;
    private final int impacto;

    Arma(String nombre, int impacto) {
        this.nombre = nombre;
        this.impacto = impacto;
    }

    @Override
    public String toString() {
        return nombre + " (" + impacto + " de impacto)";
    }
}

class Nave {
    private final String nombre;
    private int vidas;
    private Arma arma;   // la nave TIENE UN arma

    Nave(String nombre, int vidas, Arma arma) {
        this.nombre = nombre;
        this.vidas = vidas;
        this.arma = Objects.requireNonNull(arma, "la nave necesita un arma");
    }

    void cambiarArma(Arma nueva) {
        this.arma = Objects.requireNonNull(nueva, "la nave necesita un arma");
    }

    String disparar() {
        return nombre + " dispara: " + arma;   // usa el toString() de Arma
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo con `java MisionMarte.java`. Desde JDK 11 no hace falta compilar antes con `javac` cuando todo está en un solo archivo.

**Resultado esperado**

```text
Rayo dispara: LASER (10 de impacto)
Rayo dispara: MISIL (25 de impacto)
```

### Línea a línea

1. `private Arma arma;` es un campo cuyo tipo es **otra clase**. La nave tiene un arma.
2. `disparar()` no sabe describir el arma: concatena `arma`, que usa el `toString()` de `Arma`. La nave **delega**.
3. `Objects.requireNonNull(arma, "...")` rechaza un arma nula al crear la nave. Es la forma estándar de Java de proteger un colaborador.
4. Para centrarnos en la composición, esta `Nave` muestra solo lo necesario. En la práctica guiada tendrás la versión completa.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Crear una nave sin arma</strong><pre><code>new Nave("Rayo", 3, null);</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.lang.NullPointerException: la nave necesita un arma</code></pre><p><strong>Solución:</strong> El error salta al crear la nave, con un mensaje claro. Sin <code>requireNonNull</code>, saltaría más tarde, al disparar, y costaría más encontrar la causa.</p></div>

**Compruébalo.** ¿Qué clase decide el texto `LASER (10 de impacto)`: `Nave` o `Arma`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`Arma`**, en su `toString()`. La nave solo añade su nombre y delega.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el campo que convierte el arma en parte de la nave.

```java
private ___ arma;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
private Arma arma;
```

</details>

**B2.** Cambia el arma por `new Arma("RAYO DOBLE", 40)` y dispara. ¿Qué sale?

<details markdown="1">
<summary>Ver solución</summary>

`Rayo dispara: RAYO DOBLE (40 de impacto)`

</details>

**B3.** Completa el método `cambiarArma` para que rechace un arma nula.

```java
void cambiarArma(Arma nueva) {
    this.arma = Objects.___(nueva, "la nave necesita un arma");
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
void cambiarArma(Arma nueva) {
    this.arma = Objects.requireNonNull(nueva, "la nave necesita un arma");
}
```

</details>

### Estándar

**E1.** Añade a `Arma` un campo `municion` y un método `usar()`: cada uso resta una bala y, sin balas, devuelve `"SIN MUNICION"`. Haz que `disparar()` use `arma.usar()`. Crea un LASER de 10 con 2 balas y dispara 3 veces.

Resultado esperado:

```text
Rayo dispara: LASER (10 de impacto)
Rayo dispara: LASER (10 de impacto)
Rayo dispara: SIN MUNICION
```

**E2.** Crea la clase `Motor` con un campo `velocidad`. La nave también tiene un motor, que no puede ser nulo. Añade a `Nave` un `toString()` que muestre la velocidad. Prueba con un motor de velocidad 7.

Resultado esperado:

```text
Rayo | velocidad 7
```

### Reto (opcional)

Crea la clase `Escuadron`, que tiene un array de 3 naves. Añade el método `dispararTodas()`, que hace disparar a cada nave y muestra los tres disparos.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n7-1" data-grupo="l04-n7"><span>Sé reconocer una relación «tiene un».</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n7-2" data-grupo="l04-n7"><span>Sé explicar qué significa delegar.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n7-3" data-grupo="l04-n7"><span>Sé usar <code>Objects.requireNonNull</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n7-4" data-grupo="l04-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/33-metodos-estaticos-y-de-instancia/' | relative_url }}">← Métodos estáticos y de instancia</a>
  <a href="{{ '/java/leccion04/herencia-simple/' | relative_url }}">Herencia simple →</a>
</div>
