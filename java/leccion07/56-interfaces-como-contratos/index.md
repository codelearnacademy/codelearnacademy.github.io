---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Interfaces como contratos"
search_title: "Lección 07 · Interfaces como contratos"
search_description: "Una interfaz es un contrato: lista lo que un objeto sabe hacer, sin decir cómo. Una clase la implementa con implements y escribe sus métodos. Una clase solo hereda de una madre, pero puede implementar varias interfaces. Un método default ya viene escrito y se puede sobrescribir."
permalink: /java/leccion07/56-interfaces-como-contratos/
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

# Interfaces como contratos

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Definir interfaces e implementarlas, también varias a la vez.
- Usar métodos `default` y `static`, y constantes de interfaz; saber cuándo conviene una interfaz.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 4.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#interfaz">interfaz</a> es un contrato: lista lo que un objeto <strong>sabe hacer</strong>, sin decir cómo. Una clase la <a href="{{ '/java/glosario/' | relative_url }}#implements">implementa</a> con <code>implements</code> y escribe sus métodos. Una clase solo hereda de una madre, pero puede implementar <strong>varias</strong> interfaces. Un método <code>default</code> ya viene escrito y se puede sobrescribir.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/56.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/56.svg' | relative_url }}" alt="Tres paneles. A la izquierda, las interfaces Disparable y Reparable y las clases Torreta y Nave. En el centro, dos enchufes con forma de contrato: Disparable, al que se conectan la torreta y la nave, y Reparable, solo con la nave; debajo, una lista de Disparable trata igual a los dos. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, las interfaces Disparable y Reparable y las clases Torreta y Nave. En el centro, dos enchufes con forma de contrato: Disparable, al que se conectan la torreta y la nave, y Reparable, solo con la nave; debajo, una lista de Disparable trata igual a los dos. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Dos interfaces, <code>Disparable</code> y <code>Reparable</code>. <code>Torreta</code> implementa una y <code>Nave</code>, las dos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Una interfaz es un contrato: quien la implementa promete tener sus métodos. Un método <code>default</code> ya viene escrito.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Dos disparos tratados igual, que la nave necesita reparación y su energía tras reparar: 100.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una interfaz dice qué sabe hacer un objeto; una clase puede implementar varias.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.List;

public class MisionMarte {

    interface Disparable {
        int potencia();

        default String disparar() {
            return "dispara con potencia " + potencia();
        }
    }

    interface Reparable {
        int MAX_ENERGIA = 100;

        void reparar(int cantidad);

        static boolean necesitaReparacion(int energia) {
            return energia < MAX_ENERGIA / 2;
        }
    }

    static class Torreta implements Disparable {
        @Override
        public int potencia() {
            return 15;
        }
    }

    static class Nave implements Disparable, Reparable {
        private final String nombre;
        private int energia = 30;

        Nave(String nombre) {
            this.nombre = nombre;
        }

        @Override
        public int potencia() {
            return 10;
        }

        @Override
        public String disparar() {
            return nombre + " " + Disparable.super.disparar();
        }

        @Override
        public void reparar(int cantidad) {
            energia = Math.min(MAX_ENERGIA, energia + cantidad);
        }

        int getEnergia() {
            return energia;
        }
    }

