---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Jerarquías: superclase y subclases"
search_title: "Lección 07 · Jerarquías: superclase y subclases"
search_description: "Una jerarquía de clases organiza las clases de lo general a lo particular. La superclase (Enemigo) tiene lo común; cada subclase (Dron, Tanque) hereda con extends y añade o cambia lo suyo. Toda clase de Java hereda, al final, de Object."
permalink: /java/leccion07/52-superclase-y-subclases/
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

# Jerarquías: superclase y subclases

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Identificar la superclase, las subclases y la relación «es un».
- Usar `protected` para lo que solo deben usar las subclases, y reconocer `Object` en lo alto de la jerarquía.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** La herencia simple de la lección 04 (nivel 8).

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#jerarquia">jerarquía de clases</a> organiza las clases de lo general a lo particular. La <a href="{{ '/java/glosario/' | relative_url }}#superclase">superclase</a> (<code>Enemigo</code>) tiene lo común; cada <a href="{{ '/java/glosario/' | relative_url }}#subclase">subclase</a> (<code>Dron</code>, <code>Tanque</code>) hereda con <code>extends</code> y añade o cambia lo suyo. Toda clase de Java hereda, al final, de <code>Object</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/52.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/52.svg' | relative_url }}" alt="Tres paneles. A la izquierda, las clases Enemigo, Dron y Tanque. En el centro, un árbol: Object arriba, debajo Enemigo con nombre, energía y recibirDisparo, y debajo dos ramas, Dron y Tanque, que añade reparar. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, las clases Enemigo, Dron y Tanque. En el centro, un árbol: Object arriba, debajo Enemigo con nombre, energía y recibirDisparo, y debajo dos ramas, Dron y Tanque, que añade reparar. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>Enemigo</code> es la superclase; <code>Dron</code> y <code>Tanque</code> heredan de ella con <code>extends</code>. <code>Tanque</code> añade el método <code>reparar</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las subclases reciben los atributos y métodos de la superclase. <code>Tanque</code> usa el método <code>protected</code> <code>sumarEnergia</code> de su madre.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El dron con 5 de energía, el tanque con 55, que un tanque es un enemigo y la cadena de superclases hasta <code>Object</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una jerarquía organiza las clases de lo general a lo particular; arriba de todo está <code>Object</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {

    static class Enemigo {
        private final String nombre;
        private int energia;

        Enemigo(String nombre, int energia) {
            this.nombre = nombre;
            this.energia = energia;
        }

        String getNombre() {
            return nombre;
        }

        protected void sumarEnergia(int cantidad) {
            energia += cantidad;
        }

        void recibirDisparo(int fuerza) {
            energia = Math.max(0, energia - fuerza);
        }

        @Override
        public String toString() {
            return getClass().getSimpleName() + " " + nombre + " (" + energia + ")";
        }
    }

    static class Dron extends Enemigo {
        Dron(String nombre) {
            super(nombre, 20);
        }
    }

    static class Tanque extends Enemigo {
        Tanque(String nombre) {
            super(nombre, 60);
        }

        void reparar() {
            sumarEnergia(10);
        }
    }

    public static void main(String[] args) {
        Dron dron = new Dron("D-1");
        Tanque tanque = new Tanque("T-9");
        dron.recibirDisparo(15);
        tanque.recibirDisparo(15);
        tanque.reparar();
        System.out.println(dron);
        System.out.println(tanque);
        System.out.println("Un tanque es un enemigo: " + (tanque instanceof Enemigo));
        System.out.println("Superclase de Tanque: " + Tanque.class.getSuperclass().getSimpleName());
        System.out.println("Y por encima de todo: " + Enemigo.class.getSuperclass().getSimpleName());
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Dron D-1 (5)
Tanque T-9 (55)
Un tanque es un enemigo: true
Superclase de Tanque: Enemigo
Y por encima de todo: Object
```

### Línea a línea

1. `static class Dron extends Enemigo` crea una subclase: un dron **es un** enemigo y tiene todo lo que tiene un enemigo.
2. Los atributos de `Enemigo` son `private`: ni siquiera las subclases los tocan directamente.
3. `protected void sumarEnergia(int cantidad)` solo pueden usarlo `Enemigo`, sus subclases y las clases de su paquete. Así `Tanque` repara sin acceder al atributo.
4. `Tanque` **añade** el método `reparar`, que un dron no tiene.
5. `toString()` usa `getClass().getSimpleName()`, que da el nombre de la clase real del objeto: `Dron` o `Tanque`.
6. `instanceof` pregunta si un objeto es de un tipo. Y `getSuperclass()` muestra la cadena: `Tanque` → `Enemigo` → `Object`.

### Lo que hereda una subclase

| De la superclase | ¿La subclase lo recibe? |
|---|---|
| Atributos y métodos `public`, `protected` y de paquete | Sí, y puede usarlos |
| Atributos y métodos `private` | Existen en el objeto, pero no puede usarlos directamente |
| Constructores | No: los llama con `super(...)` (nivel 2) |
| Métodos de `Object` (`toString`, `equals`, `hashCode`…) | Sí, y puede sobrescribirlos |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar un atributo privado de la madre</strong><pre><code>static class Tanque extends Enemigo {
    void reparar() { energia += 10; }
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: energia has private access in Enemigo
    static class Tanque extends Enemigo { void reparar() { energia += 10; } }
                                                           ^
1 error</code></pre><p><strong>Solución:</strong> <code>private</code> también protege de las subclases. Añade en la madre un método <code>protected</code> que cambie el dato y llámalo desde la hija.</p></div>

**Compruébalo.** ¿Tiene un `Dron` el método `reparar`?

<details markdown="1">
<summary>Ver respuesta</summary>

**No.** Lo añade `Tanque`; un dron solo tiene lo de `Enemigo`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para que `Jefe` herede de `Enemigo`.

```java
static class Jefe ___ Enemigo {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
static class Jefe extends Enemigo {
```

</details>

**B2.** ¿De qué clase heredan todas las clases de Java?

<details markdown="1">
<summary>Ver solución</summary>

De **`Object`**.

</details>

**B3.** ¿Qué modificador permite que un método lo usen las subclases, pero no cualquier clase de otro paquete?

<details markdown="1">
<summary>Ver solución</summary>

**`protected`**.

</details>

### Estándar

**E1.** Crea `Jefe extends Enemigo` con 100 de energía y un método `enfurecer()` que le sume 50 con `sumarEnergia`. Crea un jefe, dispárale 30, enfurécelo y muéstralo.

Resultado esperado:

```text
Jefe J-1 (120)
```

**E2.** Dibuja con texto la jerarquía de `Object`, `Enemigo`, `Dron`, `Tanque` y `Jefe`, y escribe qué añade cada subclase.

Resultado esperado:

```text
Object
  Enemigo: nombre, energia, recibirDisparo
    Dron: nada nuevo
    Tanque: reparar
    Jefe: enfurecer
```

### Reto (opcional)

Haz que `Dron` sobrescriba `toString()` llamando a `super.toString()` y añadiendo ` [rapido]` al final.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n1-1" data-grupo="l07-n1"><span>Sé distinguir superclase y subclase.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n1-2" data-grupo="l07-n1"><span>Sé qué hereda una subclase y qué no.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n1-3" data-grupo="l07-n1"><span>Sé para qué sirve <code>protected</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n1-4" data-grupo="l07-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion07/53-constructores-y-super/' | relative_url }}">Constructores en la herencia →</a>
</div>
