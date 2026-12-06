---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "abstract, final y sealed"
search_title: "Lección 07 · abstract, final y sealed"
search_description: "Una clase abstract no se puede instanciar: existe para que otras hereden de ella, y sus métodos abstractos obligan a las hijas a escribirlos. Con final, una clase no admite hijas y un método no se puede sobrescribir. Con sealed (Java 17), la clase dice exactamente qué hijas permite."
permalink: /java/leccion07/55-abstract-final-y-sealed/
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

# abstract, final y sealed

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Forzar la herencia con clases y métodos `abstract`.
- Bloquearla con `final` y limitarla con `sealed` y `permits`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 3.

<div class="cla-note"><strong>En una frase</strong><p>Una clase <a href="{{ '/java/glosario/' | relative_url }}#abstract">abstract</a> no se puede instanciar: existe para que otras hereden de ella, y sus métodos abstractos <strong>obligan</strong> a las hijas a escribirlos. Con <a href="{{ '/java/glosario/' | relative_url }}#final">final</a>, una clase no admite hijas y un método no se puede sobrescribir. Con <a href="{{ '/java/glosario/' | relative_url }}#sealed">sealed</a> (Java 17), la clase dice exactamente qué hijas permite.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/55.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/55.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase abstracta y sellada Enemigo y las clases finales Dron y Jefe. En el centro, Enemigo dibujada con borde discontinuo y la etiqueta abstract; una puerta con la etiqueta permits deja pasar solo a Dron y Jefe, que llevan un candado final; una tercera clase, Tanque, queda fuera. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase abstracta y sellada Enemigo y las clases finales Dron y Jefe. En el centro, Enemigo dibujada con borde discontinuo y la etiqueta abstract; una puerta con la etiqueta permits deja pasar solo a Dron y Jefe, que llevan un candado final; una tercera clase, Tanque, queda fuera. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>Enemigo</code> es abstracta y sellada: solo permite a <code>Dron</code> y <code>Jefe</code>, que son finales. <code>informe()</code> es un método final.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>No se puede crear un <code>Enemigo</code> genérico ni heredar de otras clases. Cada subclase está obligada a escribir <code>puntos()</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El informe de cada enemigo con sus puntos y el total: 550.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>abstract</code> obliga a heredar, <code>final</code> lo impide y <code>sealed</code> dice exactamente quién puede heredar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {

    abstract static sealed class Enemigo permits Dron, Jefe {
        private final String nombre;

        protected Enemigo(String nombre) {
            this.nombre = nombre;
        }

        final String getNombre() {
            return nombre;
        }

        abstract int puntos();

        final String informe() {
            return nombre + " vale " + puntos() + " puntos";
        }
    }

    static final class Dron extends Enemigo {
        Dron(String nombre) {
            super(nombre);
        }

        @Override
        int puntos() {
            return 50;
        }
    }

    static final class Jefe extends Enemigo {
        Jefe(String nombre) {
            super(nombre);
        }

        @Override
        int puntos() {
            return 500;
        }
    }

    public static void main(String[] args) {
        Enemigo[] enemigos = {new Dron("D-1"), new Jefe("Coloso")};
        int total = 0;
        for (Enemigo e : enemigos) {
            System.out.println(e.informe());
            total += e.puntos();
        }
        System.out.println("Total: " + total);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
D-1 vale 50 puntos
Coloso vale 500 puntos
Total: 550
```

### Línea a línea

1. `abstract static sealed class Enemigo permits Dron, Jefe` es **abstracta** (no se puede hacer `new Enemigo(...)`) y **sellada** (solo `Dron` y `Jefe` pueden heredar).
2. `abstract int puntos();` no tiene cuerpo. Cada subclase **debe** escribirlo; si no, no compila.
3. `final String informe()` no se puede sobrescribir: todas las subclases informan igual.
4. `informe()` llama a `puntos()`, que es abstracto: se ejecuta el de cada subclase. Es el patrón **plantilla**: la madre fija los pasos y las hijas completan los detalles.
5. `static final class Dron` es **final**: nadie puede heredar de ella. Las subclases de una clase sellada deben ser `final`, `sealed` o `non-sealed`.
6. El constructor de `Enemigo` es `protected`: solo lo usan las subclases.

### ¿Qué modificador uso?

| Quiero… | Escribo |
|---|---|
| Que nadie cree objetos de la madre y que las hijas completen métodos | `abstract class` y `abstract` en los métodos |
| Que nadie herede de una clase | `final class` (como `String`) |
| Que nadie sobrescriba un método | `final` en el método |
| Que solo hereden unas clases concretas | `sealed class ... permits A, B` |
| Que una hija de una clase sellada vuelva a estar abierta | `non-sealed class` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Crear un objeto de una clase abstracta</strong><pre><code>Enemigo e = new Enemigo();</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: Enemigo is abstract; cannot be instantiated</code></pre><p><strong>Solución:</strong> Una clase abstracta solo sirve como madre. Crea un objeto de una subclase concreta: <code>Enemigo e = new Dron("D-1");</code>.</p></div>

**Compruébalo.** ¿Qué pasa si añades `static final class Tanque extends Enemigo` sin tocar `permits`?

<details markdown="1">
<summary>Ver respuesta</summary>

**No compila:** `class is not allowed to extend sealed class: Enemigo (as it is not listed in its 'permits' clause)`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para que las subclases estén obligadas a escribir el método.

```java
___ int puntos();
```

<details markdown="1">
<summary>Ver solución</summary>

```java
abstract int puntos();
```

</details>

**B2.** ¿Qué error da `class SuperJefe extends Jefe` si `Jefe` es `final`?

<details markdown="1">
<summary>Ver solución</summary>

`cannot inherit from final Jefe`.

</details>

**B3.** Añade `Tanque` a la jerarquía: inclúyelo en `permits` y escribe la clase con 120 puntos.

<details markdown="1">
<summary>Ver solución</summary>

```java
abstract static sealed class Enemigo permits Dron, Jefe, Tanque { ... }

static final class Tanque extends Enemigo {
    Tanque(String nombre) {
        super(nombre);
    }

    @Override
    int puntos() {
        return 120;
    }
}
```

</details>

### Estándar

**E1.** Añade a `Enemigo` un método abstracto `int energiaInicial()` (Dron 20, Jefe 100) y haz que `informe()` lo incluya. Muestra el informe de los dos.

Resultado esperado:

```text
D-1 vale 50 puntos (energia 20)
Coloso vale 500 puntos (energia 100)
```

**E2.** Intenta sobrescribir `informe()` en `Jefe`. Copia el error y explica qué protege `final` en este caso.

Resultado esperado:

```text
informe() in Jefe cannot override informe() in Enemigo
  overridden method is final
```

### Reto (opcional)

Haz `Jefe` `non-sealed` y crea `JefeFinal extends Jefe`. ¿Por qué lo permite el compilador ahora?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n4-1" data-grupo="l07-n4"><span>Sé crear clases y métodos abstractos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n4-2" data-grupo="l07-n4"><span>Sé bloquear la herencia con <code>final</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n4-3" data-grupo="l07-n4"><span>Sé limitarla con <code>sealed</code> y <code>permits</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n4-4" data-grupo="l07-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/54-sobrescritura-y-polimorfismo/' | relative_url }}">← Sobrescritura y polimorfismo</a>
  <a href="{{ '/java/leccion07/56-interfaces-como-contratos/' | relative_url }}">Interfaces como contratos →</a>
</div>
