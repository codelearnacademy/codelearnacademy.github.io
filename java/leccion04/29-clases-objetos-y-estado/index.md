---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Clases, objetos y estado"
search_title: "Lección 04 · Clases, objetos y estado"
search_description: "Una clase es el molde de la nave. Cada objeto creado con new es una nave distinta con sus propios datos: su estado. Los datos son private y se consultan con getters."
permalink: /java/leccion04/29-clases-objetos-y-estado/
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

# Clases, objetos y estado

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 9</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir una clase de un objeto.
- Crear objetos con `new` y consultar su estado con getters.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Variables, `if` y bucles de la lección 03.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#clase">clase</a> es el molde de la nave. Cada <a href="{{ '/java/glosario/' | relative_url }}#objeto">objeto</a> creado con <code>new</code> es una nave distinta con sus propios datos: su <a href="{{ '/java/glosario/' | relative_url }}#estado">estado</a>. Los datos son <code>private</code> y se consultan con <a href="{{ '/java/glosario/' | relative_url }}#getter">getters</a>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/29.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/29.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código que crea dos naves. En el centro, el molde «class Nave» y debajo dos naves: Rayo, con 2 corazones, y Cometa, con 3. A la derecha, la salida: Rayo: 2 vidas y Cometa: 3 vidas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código que crea dos naves. En el centro, el molde «class Nave» y debajo dos naves: Rayo, con 2 corazones, y Cometa, con 3. A la derecha, la salida: Rayo: 2 vidas y Cometa: 3 vidas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se crean dos naves con <code>new</code>: Rayo y Cometa. Después, solo Rayo recibe un impacto.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las dos salen del mismo molde, la clase <code>Nave</code>, pero cada una guarda sus propios datos. Rayo pierde una vida; Cometa, no.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Leemos las vidas con los getters: Rayo tiene 2 y Cometa, 3.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una clase es un molde; cada objeto tiene sus propios datos, que son privados y se leen con getters.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        Nave jugador1 = new Nave("Rayo");
        Nave jugador2 = new Nave("Cometa");

        jugador1.recibirImpacto();   // solo cambia la nave de jugador1

        System.out.println(jugador1.getNombre() + ": " + jugador1.getVidas() + " vidas");
        System.out.println(jugador2.getNombre() + ": " + jugador2.getVidas() + " vidas");
    }
}

class Nave {
    private String nombre;
    private int vidas;

    Nave(String nombre) {
        this.nombre = nombre;
        this.vidas = 3;
    }

    void recibirImpacto() {
        if (vidas > 0) {
            vidas--;
        }
    }

    String getNombre() {
        return nombre;
    }

    int getVidas() {
        return vidas;
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo con `java MisionMarte.java`. Desde JDK 11 no hace falta compilar antes con `javac` cuando todo está en un solo archivo.

**Resultado esperado**

```text
Rayo: 2 vidas
Cometa: 3 vidas
```

### Línea a línea

1. `private String nombre;` y `private int vidas;`: nadie de fuera puede tocar estos datos directamente.
2. `Nave(String nombre) { ... }` es el **constructor**: prepara cada nave nueva con su nombre y 3 vidas. Lo verás a fondo en el nivel 2.
3. `jugador1.recibirImpacto();` cambia el estado **solo** de la nave de `jugador1`. La de `jugador2` sigue con 3 vidas.
4. `getNombre()` y `getVidas()` son **getters**: devuelven un dato sin dejar cambiarlo.
5. El programa se llama `MisionMarte`, como su archivo: en Java, el archivo debe llamarse igual que la clase pública. Las dos clases están en el mismo archivo para probarlo fácilmente; en un proyecto, cada clase va en su propio archivo.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Cambiar un dato privado desde fuera</strong><pre><code>jugador1.vidas = 99;   // desde main</code></pre><p>Resultado:</p><pre><code>vidas has private access in Nave</code></pre><p><strong>Solución:</strong> Los datos de la nave solo cambian con sus métodos. Para quitar una vida, usa <code>jugador1.recibirImpacto()</code>.</p></div>

**Compruébalo.** Si añades `jugador2.recibirImpacto();` al final, ¿cuántas vidas tiene `jugador1`?

<details markdown="1">
<summary>Ver respuesta</summary>

**2.** Cada objeto guarda su propio estado. Lo que le pasa a `jugador2` no afecta a `jugador1`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la línea para crear una tercera nave.

```java
Nave jugador3 = ___ Nave("Nova");
```

<details markdown="1">
<summary>Ver solución</summary>

```java
Nave jugador3 = new Nave("Nova");
```

</details>

**B2.** Muestra el nombre y las vidas de `jugador3` usando sus getters. Debe salir `Nova: 3 vidas`.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(jugador3.getNombre() + ": " + jugador3.getVidas() + " vidas");
```

</details>

**B3.** Antes de ejecutar, escribe qué saldrá si `jugador1` recibe 4 impactos en total. Después compruébalo.

<details markdown="1">
<summary>Ver solución</summary>

Sale `Rayo: 0 vidas`. `recibirImpacto()` solo resta si quedan vidas, así que nunca baja de 0.

</details>

### Estándar

**E1.** Añade a `Nave` un campo `private int puntos`, un método `sumarPuntos(int cantidad)` y un getter `getPuntos()`. Suma 100 puntos a `jugador1` y muestra los puntos de las dos naves.

Resultado esperado:

```text
Rayo: 100 puntos
Cometa: 0 puntos
```

**E2.** Escribe `Nave copia = jugador1;` y llama a `copia.recibirImpacto();`. Muestra `jugador1.getVidas()`. ¿Qué sale y por qué?

Resultado esperado:

```text
1
```

> En el segundo ejercicio, `copia` y `jugador1` son dos **referencias** a **la misma nave**: `new` solo se ha usado una vez. Una variable de tipo objeto no guarda el objeto, sino una referencia que apunta a él.

### Reto (opcional)

Crea una clase `Enemigo` con los campos privados `tipo` y `energia`, un constructor y sus getters. Crea tres enemigos distintos y muéstralos.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n1-1" data-grupo="l04-n1"><span>Sé explicar la diferencia entre clase y objeto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n1-2" data-grupo="l04-n1"><span>Mis campos son <code>private</code> y los leo con getters.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n1-3" data-grupo="l04-n1"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n1-4" data-grupo="l04-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion04/30-constructores-y-metodos/' | relative_url }}">Constructores y métodos →</a>
</div>
