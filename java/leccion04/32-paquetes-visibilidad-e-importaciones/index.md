---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Paquetes, visibilidad e importaciones"
search_title: "Lección 04 · Paquetes, visibilidad e importaciones"
search_description: "Un paquete es una carpeta con nombre para agrupar clases. Para usar una clase de otro paquete, la importas con import. Solo puedes usar lo que es public."
permalink: /java/leccion04/32-paquetes-visibilidad-e-importaciones/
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

# Paquetes, visibilidad e importaciones

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 9</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Organizar las clases en paquetes que coinciden con carpetas.
- Usar `public` e `import` para usar una clase desde otro paquete.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 4.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#paquete">paquete</a> es una carpeta con nombre para agrupar clases. Para usar una clase de otro paquete, la importas con <code>import</code>. Solo puedes usar lo que es <code>public</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/32.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/32.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de los dos archivos. En el centro, el árbol de carpetas: src, arcade, modelo con Nave.java y app con MisionMarte.java, y la línea import arcade.modelo.Nave. A la derecha, la salida: Rayo | vidas: 2." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de los dos archivos. En el centro, el árbol de carpetas: src, arcade, modelo con Nave.java y app con MisionMarte.java, y la línea import arcade.modelo.Nave. A la derecha, la salida: Rayo | vidas: 2.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Hay dos archivos en dos paquetes: <code>Nave</code> en <code>arcade.modelo</code> y <code>MisionMarte</code> en <code>arcade.app</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada paquete es una carpeta. <code>MisionMarte</code> puede usar <code>Nave</code> porque la importa con <code>import</code> y porque <code>Nave</code> es <code>public</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La nave descrita por su <code>toString</code>: <code>Rayo | vidas: 2</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un paquete es una carpeta; para usar una clase de otro paquete hacen falta <code>public</code> e <code>import</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/arcade/modelo/Nave.java**

```java
package arcade.modelo;

public class Nave {
    public static final int MAX_VIDAS = 9;

    private String nombre;
    private int vidas;

    public Nave(String nombre, int vidas) {
        if (vidas < 1 || vidas > MAX_VIDAS) {
            throw new IllegalArgumentException("una nave necesita entre 1 y " + MAX_VIDAS + " vidas");
        }
        this.nombre = validarNombre(nombre);
        this.vidas = vidas;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = validarNombre(nombre);
    }

    private static String validarNombre(String nombre) {
        if (nombre == null || nombre.isBlank()) {
            throw new IllegalArgumentException("el nombre no puede quedar en blanco");
        }
        return nombre;
    }

    public int getVidas() {
        return vidas;
    }

    public void recibirImpacto() {
        if (vidas > 0) {
            vidas--;
        }
    }

    public boolean isDestruida() {
        return vidas == 0;
    }

    @Override
    public String toString() {
        return nombre + " | vidas: " + vidas;
    }
}
```

**src/arcade/app/MisionMarte.java**

```java
package arcade.app;

import arcade.modelo.Nave;

public class MisionMarte {
    public static void main(String[] args) {
        Nave rayo = new Nave("Rayo", 3);
        rayo.recibirImpacto();
        System.out.println(rayo);
    }
}
```

**Compilar y ejecutar** (desde la carpeta que contiene `src`). Con varios archivos y paquetes, ya sí se usa `javac`:

```text
javac -d out src/arcade/modelo/Nave.java src/arcade/app/MisionMarte.java
java -cp out arcade.app.MisionMarte
```

**Resultado esperado**

```text
Rayo | vidas: 2
```

### Línea a línea

1. La primera línea de cada archivo dice su paquete: `package arcade.modelo;`.
2. La carpeta coincide con el paquete: `arcade.modelo` va en `src/arcade/modelo/`.
3. `import arcade.modelo.Nave;` permite escribir `Nave` en `MisionMarte` sin el nombre completo.
4. La clase, el constructor, los métodos y la constante `MAX_VIDAS` son `public` porque se usan desde otro paquete. Los campos siguen siendo `private`.
5. `println(rayo)` usa el `toString()` del nivel 4.

### Los cuatro niveles de acceso

Cada miembro de una clase (atributo, constructor o método) tiene uno de estos cuatro niveles:

| Modificador | Su clase | Su paquete | Clases hijas de otro paquete | Cualquier clase |
|---|---|---|---|---|
| `public` | Sí | Sí | Sí | Sí |
| `protected` | Sí | Sí | Sí | No |
| *(ninguno: acceso de paquete)* | Sí | Sí | No | No |
| `private` | Sí | No | No | No |

Regla práctica: los atributos, `private`; `public`, solo lo que otros paquetes necesitan usar; `protected`, lo que deben usar las clases hijas (nivel 8).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar public en la clase</strong><pre><code>class Nave {   // sin public
    ...
}</code></pre><p>Resultado:</p><pre><code>Nave is not public in arcade.modelo; cannot be accessed from outside package</code></pre><p><strong>Solución:</strong> Una clase sin <code>public</code> solo se ve dentro de su paquete. Escribe <code>public class Nave</code>.</p></div>

**Compruébalo.** Quieres crear la clase `Arma` en el paquete `arcade.modelo`. ¿En qué carpeta va?

<details markdown="1">
<summary>Ver respuesta</summary>

**En `src/arcade/modelo/Arma.java`.** Y su primera línea es `package arcade.modelo;`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la primera línea de `Nave.java`.

```java
package ___;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
package arcade.modelo;
```

</details>

**B2.** Completa la línea que necesita `MisionMarte.java` para usar `Nave`.

```java
___ arcade.modelo.Nave;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
import arcade.modelo.Nave;
```

</details>

**B3.** Escribe la ruta completa del archivo `MisionMarte.java` del paquete `arcade.app`.

<details markdown="1">
<summary>Ver solución</summary>

`src/arcade/app/MisionMarte.java`

</details>

### Estándar

**E1.** Crea la clase pública `Arma` del nivel 4 en el paquete `arcade.modelo` y úsala desde `MisionMarte` para mostrar `new Arma("LASER", 10)`. Recuerda añadirla al comando `javac`.

Resultado esperado:

```text
LASER (10 de impacto)
```

**E2.** Quita `public` de `public class Nave` y compila. Copia el error y explica qué significa. Después, vuelve a ponerlo.

Resultado esperado:

```text
Nave is not public in arcade.modelo; cannot be accessed from outside package
```

### Reto (opcional)

Crea el paquete `arcade.util` con una clase `Pantalla` y un método `public static String titulo(String texto)` que devuelva el texto en mayúsculas entre asteriscos: `*** ASTRO PIXEL ***`. Úsalo desde `MisionMarte`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-n5-1" data-grupo="l04-n5"><span>Sé qué indica la línea <code>package</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n5-2" data-grupo="l04-n5"><span>Sé usar <code>import</code> para una clase de otro paquete.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n5-3" data-grupo="l04-n5"><span>He compilado un proyecto con dos paquetes.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-n5-4" data-grupo="l04-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion04/tostring-equals-y-hashcode/' | relative_url }}">← toString, equals y hashCode</a>
  <a href="{{ '/java/leccion04/33-metodos-estaticos-y-de-instancia/' | relative_url }}">Métodos estáticos y de instancia →</a>
</div>
