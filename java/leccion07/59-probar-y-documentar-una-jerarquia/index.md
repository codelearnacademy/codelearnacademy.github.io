---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Probar y documentar una jerarquía"
search_title: "Lección 07 · Probar y documentar una jerarquía"
search_description: "En una jerarquía, cada subclase puede cambiar el comportamiento de la madre, así que cada clase se prueba: lo heredado, lo sobrescrito y los casos límite. Al documentar, {@inheritDoc} copia la descripción del método de la madre y @see enlaza clases y métodos relacionados."
permalink: /java/leccion07/59-probar-y-documentar-una-jerarquia/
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

# Probar y documentar una jerarquía

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir pruebas JUnit para la madre y para cada subclase, sobre todo para los métodos sobrescritos.
- Documentar una jerarquía con Javadoc: `{@inheritDoc}`, `@see` y la página generada.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 8 de la lección 03 (JUnit) y los niveles 3 y 4.

<div class="cla-note"><strong>En una frase</strong><p>En una jerarquía, cada subclase puede cambiar el comportamiento de la madre, así que <strong>cada clase se prueba</strong>: lo heredado, lo sobrescrito y los casos límite. Al documentar, <a href="{{ '/java/glosario/' | relative_url }}#inheritdoc">{@inheritDoc}</a> copia la descripción del método de la madre y <code>@see</code> enlaza clases y métodos relacionados.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/59.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/59.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la jerarquía Enemigo, Dron y Blindado con su Javadoc. En el centro, cada clase tiene al lado su lista de pruebas con marcas verdes: energía que no baja de cero, blindaje que resta, disparo débil y puntos; debajo, la página de Javadoc con la descripción heredada. A la derecha, la salida y las 6 pruebas superadas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la jerarquía Enemigo, Dron y Blindado con su Javadoc. En el centro, cada clase tiene al lado su lista de pruebas con marcas verdes: energía que no baja de cero, blindaje que resta, disparo débil y puntos; debajo, la página de Javadoc con la descripción heredada. A la derecha, la salida y las 6 pruebas superadas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una jerarquía documentada con Javadoc (<code>{@inheritDoc}</code>, <code>@see</code>) y una clase de pruebas JUnit para cada comportamiento.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las pruebas comprueban la clase madre y cada hija, sobre todo los métodos sobrescritos y los casos límite.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La energía y los puntos de un dron y de un blindado, y las 6 pruebas superadas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una jerarquía se prueba clase a clase, y se documenta para que se entienda qué cambia cada hija.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Enemigos.java**

```java
/**
 * Jerarquía de enemigos de ASTRO PIXEL, documentada y probada.
 */
public class Enemigos {

    /**
     * Un enemigo con nombre y energía. La energía nunca baja de 0.
     */
    abstract static class Enemigo {
        private final String nombre;
        private int energia;

        /**
         * Crea un enemigo.
         *
         * @param nombre  nombre del enemigo
         * @param energia energía inicial, mayor que 0
         * @throws IllegalArgumentException si la energía no es positiva
         */
        protected Enemigo(String nombre, int energia) {
            if (energia <= 0) {
                throw new IllegalArgumentException("energia no valida: " + energia);
            }
            this.nombre = nombre;
            this.energia = energia;
        }

        /**
         * Devuelve la energía que le queda.
         *
         * @return energía actual, 0 o más
         */
        int getEnergia() {
            return energia;
        }

        /**
         * Resta energía por un disparo, sin bajar de 0.
         *
         * @param fuerza fuerza del disparo
         */
        void recibirDisparo(int fuerza) {
            energia = Math.max(0, energia - fuerza);
        }

        /**
         * Puntos que da al ser derrotado.
         *
         * @return puntos del enemigo
         */
        abstract int puntos();
    }

    /** Enemigo básico: 20 de energía y 50 puntos. */
    static class Dron extends Enemigo {
        Dron(String nombre) {
            super(nombre, 20);
        }

        /** {@inheritDoc} Un dron siempre da 50. */
        @Override
        int puntos() {
            return 50;
        }
    }

    /**
     * Enemigo con blindaje: cada disparo pierde la fuerza del blindaje.
     *
     * @see Enemigo#recibirDisparo(int)
     */
    static class Blindado extends Enemigo {
        private final int blindaje;

        Blindado(String nombre, int energia, int blindaje) {
            super(nombre, energia);
            this.blindaje = blindaje;
        }

        /** {@inheritDoc} El blindaje frena parte de la fuerza. */
        @Override
        void recibirDisparo(int fuerza) {
            super.recibirDisparo(Math.max(0, fuerza - blindaje));
        }

        /** {@inheritDoc} */
        @Override
        int puntos() {
            return 120;
        }
    }

    public static void main(String[] args) {
        Enemigo[] enemigos = {new Dron("D-1"), new Blindado("T-9", 40, 5)};
        for (Enemigo e : enemigos) {
            e.recibirDisparo(15);
            System.out.println(e.getClass().getSimpleName() + ": energia " + e.getEnergia() + ", " + e.puntos() + " puntos");
        }
    }
}
```

