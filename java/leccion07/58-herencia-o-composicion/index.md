---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Herencia o composición"
search_title: "Lección 07 · Herencia o composición"
search_description: "La herencia une mucho: la hija depende de la madre y no puede cambiar de madre. La composición es más flexible: la nave tiene un Arma, que es una interfaz, y puedes darle cualquier arma, incluso cambiarla durante la partida. La regla habitual es preferir la composición y usar la herencia solo cuando de verdad «es un»."
permalink: /java/leccion07/58-herencia-o-composicion/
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

# Herencia o composición

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Decidir entre herencia («es un») y composición («tiene un»).
- Cambiar el comportamiento de un objeto componiéndolo con otro a través de una interfaz.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 5, y la composición de la lección 04.

<div class="cla-note"><strong>En una frase</strong><p>La herencia une mucho: la hija depende de la madre y no puede cambiar de madre. La <a href="{{ '/java/glosario/' | relative_url }}#composicion">composición</a> es más flexible: la nave <strong>tiene un</strong> <code>Arma</code>, que es una interfaz, y puedes darle cualquier arma, incluso cambiarla durante la partida. La regla habitual es <strong>preferir la composición</strong> y usar la herencia solo cuando de verdad «es un».</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/58.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/58.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la interfaz Arma, los records Laser y Misil y la clase Nave con su arma. En el centro, a un lado, un árbol de herencia que crece demasiado con NaveLaser, NaveMisil y NaveLaserConMisil; al otro, una nave con una ranura en la que se encajan, uno tras otro, un láser, un misil y una lambda. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la interfaz Arma, los records Laser y Misil y la clase Nave con su arma. En el centro, a un lado, un árbol de herencia que crece demasiado con NaveLaser, NaveMisil y NaveLaserConMisil; al otro, una nave con una ranura en la que se encajan, uno tras otro, un láser, un misil y una lambda. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>La <code>Nave</code> tiene un <code>Arma</code>, que es una interfaz. Se le dan un láser, unos misiles y una lambda.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>La nave delega el disparo en su arma. Cambiar de arma no exige crear subclases de <code>Nave</code>: basta con otro objeto.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Tres ataques de la misma nave con tres armas distintas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> «Es un» → herencia; «tiene un» → composición. Ante la duda, composición.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {

    interface Arma {
        String disparar();
    }

    record Laser(int potencia) implements Arma {
        @Override
        public String disparar() {
            return "laser de " + potencia;
        }
    }

    record Misil(int cabezas) implements Arma {
        @Override
        public String disparar() {
            return cabezas + " misiles";
        }
    }

    static class Nave {
        private final String nombre;
        private Arma arma;

        Nave(String nombre, Arma arma) {
            this.nombre = nombre;
            this.arma = arma;
        }

        void cambiarArma(Arma nueva) {
            this.arma = nueva;
        }

        String atacar() {
            return nombre + " ataca con " + arma.disparar();
        }
    }

    public static void main(String[] args) {
        Nave rayo = new Nave("Rayo", new Laser(10));
        System.out.println(rayo.atacar());
        rayo.cambiarArma(new Misil(2));
        System.out.println(rayo.atacar());
        rayo.cambiarArma(() -> "un rayo tractor");
        System.out.println(rayo.atacar());
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Rayo ataca con laser de 10
Rayo ataca con 2 misiles
Rayo ataca con un rayo tractor
```

### Línea a línea

1. `interface Arma { String disparar(); }` define qué es un arma. `Laser` y `Misil` son records que la implementan.
2. `Nave` **tiene un** `Arma` en un atributo privado y **delega** en él: `arma.disparar()`.
3. `cambiarArma(...)` sustituye el arma durante la partida. Con herencia, una `NaveLaser` sería láser para siempre.
4. `rayo.cambiarArma(() -> "un rayo tractor")` crea un arma nueva con una lambda, sin escribir ninguna clase: `Arma` es una interfaz funcional.
5. Con herencia harían falta `NaveLaser`, `NaveMisil`, `NaveLaserConEscudo`… una clase por cada combinación. Con composición, las piezas se combinan libremente.

### ¿Herencia o composición?

| Pregunta | Si la respuesta es sí… |
|---|---|
| ¿Se cumple «X **es un** Y» siempre, en todo el programa? | Herencia: `Dron extends Enemigo` |
| ¿X **tiene** o **usa** un Y? | Composición: `Nave` tiene un `Arma` |
| ¿Tendrá que cambiar la pieza mientras el programa funciona? | Composición |
| ¿Habría que crear una subclase por cada combinación? | Composición |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar herencia para reutilizar algo que no «es»</strong><pre><code>class Nave extends Laser { ... }   // una nave no es un láser</code></pre><p>Resultado:</p><pre><code>(compila, pero la nave queda atada al láser para siempre y hereda métodos que no le corresponden)</code></pre><p><strong>Solución:</strong> No da error, pero el diseño es malo. Si la relación es «tiene un», usa composición: un atributo <code>private Arma arma</code> y delegación.</p></div>

**Compruébalo.** Un `Piloto` tiene un `Marcador` y una `Nave`. ¿Herencia o composición?

<details markdown="1">
<summary>Ver respuesta</summary>

**Composición:** un piloto no **es** un marcador ni una nave; los **tiene**.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el atributo que hace la composición.

```java
private ___ arma;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
private Arma arma;
```

</details>

**B2.** ¿Herencia o composición? `Tanque` y `Enemigo`.

<details markdown="1">
<summary>Ver solución</summary>

**Herencia**: un tanque **es un** enemigo.

</details>

**B3.** Crea un arma con una lambda que devuelva `"bolas de plasma"` y dásela a la nave.

<details markdown="1">
<summary>Ver solución</summary>

```java
rayo.cambiarArma(() -> "bolas de plasma");
```

</details>

### Estándar

**E1.** Crea `record Escopeta(int perdigones) implements Arma` y equipa a la nave con una de 8 perdigones.

Resultado esperado:

```text
Rayo ataca con 8 perdigones
```

**E2.** Añade a `Nave` un segundo componente, `interface Escudo { int absorber(int dano); }`, y un método `recibir(int dano)` que muestre el daño que llega tras el escudo. Usa un escudo que absorba la mitad (con una lambda) y recibe 30 de daño.

Resultado esperado:

```text
Rayo recibe 15 de dano
```

### Reto (opcional)

Investiga el patrón de diseño **Estrategia** (*Strategy*) y explica por qué el `Arma` de este nivel es un ejemplo de él.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-n7-1" data-grupo="l07-n7"><span>Sé distinguir «es un» de «tiene un».</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n7-2" data-grupo="l07-n7"><span>Sé cambiar un comportamiento con composición.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n7-3" data-grupo="l07-n7"><span>Sé explicar por qué conviene preferir la composición.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-n7-4" data-grupo="l07-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion07/57-patrones-con-switch-e-instanceof/' | relative_url }}">← Patrones con switch e instanceof</a>
  <a href="{{ '/java/leccion07/59-probar-y-documentar-una-jerarquia/' | relative_url }}">Probar y documentar una jerarquía →</a>
</div>
