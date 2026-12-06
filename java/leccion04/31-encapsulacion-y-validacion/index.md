---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Getters, setters y validación"
search_title: "Lección 04 · Getters, setters y validación"
search_description: "Con la encapsulación, los datos son privados y solo cambian con métodos que comprueban las reglas. Un setter cambia un dato si es válido; si no, lanza una excepción."
permalink: /java/leccion04/31-encapsulacion-y-validacion/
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

# Getters, setters y validación

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 9</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir getters y setters que validan los datos.
- Decidir cuándo un dato necesita setter y cuándo un método de acción.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 2 y las excepciones de la lección 03 (`try` y `catch`).

<div class="cla-note"><strong>En una frase</strong><p>Con la <a href="{{ '/java/glosario/' | relative_url }}#encapsulacion">encapsulación</a>, los datos son privados y solo cambian con métodos que comprueban las reglas. Un <a href="{{ '/java/glosario/' | relative_url }}#setter">setter</a> cambia un dato <strong>si es válido</strong>; si no, lanza una excepción.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/31.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/31.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el getter y el setter del nombre. En el centro, un candado sobre el nombre y un rombo que pregunta «¿en blanco?»: si no, se guarda; si sí, se rechaza. A la derecha, la salida: Rayo X y dos mensajes de error." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el getter y el setter del nombre. En el centro, un candado sobre el nombre y un rombo que pregunta «¿en blanco?»: si no, se guarda; si sí, se rechaza. A la derecha, la salida: Rayo X y dos mensajes de error.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>El nombre es privado. <code>setNombre</code> lo cambia, pero antes comprueba que no esté en blanco.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Si el nombre es válido, se guarda. Si está en blanco, se rechaza con una excepción. Las vidas no tienen setter: solo cambian con acciones del juego.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Primero, el nombre nuevo: Rayo X. Después, dos errores: el nombre en blanco y las 12 vidas, porque el máximo es 9.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un setter cambia un dato solo si el valor nuevo es válido.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        Nave rayo = new Nave("Rayo", 3);
        rayo.setNombre("Rayo X");
        System.out.println(rayo.getNombre());

        try {
            rayo.setNombre("   ");
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }

        try {
            new Nave("Fantasma", 12);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class Nave {
    private static final int MAX_VIDAS = 9;   // constante: nunca cambia

    private String nombre;
    private int vidas;

    Nave(String nombre, int vidas) {
        if (vidas < 1 || vidas > MAX_VIDAS) {
            throw new IllegalArgumentException("una nave necesita entre 1 y " + MAX_VIDAS + " vidas");
        }
        this.nombre = validarNombre(nombre);   // misma validación que el setter
        this.vidas = vidas;
    }

    String getNombre() {
        return nombre;
    }

    void setNombre(String nombre) {
        this.nombre = validarNombre(nombre);
    }

    private static String validarNombre(String nombre) {
        if (nombre == null || nombre.isBlank()) {
            throw new IllegalArgumentException("el nombre no puede quedar en blanco");
        }
        return nombre;
    }

    int getVidas() {
        return vidas;
    }

    // No hay setVidas: las vidas solo cambian con acciones del juego.
    void recibirImpacto() {
        if (vidas > 0) {
            vidas--;
        }
    }

    void ganarVida() {
        if (vidas < MAX_VIDAS) {
            vidas++;
        }
    }

    boolean isDestruida() {
        return vidas == 0;
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo con `java MisionMarte.java`. Desde JDK 11 no hace falta compilar antes con `javac` cuando todo está en un solo archivo.

**Resultado esperado**

```text
Rayo X
Error: el nombre no puede quedar en blanco
Error: una nave necesita entre 1 y 9 vidas
```

### Línea a línea

1. `private static final int MAX_VIDAS = 9;` es una [constante]({{ '/java/glosario/' | relative_url }}#constante): el límite está escrito en un solo sitio. `static` se explica en el nivel 6.
2. `setNombre` es un **setter**: cambia el nombre solo si no está en blanco. Si no, lanza `IllegalArgumentException`, la excepción de Java para un parámetro no válido.
3. El constructor y el setter usan el mismo método privado, `validarNombre`. Así la regla está en un solo sitio.
4. El constructor no llama a `setNombre`: si una clase hija sobrescribiera ese método, se ejecutaría antes de que el objeto estuviera listo. JDK 21 avisa de esto con el aviso `this-escape`.
5. **No hay `setVidas`.** Las vidas solo cambian con acciones del juego (`recibirImpacto`, `ganarVida`), que respetan el límite.
6. Hay tres clases de datos: los que cambian con un setter que valida (`nombre`), los que solo cambian con acciones (`vidas`) y los que no deben cambiar nunca, que se declaran `final`. Estos últimos los verás en el nivel 4.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un setter que acepta cualquier valor</strong><pre><code>void setVidas(int vidas) {
    this.vidas = vidas;   // sin comprobar nada
}
// en main:
rayo.setVidas(-4);
System.out.println(rayo.getVidas());</code></pre><p>Resultado:</p><pre><code>-4</code></pre><p><strong>Solución:</strong> No da error, y eso es lo peligroso: la nave queda con −4 vidas. Valida siempre en el setter o, como aquí, no lo pongas y usa métodos de acción.</p></div>

**Compruébalo.** Una nave tiene 9 vidas y llamas a `ganarVida()`. ¿Cuántas tiene ahora?

<details markdown="1">
<summary>Ver respuesta</summary>

**9.** `ganarVida()` solo suma si no se ha llegado a `MAX_VIDAS`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué palabra falta para que solo la clase `Nave` pueda cambiar el nombre?

```java
___ String nombre;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
private String nombre;
```

</details>

**B2.** Completa la condición para rechazar un nombre vacío o formado solo por espacios.

```java
if (nombre == null || nombre.___()) {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
if (nombre == null || nombre.isBlank()) {
```

</details>

**B3.** Escribe en `main` el código que cambia el nombre de `rayo` a `"Rayo X"` y lo muestra con el getter.

<details markdown="1">
<summary>Ver solución</summary>

```java
rayo.setNombre("Rayo X");
System.out.println(rayo.getNombre());
```

</details>

### Estándar

**E1.** Añade un campo `private int escudo` con getter y setter. El setter solo acepta valores entre 0 y 100; si no, lanza `IllegalArgumentException("el escudo debe estar entre 0 y 100")`. Prueba con 80 y con 150.

Resultado esperado:

```text
80
Error: el escudo debe estar entre 0 y 100
```

**E2.** Añade el método `curar(int cantidad)`: suma vidas sin pasar de `MAX_VIDAS` y rechaza cantidades negativas. Pista: `Math.min`. Prueba con una nave de 3 vidas y `curar(10)`.

Resultado esperado:

```text
9
```

### Reto (opcional)

Crea la clase `Escudo` con un campo privado `energia` entre 0 y 100, un getter, un setter que valida y un método `absorber(int golpe)` que nunca deja la energía por debajo de 0.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n3-1" data-grupo="l04-n3"><span>Sé escribir un setter que valida.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n3-2" data-grupo="l04-n3"><span>Sé explicar por qué la nave no tiene <code>setVidas</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n3-3" data-grupo="l04-n3"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n3-4" data-grupo="l04-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/30-constructores-y-metodos/' | relative_url }}">← Constructores y métodos</a>
  <a href="{{ '/java/leccion04/tostring-equals-y-hashcode/' | relative_url }}">toString, equals y hashCode →</a>
</div>
