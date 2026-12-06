---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Herencia simple"
search_title: "Lección 04 · Herencia simple"
search_description: "Con la herencia, una clase hija es un tipo especial de la clase madre: reutiliza lo que tiene y cambia solo lo que necesita. Un EnemigoBlindado es un Enemigo que frena parte de cada disparo."
permalink: /java/leccion04/herencia-simple/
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

# Herencia simple

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 9</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear una clase hija con `extends` y llamar al constructor de la madre con `super(...)`.
- Sobrescribir un método con `@Override` y reutilizar el de la madre.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 2, 3 y 4.

<div class="cla-note"><strong>En una frase</strong><p>Con la <a href="{{ '/java/glosario/' | relative_url }}#herencia">herencia</a>, una clase hija <strong>es un</strong> tipo especial de la clase madre: reutiliza lo que tiene y cambia solo lo que necesita. Un <code>EnemigoBlindado</code> es un <code>Enemigo</code> que frena parte de cada disparo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/34b.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/34b.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase EnemigoBlindado. En el centro, la caja Enemigo, una flecha extends y la caja EnemigoBlindado; debajo, el dron pasa de 20 a 10 de energía y el tanque de 20 a 15. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase EnemigoBlindado. En el centro, la caja Enemigo, una flecha extends y la caja EnemigoBlindado; debajo, el dron pasa de 20 a 10 de energía y el tanque de 20 a 15. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>EnemigoBlindado</code> hereda de <code>Enemigo</code> con <code>extends</code> y cambia <code>recibirDisparo</code> con <code>@Override</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Los dos reciben un disparo de 10. El dron pierde 10; el blindado solo pierde 5, porque su blindaje frena 5.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La energía de cada uno: 10 el dron y 15 el tanque, que además muestra su blindaje.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> La clase hija reutiliza la clase madre y cambia solo lo que necesita.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        Enemigo dron = new Enemigo("Dron", 20);
        EnemigoBlindado tanque = new EnemigoBlindado("Tanque", 20, 5);

        dron.recibirDisparo(10);
        tanque.recibirDisparo(10);

        System.out.println(dron);
        System.out.println(tanque);
    }
}

class Enemigo {
    private final String nombre;
    private int energia;

    Enemigo(String nombre, int energia) {
        if (energia <= 0) {
            throw new IllegalArgumentException("la energia debe ser positiva");
        }
        this.nombre = nombre;
        this.energia = energia;
    }

    void recibirDisparo(int fuerza) {
        energia = Math.max(0, energia - fuerza);
    }

    String getNombre() {
        return nombre;
    }

    int getEnergia() {
        return energia;
    }

    boolean isDerrotado() {
        return energia == 0;
    }

    @Override
    public String toString() {
        return nombre + " | energia: " + energia;
    }
}

class EnemigoBlindado extends Enemigo {   // un EnemigoBlindado ES UN Enemigo
    private final int blindaje;

    EnemigoBlindado(String nombre, int energia, int blindaje) {
        super(nombre, energia);   // primero, el constructor de Enemigo
        this.blindaje = blindaje;
    }

    @Override
    void recibirDisparo(int fuerza) {
        super.recibirDisparo(Math.max(0, fuerza - blindaje));   // el blindaje frena el disparo
    }

    @Override
    public String toString() {
        return super.toString() + " | blindaje: " + blindaje;
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo con `java MisionMarte.java`. Desde JDK 11 no hace falta compilar antes con `javac` cuando todo está en un solo archivo.

**Resultado esperado**

```text
Dron | energia: 10
Tanque | energia: 15 | blindaje: 5
```

### Línea a línea

1. `class EnemigoBlindado extends Enemigo` crea una clase hija: hereda los campos y los métodos de `Enemigo`.
2. `super(nombre, energia);` llama al constructor de la madre. Tiene que ser la **primera línea** del constructor de la hija.
3. `@Override void recibirDisparo(...)` cambia lo que hace ese método en la hija. `super.recibirDisparo(...)` reutiliza el de la madre.
4. Los campos de `Enemigo` siguen siendo `private`: la hija no los toca, usa los métodos de la madre. Si quisieras que solo las clases hijas pudieran usar un método, lo marcarías `protected` (tabla del nivel 5).
5. Esta es la herencia básica. Las clases abstractas, `final`, las interfaces y el polimorfismo se ven en la lección 07.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar llamar a super(...)</strong><pre><code>EnemigoBlindado(String nombre, int energia, int blindaje) {
    this.blindaje = blindaje;   // falta super(nombre, energia);
}</code></pre><p>Resultado:</p><pre><code>constructor Enemigo in class Enemigo cannot be applied to given types;</code></pre><p><strong>Solución:</strong> <code>Enemigo</code> no tiene constructor sin parámetros, así que la hija debe llamar a <code>super(nombre, energia)</code> en su primera línea.</p></div>

**Compruébalo.** Un `EnemigoBlindado` con blindaje 5 recibe un disparo de 3. ¿Cuánta energía pierde?

<details markdown="1">
<summary>Ver respuesta</summary>

**Ninguna.** `Math.max(0, 3 - 5)` es 0: el blindaje frena todo el disparo.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la declaración de la clase hija.

```java
class EnemigoBlindado ___ Enemigo {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
class EnemigoBlindado extends Enemigo {
```

</details>

**B2.** Completa la primera línea del constructor de la hija.

```java
EnemigoBlindado(String nombre, int energia, int blindaje) {
    ___(nombre, energia);
    this.blindaje = blindaje;
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
EnemigoBlindado(String nombre, int energia, int blindaje) {
    super(nombre, energia);
    this.blindaje = blindaje;
}
```

</details>

**B3.** ¿Qué método usa `println(tanque)`: el `toString()` de `Enemigo` o el de `EnemigoBlindado`?

<details markdown="1">
<summary>Ver solución</summary>

El de **`EnemigoBlindado`**, porque lo sobrescribe. Ese método llama a `super.toString()` y añade el blindaje.

</details>

### Estándar

**E1.** Crea `EnemigoJefe extends Enemigo`, que sobrescribe `toString()` para añadir ` [JEFE]` al final. Crea un jefe de 50 de energía y dispárale 10.

Resultado esperado:

```text
Coloso | energia: 40 [JEFE]
```

**E2.** Crea `EnemigoRapido extends Enemigo`, que esquiva la mitad de cada disparo: sobrescribe `recibirDisparo` y llama a `super.recibirDisparo(fuerza / 2)`. Prueba con 20 de energía y un disparo de 10.

Resultado esperado:

```text
Avispa | energia: 15
```

### Reto (opcional)

Crea un array `Enemigo[]` con un dron, un tanque blindado y un enemigo rápido. Recórrelo con un bucle, dispara 10 a cada uno y muéstralos. ¿Por qué cada uno pierde una cantidad distinta?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n8-1" data-grupo="l04-n8"><span>Sé crear una clase hija con <code>extends</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n8-2" data-grupo="l04-n8"><span>Sé usar <code>super(...)</code> y <code>@Override</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n8-3" data-grupo="l04-n8"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n8-4" data-grupo="l04-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/34-composicion-entre-objetos/' | relative_url }}">← Composición entre objetos</a>
  <a href="{{ '/java/leccion04/35-crear-y-consumir-un-jar/' | relative_url }}">Crear y consumir un JAR →</a>
</div>
