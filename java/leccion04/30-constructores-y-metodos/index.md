---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Constructores y métodos"
search_title: "Lección 04 · Constructores y métodos"
search_description: "El constructor prepara la nave en cuanto se crea. Puede haber varios, con distintos parámetros: es la sobrecarga. Los métodos son las acciones de la nave."
permalink: /java/leccion04/30-constructores-y-metodos/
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

# Constructores y métodos

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 9</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir constructores y sobrecargarlos con `this(...)`.
- Distinguir un método `void` de uno que devuelve un valor.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1: clases, objetos y getters.

<div class="cla-note"><strong>En una frase</strong><p>El <a href="{{ '/java/glosario/' | relative_url }}#constructor">constructor</a> prepara la nave en cuanto se crea. Puede haber varios, con distintos parámetros: es la <a href="{{ '/java/glosario/' | relative_url }}#sobrecarga">sobrecarga</a>. Los <a href="{{ '/java/glosario/' | relative_url }}#metodo">métodos</a> son las acciones de la nave.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/30.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/30.svg' | relative_url }}" alt="Tres paneles. A la izquierda, los dos constructores de Nave. En el centro, new Nave(&quot;Nova&quot;) baja por una flecha hasta this(nombre, 3) y termina en la nave Nova con 3 corazones. A la derecha, la salida: Rayo | vidas: 4, Nova | vidas: 3 y false." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, los dos constructores de Nave. En el centro, new Nave(&quot;Nova&quot;) baja por una flecha hasta this(nombre, 3) y termina en la nave Nova con 3 corazones. A la derecha, la salida: Rayo | vidas: 4, Nova | vidas: 3 y false.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Hay dos constructores: uno recibe el nombre y las vidas; el otro, solo el nombre.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>new Nave("Nova")</code> entra por el constructor corto, que llama al largo con <code>this(nombre, 3)</code>. Por eso Nova empieza con 3 vidas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Rayo empezó con 5 vidas y recibió un impacto: le quedan 4. Nova tiene 3. <code>isDestruida()</code> responde <code>false</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> El constructor prepara el objeto, y con <code>this(...)</code> un constructor reutiliza a otro.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        Nave rayo = new Nave("Rayo", 5);
        Nave nova = new Nave("Nova");   // usa el constructor de 3 vidas

        rayo.recibirImpacto();

        System.out.println(rayo.getNombre() + " | vidas: " + rayo.getVidas());
        System.out.println(nova.getNombre() + " | vidas: " + nova.getVidas());
        System.out.println(rayo.isDestruida());
    }
}

class Nave {
    private String nombre;
    private int vidas;

    Nave(String nombre, int vidas) {
        this.nombre = nombre;
        this.vidas = vidas;
    }

    Nave(String nombre) {
        this(nombre, 3);   // llama al otro constructor
    }

    void recibirImpacto() {   // void: hace algo y no devuelve nada
        if (vidas > 0) {
            vidas--;
        }
    }

    boolean isDestruida() {   // devuelve un valor
        return vidas == 0;
    }

    String getNombre() {
        return nombre;
    }

    int getVidas() {
        return vidas;
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo con `java MisionMarte.java`. Desde JDK 11 no hace falta compilar antes con `javac` cuando todo está en un solo archivo.

**Resultado esperado**

```text
Rayo | vidas: 4
Nova | vidas: 3
false
```

### Línea a línea

1. El constructor se llama igual que la clase y **no tiene tipo de retorno**: `Nave(String nombre, int vidas)`.
2. `this.nombre = nombre;` copia el parámetro en el campo. `this` significa «esta nave».
3. `this(nombre, 3);` llama al otro constructor. Así la lógica de crear una nave está en un solo sitio.
4. `recibirImpacto()` es `void`: hace algo y no devuelve nada. `isDestruida()` devuelve un `boolean`.
5. Los getters de tipo `boolean` empiezan por `is`: `isDestruida()`. Es la convención de Java.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Escribir un tipo delante del constructor</strong><pre><code>void Nave(String nombre, int vidas) {   // ya no es un constructor
    this.nombre = nombre;
}</code></pre><p>Resultado:</p><pre><code>constructor Nave in class Nave cannot be applied to given types;</code></pre><p><strong>Solución:</strong> Quita <code>void</code>. Con <code>void</code>, Java lo trata como un método normal y la clase se queda sin ese constructor.</p></div>

**Compruébalo.** ¿Qué saldría con `new Nave("Cometa", 1)` seguido de un `recibirImpacto()` y de `isDestruida()`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`true`.** Empieza con 1 vida, pierde 1 y se queda en 0.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el constructor de un parámetro para que use 3 vidas.

```java
Nave(String nombre) {
    this(nombre, ___);
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
Nave(String nombre) {
    this(nombre, 3);
}
```

</details>

**B2.** Completa el constructor principal.

```java
Nave(String nombre, int vidas) {
    this.___ = nombre;
    this.vidas = ___;
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
Nave(String nombre, int vidas) {
    this.nombre = nombre;
    this.vidas = vidas;
}
```

</details>

**B3.** Crea `new Nave("Cometa", 1)`, llama a `recibirImpacto()` y muestra `isDestruida()`. Debe salir `true`.

<details markdown="1">
<summary>Ver solución</summary>

```java
Nave cometa = new Nave("Cometa", 1);
cometa.recibirImpacto();
System.out.println(cometa.isDestruida());
```

</details>

### Estándar

**E1.** Añade un campo `private int escudos`, un constructor `Nave(String nombre, int vidas, int escudos)` y su getter. Haz que el de dos parámetros llame al nuevo con `this(nombre, vidas, 0)`. Prueba con `new Nave("Rayo", 5)` y `new Nave("Cometa", 4, 2)`.

Resultado esperado:

```text
Rayo | vidas: 5 | escudos: 0
Cometa | vidas: 4 | escudos: 2
```

**E2.** Añade el método `boolean puedeSobrevivir(int impactos)`, que devuelve `true` si a la nave le quedan más vidas que impactos. Prueba con una nave de 5 vidas: `puedeSobrevivir(5)` y `puedeSobrevivir(4)`.

Resultado esperado:

```text
false
true
```

### Reto (opcional)

Crea la clase `Enemigo` con dos constructores: `Enemigo(String tipo, int energia)` y `Enemigo(String tipo)`, que empieza con 10 de energía usando `this(...)`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n2-1" data-grupo="l04-n2"><span>Sé escribir un constructor y sobrecargarlo con <code>this(...)</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n2-2" data-grupo="l04-n2"><span>Sé distinguir un método <code>void</code> de uno que devuelve algo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n2-3" data-grupo="l04-n2"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n2-4" data-grupo="l04-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/29-clases-objetos-y-estado/' | relative_url }}">← Clases, objetos y estado</a>
  <a href="{{ '/java/leccion04/31-encapsulacion-y-validacion/' | relative_url }}">Getters, setters y validación →</a>
</div>