    public static void main(String[] args) {
        List<Disparable> armas = List.of(new Torreta(), new Nave("Rayo"));
        for (Disparable d : armas) {
            System.out.println(d.disparar());
        }
        Nave rayo = new Nave("Rayo");
        System.out.println("Necesita reparacion: " + Reparable.necesitaReparacion(rayo.getEnergia()));
        rayo.reparar(90);
        System.out.println("Energia tras reparar: " + rayo.getEnergia());
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
dispara con potencia 15
Rayo dispara con potencia 10
Necesita reparacion: true
Energia tras reparar: 100
```

### Línea a línea

1. `interface Disparable { int potencia(); ... }` declara un método sin cuerpo: quien implemente la interfaz debe escribirlo. Los métodos de una interfaz son `public`.
2. `default String disparar()` ya viene escrito. `Torreta` lo usa tal cual; `Nave` lo sobrescribe y llama al original con `Disparable.super.disparar()`.
3. `int MAX_ENERGIA = 100;` es una **constante**: en una interfaz, los atributos son siempre `public static final`.
4. `static boolean necesitaReparacion(...)` es un método estático de la interfaz: se llama con su nombre, `Reparable.necesitaReparacion(...)`.
5. `class Nave implements Disparable, Reparable` cumple **dos** contratos a la vez.
6. `List<Disparable>` guarda una torreta y una nave, que no tienen ninguna madre común salvo `Object`, y las trata igual: polimorfismo con interfaces.

### ¿Clase abstracta o interfaz?

| Clase abstracta | Interfaz |
|---|---|
| «Es un»: comparte código y estado (atributos) con sus hijas | «Sabe hacer»: un comportamiento que pueden tener clases sin relación |
| Una clase solo hereda de una | Una clase implementa las que quiera |
| Puede tener constructores y atributos normales | Solo constantes; ni constructores ni estado |

Una interfaz con un solo método abstracto es **funcional** y se puede implementar con una lambda (lección 06), como `Comparator` o la `Arma` del nivel 7.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar un método de la interfaz</strong><pre><code>static class Torreta implements Disparable { }</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: Torreta is not abstract and does not override abstract method potencia() in Disparable</code></pre><p><strong>Solución:</strong> Quien firma el contrato debe cumplirlo: escribe <code>public int potencia()</code> en <code>Torreta</code> (con <code>public</code>, como en la interfaz).</p></div>

**Compruébalo.** ¿Puede una clase implementar `Disparable` y heredar a la vez de `Enemigo`?

<details markdown="1">
<summary>Ver respuesta</summary>

**Sí:** `class Jefe extends Enemigo implements Disparable`. Primero `extends` y después `implements`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la cabecera de la clase.

```java
static class Torreta ___ Disparable {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
static class Torreta implements Disparable {
```

</details>

**B2.** ¿Qué modificador tienen siempre los atributos de una interfaz?

<details markdown="1">
<summary>Ver solución</summary>

`public static final`: son constantes.

</details>

**B3.** Escribe la interfaz `Movil` con el método `void mover(int dx, int dy)`.

<details markdown="1">
<summary>Ver solución</summary>

```java
interface Movil {
    void mover(int dx, int dy);
}
```

</details>

### Estándar

**E1.** Crea `Satelite implements Reparable` con 10 de energía y añade a `Reparable` un método `default void repararTodo()` que llame a `reparar(MAX_ENERGIA)`. Repara el satélite del todo y muestra su energía.

Resultado esperado:

```text
Energia del satelite: 100
```

**E2.** Implementa `Disparable` con una lambda: `Disparable canon = () -> 40;` y muestra su disparo.

Resultado esperado:

```text
dispara con potencia 40
```

> El segundo ejercicio funciona porque `Disparable` solo tiene un método abstracto: es una interfaz funcional.

### Reto (opcional)

Haz que una clase implemente dos interfaces que tengan un método `default` con el mismo nombre. Copia el error que da Java y resuélvelo sobrescribiendo el método.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n5-1" data-grupo="l07-n5"><span>Sé definir e implementar una interfaz.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n5-2" data-grupo="l07-n5"><span>Sé usar métodos <code>default</code> y <code>static</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n5-3" data-grupo="l07-n5"><span>Sé elegir entre clase abstracta e interfaz.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n5-4" data-grupo="l07-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/55-abstract-final-y-sealed/' | relative_url }}">← abstract, final y sealed</a>
  <a href="{{ '/java/leccion07/57-patrones-con-switch-e-instanceof/' | relative_url }}">Patrones con switch e instanceof →</a>
</div>
