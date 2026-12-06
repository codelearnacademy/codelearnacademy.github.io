---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Constructores en la herencia"
search_title: "Lección 07 · Constructores en la herencia"
search_description: "Una subclase no hereda los constructores. Cada constructor de la hija debe llamar primero a uno de la madre con super(...). Si no lo escribes, Java llama a super() sin parámetros. Por eso los constructores se ejecutan de arriba abajo: primero la madre y después la hija."
permalink: /java/leccion07/53-constructores-y-super/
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

# Constructores en la herencia

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar el orden en que se ejecutan los constructores de una jerarquía.
- Usar `super(...)` y `this(...)` en los constructores de las subclases.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1.

<div class="cla-note"><strong>En una frase</strong><p>Una subclase no hereda los constructores. Cada constructor de la hija debe llamar primero a uno de la madre con <a href="{{ '/java/glosario/' | relative_url }}#super">super(...)</a>. Si no lo escribes, Java llama a <code>super()</code> sin parámetros. Por eso los constructores se ejecutan <strong>de arriba abajo</strong>: primero la madre y después la hija.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/53.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/53.svg' | relative_url }}" alt="Tres paneles. A la izquierda, las clases Nave, NaveCombate y NaveInsignia con sus constructores. En el centro, tres pisos que se construyen de abajo arriba: primero el casco de Nave, luego los cañones de NaveCombate y al final la bandera de NaveInsignia, numerados 1, 2 y 3. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, las clases Nave, NaveCombate y NaveInsignia con sus constructores. En el centro, tres pisos que se construyen de abajo arriba: primero el casco de Nave, luego los cañones de NaveCombate y al final la bandera de NaveInsignia, numerados 1, 2 y 3. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Tres clases en cadena: <code>Nave</code>, <code>NaveCombate</code> y <code>NaveInsignia</code>. Cada constructor llama al de su madre con <code>super(...)</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Al crear una <code>NaveInsignia</code>, primero se construye la parte de <code>Nave</code>, después la de <code>NaveCombate</code> y al final la suya.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los mensajes 1, 2 y 3 en orden y, con el constructor corto de <code>NaveCombate</code>, los mensajes 1 y 2 con 2 cañones.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Los constructores se ejecutan de arriba abajo: primero la madre y después la hija.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {

    static class Nave {
        protected final String nombre;

        Nave(String nombre) {
            this.nombre = nombre;
            System.out.println("1. Nave: preparo el casco de " + nombre);
        }
    }

    static class NaveCombate extends Nave {
        protected final int canones;

        NaveCombate(String nombre, int canones) {
            super(nombre);
            this.canones = canones;
            System.out.println("2. NaveCombate: monto " + canones + " canones");
        }

        NaveCombate(String nombre) {
            this(nombre, 2);
        }
    }

    static class NaveInsignia extends NaveCombate {
        NaveInsignia(String nombre) {
            super(nombre, 6);
            System.out.println("3. NaveInsignia: izo la bandera");
        }
    }

    public static void main(String[] args) {
        new NaveInsignia("Olimpo");
        System.out.println("---");
        new NaveCombate("Rayo");
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
1. Nave: preparo el casco de Olimpo
2. NaveCombate: monto 6 canones
3. NaveInsignia: izo la bandera
---
1. Nave: preparo el casco de Rayo
2. NaveCombate: monto 2 canones
```

### Línea a línea

1. `new NaveInsignia("Olimpo")` llama a su constructor, que lo primero que hace es `super(nombre, 6)`.
2. El constructor de `NaveCombate` llama a su vez a `super(nombre)`, el de `Nave`. Por eso el mensaje 1 sale primero.
3. Después de cada `super(...)` se ejecuta el resto del constructor: primero el de `NaveCombate` (mensaje 2) y después el de `NaveInsignia` (mensaje 3).
4. `NaveCombate(String nombre)` usa `this(nombre, 2)` para reutilizar el otro constructor de la **misma** clase (lección 04).
5. `super(...)` y `this(...)` tienen que ser la **primera** instrucción del constructor, y solo puede haber uno de los dos.
6. Los atributos son `protected final`: se asignan una vez en el constructor y las subclases pueden leerlos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Escribir algo antes de super(...)</strong><pre><code>NaveCombate(String nombre) {
    System.out.println("monto");
    super(nombre);
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: call to super must be first statement in constructor</code></pre><p><strong>Solución:</strong> La parte de la madre tiene que estar lista antes que la de la hija. Mueve <code>super(nombre);</code> a la primera línea.</p></div>

**Compruébalo.** Si `Nave` solo tiene el constructor `Nave(String nombre)` y una subclase no llama a `super(...)`, ¿qué pasa?

<details markdown="1">
<summary>Ver respuesta</summary>

**No compila.** Java intenta llamar a `super()` sin parámetros, que no existe: `constructor Nave in class Nave cannot be applied to given types`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la primera línea del constructor de `NaveInsignia`.

```java
NaveInsignia(String nombre) {
    ___(nombre, 6);
    System.out.println("3. NaveInsignia: izo la bandera");
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
NaveInsignia(String nombre) {
    super(nombre, 6);
    System.out.println("3. NaveInsignia: izo la bandera");
}
```

</details>

**B2.** ¿En qué orden salen los mensajes al crear una `NaveCombate`?

<details markdown="1">
<summary>Ver solución</summary>

**1** y después **2**: primero el constructor de `Nave` y luego el de `NaveCombate`.

</details>

**B3.** ¿Qué diferencia hay entre `this(...)` y `super(...)` en un constructor?

<details markdown="1">
<summary>Ver solución</summary>

`this(...)` llama a otro constructor de la **misma** clase; `super(...)`, a uno de la **madre**.

</details>

### Estándar

**E1.** Añade `NaveExploradora extends Nave`, con un atributo `alcance`, que muestre `2. NaveExploradora: alcance 500`. Crea una con el nombre Brújula.

Resultado esperado:

```text
1. Nave: preparo el casco de Brujula
2. NaveExploradora: alcance 500
```

**E2.** Añade a `NaveInsignia` un segundo constructor `NaveInsignia()` que use `this("Sin nombre")`. Crea una con ese constructor.

Resultado esperado:

```text
1. Nave: preparo el casco de Sin nombre
2. NaveCombate: monto 6 canones
3. NaveInsignia: izo la bandera
```

> En el primer ejercicio, el nombre se escribe sin tilde para que se vea bien en cualquier consola.

### Reto (opcional)

Pon en `Nave` una llamada a un método que `NaveCombate` sobrescribe y muestra un atributo de la hija. Ejecuta y explica por qué sale 0 o `null`. Es el aviso `this-escape` de la lección 04.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n2-1" data-grupo="l07-n2"><span>Sé el orden en que se ejecutan los constructores.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n2-2" data-grupo="l07-n2"><span>Sé usar <code>super(...)</code> y <code>this(...)</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n2-3" data-grupo="l07-n2"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n2-4" data-grupo="l07-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/52-superclase-y-subclases/' | relative_url }}">← Jerarquías: superclase y subclases</a>
  <a href="{{ '/java/leccion07/54-sobrescritura-y-polimorfismo/' | relative_url }}">Sobrescritura y polimorfismo →</a>
</div>
