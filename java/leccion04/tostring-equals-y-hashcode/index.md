---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "toString, equals y hashCode"
search_title: "Lección 04 · toString, equals y hashCode"
search_description: "Toda clase de Java ya trae toString, equals y hashCode, pero hacen poco: toString() muestra algo como Arma@1b6d3586 y equals() solo compara si es el mismo objeto. Los sobrescribimos con @Override para que tengan sentido en el juego."
permalink: /java/leccion04/tostring-equals-y-hashcode/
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

# toString, equals y hashCode

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 9</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Sobrescribir `toString()` para describir un objeto.
- Sobrescribir `equals()` y `hashCode()` para comparar objetos por sus datos.
- Declarar atributos `final` y reconocer un objeto inmutable.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 3: campos privados y getters.

<div class="cla-note"><strong>En una frase</strong><p>Toda clase de Java ya trae <a href="{{ '/java/glosario/' | relative_url }}#tostring">toString</a>, <a href="{{ '/java/glosario/' | relative_url }}#equals">equals</a> y <a href="{{ '/java/glosario/' | relative_url }}#hashcode">hashCode</a>, pero hacen poco: <code>toString()</code> muestra algo como <code>Arma@1b6d3586</code> y <code>equals()</code> solo compara si es el mismo objeto. Los sobrescribimos con <a href="{{ '/java/glosario/' | relative_url }}#override">@Override</a> para que tengan sentido en el juego.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/31b.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/31b.svg' | relative_url }}" alt="Tres paneles. A la izquierda, los métodos toString, equals y hashCode. En el centro, tres armas, a y b con LASER 10 y c con MISIL 25, y tres comparaciones: a == b es false, a.equals(b) es true y a.equals(c) es false. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, los métodos toString, equals y hashCode. En el centro, tres armas, a y b con LASER 10 y c con MISIL 25, y tres comparaciones: a == b es false, a.equals(b) es true y a.equals(c) es false. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>La clase <code>Arma</code> sobrescribe tres métodos con <code>@Override</code>: <code>toString</code>, <code>equals</code> y <code>hashCode</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>a</code> y <code>b</code> son dos objetos distintos con los mismos datos. <code>==</code> pregunta si son el mismo objeto (no lo son); <code>equals</code> pregunta si tienen los mismos datos (sí).</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Primero, el texto del arma gracias a <code>toString</code>. Después: <code>false</code>, <code>true</code>, <code>false</code> y <code>true</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Para comparar datos, usa <code>equals</code>; <code>==</code> solo dice si es el mismo objeto.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.Objects;