**EnemigosTest.java**

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class EnemigosTest {

    @Test
    void elDronPierdeTodaLaFuerza() {
        Enemigos.Enemigo dron = new Enemigos.Dron("D-1");
        dron.recibirDisparo(15);
        assertEquals(5, dron.getEnergia());
    }

    @Test
    void elBlindadoRestaSuBlindaje() {
        Enemigos.Enemigo tanque = new Enemigos.Blindado("T-9", 40, 5);
        tanque.recibirDisparo(15);
        assertEquals(30, tanque.getEnergia());
    }

    @Test
    void unDisparoDebilNoDanaAlBlindado() {
        Enemigos.Enemigo tanque = new Enemigos.Blindado("T-9", 40, 5);
        tanque.recibirDisparo(3);
        assertEquals(40, tanque.getEnergia());
    }

    @Test
    void laEnergiaNuncaBajaDeCero() {
        Enemigos.Enemigo dron = new Enemigos.Dron("D-1");
        dron.recibirDisparo(100);
        assertEquals(0, dron.getEnergia());
    }

    @Test
    void cadaTipoDaSusPuntos() {
        assertEquals(50, new Enemigos.Dron("D-1").puntos());
        assertEquals(120, new Enemigos.Blindado("T-9", 40, 5).puntos());
    }

    @Test
    void energiaNoValidaLanzaExcepcion() {
        assertThrows(IllegalArgumentException.class, () -> new Enemigos.Blindado("T-0", 0, 5));
    }
}
```

**Ejecutar el programa y generar la documentación:**

```text
java Enemigos.java
javadoc -package -d doc Enemigos.java
```

Las pruebas se ejecutan con `mvn test` en un proyecto Maven con JUnit, como en la lección 03: `Enemigos.java` en `src/main/java` y `EnemigosTest.java` en `src/test/java`.

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>Las pruebas JUnit no se han podido ejecutar con la librería real al preparar el material, porque no había conexión para descargarla. Se han compilado y ejecutado con un sustituto mínimo de la API de JUnit 5, y todas pasan. Pruébalas en el aula con `mvn test`.</p></div>

**Resultado esperado**

```text
Dron: energia 5, 50 puntos
Blindado: energia 30, 120 puntos
```

Y la ejecución de las pruebas con el sustituto de JUnit: `pruebas: 6 ok, 0 fallos`. `javadoc` avisa de que algunos constructores no tienen comentario: es un aviso, no un error.

### Línea a línea

1. Cada prueba comprueba **una** cosa y su nombre dice cuál: `elBlindadoRestaSuBlindaje`.
2. Se prueba el comportamiento heredado (la energía nunca baja de 0), el sobrescrito (el blindaje resta) y los **casos límite** (un disparo menor que el blindaje no hace daño).
3. Las pruebas usan el tipo `Enemigo` para las variables: así comprueban también que el polimorfismo funciona.
4. `{@inheritDoc}` en `Dron.puntos()` copia la descripción de `Enemigo.puntos()` y le añade el detalle propio.
5. `@see Enemigo#recibirDisparo(int)` crea un enlace al método de la madre en la página generada.
6. `javadoc -package` incluye las clases y métodos sin `public`, como los de este ejemplo.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Una prueba que descubre un fallo de la subclase</strong><pre><code>// si Blindado.recibirDisparo hiciera: super.recibirDisparo(fuerza - blindaje);
tanque.recibirDisparo(3);</code></pre><p>Resultado:</p><pre><code>FALLO EnemigosTest.unDisparoDebilNoDanaAlBlindado: java.lang.AssertionError: esperado &lt;40&gt; pero fue &lt;42&gt;</code></pre><p><strong>Solución:</strong> Sin <code>Math.max(0, ...)</code>, un disparo de 3 contra un blindaje de 5 da −2, y la energía <strong>sube</strong>. Es el mensaje del sustituto de JUnit; JUnit real dice <code>expected: &lt;40&gt; but was: &lt;42&gt;</code>. Para eso sirven los casos límite.</p></div>

**Compruébalo.** ¿Por qué hay que probar `recibirDisparo` en `Blindado` si ya se probó en `Enemigo`?

<details markdown="1">
<summary>Ver respuesta</summary>

**Porque `Blindado` lo sobrescribe:** su comportamiento es distinto y puede tener sus propios errores.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la aserción: un dron recién creado tiene 20 de energía.

```java
___(20, new Enemigos.Dron("D-1").getEnergia());
```

<details markdown="1">
<summary>Ver solución</summary>

```java
assertEquals(20, new Enemigos.Dron("D-1").getEnergia());
```

</details>

**B2.** ¿Qué hace `{@inheritDoc}` en un comentario Javadoc?

<details markdown="1">
<summary>Ver solución</summary>

Copia la descripción del método que se sobrescribe, de la superclase o la interfaz.

</details>

**B3.** Escribe la etiqueta Javadoc que enlaza con la clase `Enemigo`.

<details markdown="1">
<summary>Ver solución</summary>

```text
@see Enemigo
```

</details>

### Estándar

**E1.** Escribe la prueba `elBlindadoNoBajaDeCero`: un blindado de 40 de energía y 5 de blindaje que recibe un disparo de 100 se queda en 0.

Resultado esperado:

```text
OK    EnemigosTest.elBlindadoNoBajaDeCero
```

**E2.** Genera la documentación con `javadoc -package -d doc Enemigos.java` y abre la página de `Enemigos.Blindado`. ¿Qué texto aparece en el método `puntos()`?

Resultado esperado:

```text
Puntos que da al ser derrotado.
```

> El primer resultado es el del sustituto de JUnit con el que se ha preparado el material. El segundo es la descripción heredada con `{@inheritDoc}`.

### Reto (opcional)

Introduce a propósito un error en `Blindado` y comprueba qué prueba lo detecta. Después, depura la prueba con un punto de interrupción en `recibirDisparo` y mira qué método se ejecuta.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n8-1" data-grupo="l07-n8"><span>Sé qué probar en cada clase de una jerarquía.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n8-2" data-grupo="l07-n8"><span>Sé escribir pruebas para métodos sobrescritos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n8-3" data-grupo="l07-n8"><span>Sé documentar con <code>{@inheritDoc}</code> y <code>@see</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n8-4" data-grupo="l07-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/58-herencia-o-composicion/' | relative_url }}">← Herencia o composición</a>
  <a href="{{ '/java/leccion07/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
