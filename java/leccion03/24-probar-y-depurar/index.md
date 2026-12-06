---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Probar y depurar: assert, depurador y JUnit"
search_title: "Lección 03 · Probar y depurar: assert, depurador y JUnit"
search_description: "Una aserción (assert) comprueba algo que debe ser cierto; si no lo es, avisa con AssertionError. El depurador para el programa en un punto de interrupción para ver las variables. Y una prueba unitaria con JUnit comprueba un método automáticamente cada vez que la ejecutas."
permalink: /java/leccion03/24-probar-y-depurar/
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

# Probar y depurar: assert, depurador y JUnit

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar `assert` para comprobar condiciones mientras desarrollas.
- Depurar con puntos de interrupción y escribir pruebas automáticas con JUnit.
- Documentar con Javadoc las excepciones que lanza un método.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 a 7 y el Javadoc de la lección 01.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#asercion">aserción</a> (<code>assert</code>) comprueba algo que debe ser cierto; si no lo es, avisa con <code>AssertionError</code>. El <a href="{{ '/java/glosario/' | relative_url }}#depurador">depurador</a> para el programa en un <a href="{{ '/java/glosario/' | relative_url }}#punto-de-interrupcion">punto de interrupción</a> para ver las variables. Y una <a href="{{ '/java/glosario/' | relative_url }}#prueba-unitaria">prueba unitaria</a> con JUnit comprueba un método automáticamente cada vez que la ejecutas.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/24.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/24.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el método medalla con su Javadoc, el throw y un assert. En el centro, tres herramientas: un assert que se activa con java -ea, el depurador con un punto rojo junto a una línea y las variables puntos y resultado, y una tabla de pruebas JUnit con cuatro marcas verdes. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el método medalla con su Javadoc, el throw y un assert. En el centro, tres herramientas: un assert que se activa con java -ea, el depurador con un punto rojo junto a una línea y las variables puntos y resultado, y una tabla de pruebas JUnit con cuatro marcas verdes. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un método con Javadoc y <code>@throws</code>, dos <code>assert</code> y, aparte, una clase de pruebas con JUnit.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Con <code>-ea</code>, cada <code>assert</code> comprueba una condición que debe ser cierta. El depurador para el programa donde quieras para ver las variables.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las tres medallas y <code>Total comprobado: 1049</code>. Si un <code>assert</code> falla, sale <code>AssertionError</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Prueba y depura: aserciones mientras desarrollas, depurador para buscar el fallo y JUnit para comprobarlo siempre.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {

    /**
     * Calcula la medalla que corresponde a unos puntos.
     *
     * @param puntos puntos de la partida, cero o más
     * @return ORO, PLATA o BRONCE
     * @throws IllegalArgumentException si los puntos son negativos
     */
    static String medalla(int puntos) {
        if (puntos < 0) {
            throw new IllegalArgumentException("puntos negativos: " + puntos);
        }
        String resultado;
        if (puntos >= 500) {
            resultado = "ORO";
        } else if (puntos >= 200) {
            resultado = "PLATA";
        } else {
            resultado = "BRONCE";
        }
        assert resultado != null : "toda partida tiene medalla";
        return resultado;
    }

    public static void main(String[] args) {
        int[] partidas = {650, 200, 199};
        for (int p : partidas) {
            System.out.println(p + " -> " + medalla(p));
        }
        int total = 0;
        for (int p : partidas) {
            total += p;
        }
        assert total == 1049 : "la suma deberia ser 1049 y es " + total;
        System.out.println("Total comprobado: " + total);
    }
}
```

Las aserciones están **desactivadas** por defecto. Actívalas con `-ea`:

```text
java -ea MisionMarte.java
```

**Resultado esperado**

```text
650 -> ORO
200 -> PLATA
199 -> BRONCE
Total comprobado: 1049
```

### Línea a línea

1. El Javadoc de `medalla` documenta sus parámetros, lo que devuelve y, con `@throws`, cuándo lanza una excepción.
2. `throw new IllegalArgumentException(...)` protege el método de datos no válidos **siempre**, con o sin `-ea`.
3. `assert resultado != null : "...";` comprueba algo que **debería** ser cierto si el código está bien. Si es falso, lanza `AssertionError` con ese mensaje.
4. Las aserciones son para encontrar errores del programador mientras desarrollas, no para validar lo que escribe el jugador: sin `-ea`, no se ejecutan.
5. Prueba los **casos límite**: 500 y 200 son las fronteras entre medallas, y 199 el valor justo debajo.

### Depurar paso a paso

1. En el IDE, haz clic junto al número de una línea (por ejemplo, la del `if (puntos >= 500)`): aparece un **punto de interrupción** rojo.
2. Ejecuta en modo depuración: el botón del insecto en IntelliJ IDEA, o *Run → Start Debugging* en VS Code.
3. El programa se para en esa línea. En el panel de variables ves el valor de `puntos` y `resultado`.
4. Avanza línea a línea con *Step Over* (F8 en IntelliJ, F10 en VS Code) y mira cómo cambian.

### Pruebas automáticas con JUnit

Una clase de pruebas comprueba cada caso con `assertEquals` (resultado esperado, resultado real) y los errores con `assertThrows`:

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class MedallasTest {

    @Test
    void quinientosPuntosEsOro() {
        assertEquals("ORO", Medallas.medalla(500));
    }

    @Test
    void doscientosPuntosEsPlata() {
        assertEquals("PLATA", Medallas.medalla(200));
    }

    @Test
    void cientoNoventaYNueveEsBronce() {
        assertEquals("BRONCE", Medallas.medalla(199));
    }

    @Test
    void puntosNegativosLanzanExcepcion() {
        assertThrows(IllegalArgumentException.class, () -> Medallas.medalla(-1));
    }
}
```