public class MisionMarte {
    public static void main(String[] args) {
        Arma a = new Arma("LASER", 10);
        Arma b = new Arma("LASER", 10);
        Arma c = new Arma("MISIL", 25);

        System.out.println(a);                              // llama a toString()
        System.out.println(a == b);                         // ¿el mismo objeto?
        System.out.println(a.equals(b));                    // ¿los mismos datos?
        System.out.println(a.equals(c));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Arma {
    private final String nombre;
    private final int impacto;

    Arma(String nombre, int impacto) {
        this.nombre = nombre;
        this.impacto = impacto;
    }

    String getNombre() {
        return nombre;
    }

    int getImpacto() {
        return impacto;
    }

    @Override
    public String toString() {
        return nombre + " (" + impacto + " de impacto)";
    }

    @Override
    public boolean equals(Object otro) {
        if (this == otro) {
            return true;
        }
        if (!(otro instanceof Arma arma)) {
            return false;
        }
        return impacto == arma.impacto && nombre.equals(arma.nombre);
    }

    @Override
    public int hashCode() {
        return Objects.hash(nombre, impacto);
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo con `java MisionMarte.java`. Desde JDK 11 no hace falta compilar antes con `javac` cuando todo está en un solo archivo.

**Resultado esperado**

```text
LASER (10 de impacto)
false
true
false
true
```

### Línea a línea

1. `println(a)` llama solo a `a.toString()`. Por eso conviene que devuelva un texto útil.
2. `==` compara si dos variables apuntan **al mismo objeto**. `a` y `b` son dos objetos distintos, aunque tengan los mismos datos.
3. `equals` compara **los datos**. `otro instanceof Arma arma` comprueba el tipo y crea la variable `arma` (Java 16 o superior).
4. `private final String nombre;` y `private final int impacto;` son [atributos final]({{ '/java/glosario/' | relative_url }}#atributo-final): cada arma recibe sus valores en el constructor y ya no pueden cambiar. Por eso `Arma` no tiene setters. Un objeto así se llama **inmutable**, y es el más seguro para usar con `equals`, `hashCode` y en un `HashSet`.
5. `hashCode` debe dar el mismo número cuando `equals` da `true`. `Objects.hash(...)` lo calcula a partir de los mismos campos.
6. `@Override` pide al compilador que compruebe que de verdad sobrescribes un método de `Object`. Lo entenderás mejor con la [herencia]({{ '/java/glosario/' | relative_url }}#herencia), en el nivel 8.

### Cuatro formas de guardar un dato

| Dato | Cómo se declara | Cuándo cambia |
|---|---|---|
| `nombre` de la nave | `private String nombre;` + setter que valida | Cuando se llama al setter con un valor válido |
| `vidas` de la nave | `private int vidas;`, sin setter | Solo con acciones del juego: `recibirImpacto()`, `ganarVida()` |
| `impacto` del arma | `private final int impacto;` | Nunca: se fija en el constructor |
| `MAX_VIDAS` | `static final int MAX_VIDAS = 9;` | Nunca, y es uno solo para toda la clase (constante) |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Escribir equals con el tipo equivocado</strong><pre><code>@Override
public boolean equals(Arma otra) {   // debería ser Object
    ...
}</code></pre><p>Resultado:</p><pre><code>method does not override or implement a method from a supertype</code></pre><p><strong>Solución:</strong> El parámetro de <code>equals</code> siempre es <code>Object</code>. Sin <code>@Override</code>, este error no saldría y <code>equals</code> no funcionaría en las colecciones.</p></div>

**Compruébalo.** Si borras el método `equals` de `Arma`, ¿qué devuelve `a.equals(b)`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`false`.** Sin sobrescribirlo, `equals` se comporta como `==`: solo es `true` si es el mismo objeto.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la anotación que va encima de `toString`.

```java
@___
public String toString() {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
@Override
public String toString() {
```

</details>

**B2.** Añade a `Arma` el método `void mejorar() { this.impacto = 20; }` y compila. ¿Qué ocurre y por qué?

<details markdown="1">
<summary>Ver solución</summary>

No compila: `cannot assign a value to final variable impacto`. Un atributo `final` solo se asigna una vez, en el constructor. Para un arma más potente, crea otra: `new Arma("LASER", 20)`.

</details>

**B3.** Añade a la `Nave` del nivel 3 un `toString()` que devuelva, por ejemplo, `Rayo | vidas: 3`.

<details markdown="1">
<summary>Ver solución</summary>

```java
@Override
public String toString() {
    return nombre + " | vidas: " + vidas;
}
```

</details>

### Estándar

**E1.** Añade a `Nave` los métodos `equals` y `hashCode`: dos naves son iguales si tienen el mismo nombre. Compara `new Nave("Rayo", 3)` con `new Nave("Rayo", 1)` y muestra la primera.

Resultado esperado:

```text
Rayo | vidas: 3
true
```

**E2.** Mete dos `new Arma("LASER", 10)` en un `HashSet<Arma>` y muestra su tamaño. Después borra `hashCode` y repite. ¿Qué cambia?

Resultado esperado:

```text
1
```

> Sin `hashCode`, el tamaño pasa a ser 2: el conjunto no detecta que las dos armas son iguales. Por eso `equals` y `hashCode` van siempre juntos.

### Reto (opcional)

Convierte `Arma` en un `record`: `record Arma(String nombre, int impacto) { }`. Comprueba que `equals` y `hashCode` funcionan sin escribirlos. ¿Qué muestra ahora `toString()`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n4-1" data-grupo="l04-n4"><span>Sé sobrescribir <code>toString()</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n4-2" data-grupo="l04-n4"><span>Sé explicar la diferencia entre <code>==</code> y <code>equals</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n4-3" data-grupo="l04-n4"><span>Sé por qué <code>equals</code> y <code>hashCode</code> van juntos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n4-4" data-grupo="l04-n4"><span>Sé qué es un atributo <code>final</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n4-5" data-grupo="l04-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/31-encapsulacion-y-validacion/' | relative_url }}">← Getters, setters y validación</a>
  <a href="{{ '/java/leccion04/32-paquetes-visibilidad-e-importaciones/' | relative_url }}">Paquetes, visibilidad e importaciones →</a>
</div>
