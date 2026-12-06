---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Sobrescritura y polimorfismo"
search_title: "Lección 07 · Sobrescritura y polimorfismo"
search_description: "Una subclase puede sobrescribir un método de la madre para hacerlo a su manera. Con el polimorfismo, una variable de tipo Enemigo puede guardar un Dron o un Jefe, y al llamar a atacar() se ejecuta el método del objeto real."
permalink: /java/leccion07/54-sobrescritura-y-polimorfismo/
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

# Sobrescritura y polimorfismo

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Sobrescribir métodos y reutilizar el de la madre con `super.metodo()`.
- Aprovechar el polimorfismo: tratar objetos distintos con el tipo de la superclase.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 y 2, y `@Override` de la lección 04.

<div class="cla-note"><strong>En una frase</strong><p>Una subclase puede <a href="{{ '/java/glosario/' | relative_url }}#sobrescritura">sobrescribir</a> un método de la madre para hacerlo a su manera. Con el <a href="{{ '/java/glosario/' | relative_url }}#polimorfismo">polimorfismo</a>, una variable de tipo <code>Enemigo</code> puede guardar un <code>Dron</code> o un <code>Jefe</code>, y al llamar a <code>atacar()</code> se ejecuta el método del <strong>objeto real</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/54.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/54.svg' | relative_url }}" alt="Tres paneles. A la izquierda, Enemigo con atacar y las subclases Dron y Jefe que lo sobrescriben. En el centro, un array de tipo Enemigo con tres casillas, un explorador, un dron y un jefe; la misma llamada atacar sale de cada casilla y produce tres ataques distintos. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, Enemigo con atacar y las subclases Dron y Jefe que lo sobrescriben. En el centro, un array de tipo Enemigo con tres casillas, un explorador, un dron y un jefe; la misma llamada atacar sale de cada casilla y produce tres ataques distintos. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un array de tipo <code>Enemigo</code> guarda un enemigo normal, un <code>Dron</code> y un <code>Jefe</code>. Cada uno sobrescribe <code>atacar</code> a su manera.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Al llamar a <code>atacar()</code>, Java usa el método del objeto real, no el del tipo de la variable. Eso es el polimorfismo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Tres ataques distintos con la misma llamada y el del dron guardado en una variable de tipo <code>Enemigo</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Polimorfismo: la misma llamada hace cosas distintas según el objeto.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {

    static class Enemigo {
        private final String nombre;

        Enemigo(String nombre) {
            this.nombre = nombre;
        }

        String getNombre() {
            return nombre;
        }

        String atacar() {
            return getNombre() + " dispara";
        }
    }

    static class Dron extends Enemigo {
        Dron(String nombre) {
            super(nombre);
        }

        @Override
        String atacar() {
            return getNombre() + " lanza un rayo rapido";
        }
    }

    static class Jefe extends Enemigo {
        Jefe(String nombre) {
            super(nombre);
        }

        @Override
        String atacar() {
            return super.atacar() + " tres veces";
        }
    }

    public static void main(String[] args) {
        Enemigo[] oleada = {new Enemigo("Explorador"), new Dron("D-1"), new Jefe("Coloso")};
        for (Enemigo e : oleada) {
            System.out.println(e.atacar());
        }
        Enemigo cualquiera = new Dron("D-2");
        System.out.println("Tipo declarado Enemigo, objeto Dron: " + cualquiera.atacar());
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Explorador dispara
D-1 lanza un rayo rapido
Coloso dispara tres veces
Tipo declarado Enemigo, objeto Dron: D-2 lanza un rayo rapido
```

### Línea a línea

1. `Dron` **sobrescribe** `atacar()`: mismo nombre, mismos parámetros y mismo tipo de retorno. `@Override` pide al compilador que lo compruebe.
2. `Jefe` reutiliza el método de la madre con `super.atacar()` y le añade algo.
3. `Enemigo[] oleada` guarda objetos de tres clases distintas, porque todos **son** enemigos.
4. En el bucle, `e.atacar()` es siempre la misma llamada, pero Java elige en tiempo de ejecución el método de la clase real de cada objeto: es la **ligadura dinámica**.
5. `Enemigo cualquiera = new Dron("D-2");` declara la variable como `Enemigo`, pero el objeto es un `Dron`: se ejecuta el `atacar` del dron.
6. Con una variable de tipo `Enemigo` solo puedes llamar a los métodos de `Enemigo`. Para usar uno propio del dron hace falta comprobar el tipo (nivel 6).

### Sobrescribir o sobrecargar

| | Sobrescritura (*override*) | Sobrecarga (*overload*) |
|---|---|---|
| Dónde | En una subclase | En la misma clase |
| Parámetros | Los mismos | Distintos |
| Se decide | Al ejecutar, según el objeto | Al compilar, según los argumentos |
| Ejemplo | `Dron.atacar()` sustituye a `Enemigo.atacar()` | `Nave(String)` y `Nave(String, int)` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Creer que sobrescribes y en realidad no</strong><pre><code>static class Dron extends Enemigo {
    @Override
    String atacar(int x) { return "b"; }
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: method does not override or implement a method from a supertype</code></pre><p><strong>Solución:</strong> Con un parámetro de más ya no es el mismo método: sería una sobrecarga. Gracias a <code>@Override</code>, el compilador lo detecta.</p></div>

**Compruébalo.** Si `Jefe` no sobrescribiera `atacar()`, ¿qué mostraría `new Jefe("Coloso").atacar()`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`Coloso dispara`**: el método heredado de `Enemigo`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para reutilizar el método de la madre.

```java
@Override
String atacar() {
    return ___.atacar() + " tres veces";
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
@Override
String atacar() {
    return super.atacar() + " tres veces";
}
```

</details>

**B2.** ¿Qué método se ejecuta con `Enemigo e = new Jefe("J"); e.atacar();`?

<details markdown="1">
<summary>Ver solución</summary>

El de **`Jefe`**, porque el objeto real es un jefe.

</details>

**B3.** Añade a la oleada un segundo dron, D-3, y ejecuta. ¿Cuántas líneas salen del bucle?

<details markdown="1">
<summary>Ver solución</summary>

**4**, una por cada enemigo del array.

</details>

### Estándar

**E1.** Crea `Kamikaze extends Enemigo`, que sobrescribe `atacar()` para devolver el texto de la madre seguido de ` y explota`. Añádelo a la oleada.

Resultado esperado:

```text
K-1 dispara y explota
```

**E2.** Añade a `Enemigo` el método `int dano()`, que devuelve 5, y sobrescríbelo en `Dron` (8) y en `Jefe` (25). Recorre la oleada y suma el daño total.

Resultado esperado:

```text
Dano total: 38
```

> El daño del segundo ejercicio corresponde a la oleada del ejemplo: un explorador (5), un dron (8) y un jefe (25).

### Reto (opcional)

Busca cómo se llama el principio que dice que un `Dron` debe poder usarse en cualquier sitio donde se espera un `Enemigo` sin romper nada (es la L de SOLID). Pon un ejemplo de subclase que lo incumpliría.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n3-1" data-grupo="l07-n3"><span>Sé sobrescribir un método con <code>@Override</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n3-2" data-grupo="l07-n3"><span>Sé reutilizar el método de la madre con <code>super</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n3-3" data-grupo="l07-n3"><span>Sé explicar el polimorfismo con un ejemplo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n3-4" data-grupo="l07-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/53-constructores-y-super/' | relative_url }}">← Constructores en la herencia</a>
  <a href="{{ '/java/leccion07/55-abstract-final-y-sealed/' | relative_url }}">abstract, final y sealed →</a>
</div>