`() -> Medallas.medalla(-1)` es una **expresión lambda**: un trozo de código que se pasa como dato. La verás en la lección 06.

Para usar JUnit, crea un proyecto Maven (lección 01), pon las pruebas en `src/test/java` y añade al `pom.xml` la dependencia `org.junit.jupiter:junit-jupiter` 5.10.2 con `<scope>test</scope>` y el plugin `maven-surefire-plugin` 3.2.5. Después, `mvn test` ejecuta todas las pruebas.

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código de JUnit no se ha podido ejecutar con la librería real al preparar el material, porque no había conexión para descargarla. Se ha compilado y ejecutado con un sustituto mínimo de la API de JUnit 5, y las 4 pruebas pasan. Pruébalo en el aula con el proyecto Maven que se indica.</p></div>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Una aserción que falla</strong><pre><code>assert total == 1048 : "la suma deberia ser 1048 y es " + total;</code></pre><p>Resultado:</p><pre><code>Exception in thread "main" java.lang.AssertionError: la suma deberia ser 1048 y es 1049
	at MisionMarte.main(MisionMarte.java:35)</code></pre><p><strong>Solución:</strong> La aserción ha detectado que algo no es como esperabas. Revisa si el error está en el código o en lo que esperabas. Recuerda que solo se comprueba con <code>java -ea</code>.</p></div>

**Compruébalo.** Si ejecutas con `java MisionMarte.java`, sin `-ea`, y la aserción es falsa, ¿qué pasa?

<details markdown="1">
<summary>Ver respuesta</summary>

**Nada.** Sin `-ea` las aserciones no se ejecutan y el programa sigue como si no estuvieran.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la aserción: las vidas nunca deben ser negativas.

```java
___ vidas >= 0 : "vidas negativas";
```

<details markdown="1">
<summary>Ver solución</summary>

```java
assert vidas >= 0 : "vidas negativas";
```

</details>

**B2.** ¿Qué opción de `java` activa las aserciones?

<details markdown="1">
<summary>Ver solución</summary>

`-ea` (*enable assertions*).

</details>

**B3.** Escribe la etiqueta Javadoc que documenta que `saltar` lanza `CombustibleInsuficienteException` cuando falta combustible.

<details markdown="1">
<summary>Ver solución</summary>

```text
@throws CombustibleInsuficienteException si no hay combustible suficiente para el salto
```

</details>

### Estándar

**E1.** Pon un punto de interrupción dentro del bucle de `main` y depura el programa. Anota el valor de `p` y de `total` en cada parada.

Resultado esperado:

```text
p = 650, total = 650
p = 200, total = 850
p = 199, total = 1049
```

**E2.** Escribe una prueba JUnit, `void ochocientosEsOro()`, que compruebe que `Medallas.medalla(800)` devuelve `"ORO"`, y otra que compruebe que `medalla(0)` devuelve `"BRONCE"`.

Resultado esperado:

```text
OK    MedallasTest.ochocientosEsOro
OK    MedallasTest.ceroEsBronce
```

> En el primer ejercicio, las paradas corresponden al segundo bucle `for`, el que suma; pon el punto de interrupción en la línea `total += p;`. La salida del segundo es la del sustituto de JUnit con el que se ha preparado el material; con JUnit real, `mvn test` muestra un resumen con las pruebas superadas.

### Reto (opcional)

Introduce a propósito un error en `medalla` (por ejemplo, `> 500` en lugar de `>= 500`) y comprueba qué prueba de JUnit lo detecta.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n8-1" data-grupo="l03-n8"><span>Sé escribir un <code>assert</code> y activarlo con <code>-ea</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n8-2" data-grupo="l03-n8"><span>Sé depurar con un punto de interrupción.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n8-3" data-grupo="l03-n8"><span>Sé leer y escribir una prueba JUnit sencilla.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n8-4" data-grupo="l03-n8"><span>Sé documentar una excepción con <code>@throws</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/23-lanzar-y-crear-excepciones/' | relative_url }}">← Lanzar y crear excepciones</a>
  <a href="{{ '/java/leccion03/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
