---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Métodos: parámetros y retorno"
search_title: "Lección 02 · Métodos: parámetros y retorno"
search_description: "Un método agrupa unas instrucciones con un nombre para usarlas cuando quieras. Recibe datos por sus parámetros y puede devolver un resultado con return. Java pasa a los parámetros una copia del valor: cambiarla dentro del método no cambia la variable de fuera."
permalink: /java/leccion02/16-metodos-parametros-y-retorno/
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

# Métodos: parámetros y retorno

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir métodos propios con parámetros y valor de retorno.
- Entender que Java pasa a los métodos una copia del valor.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 1 a 7.

<div class="cla-note"><strong>En una frase</strong><p>Un método agrupa unas instrucciones con un nombre para usarlas cuando quieras. Recibe datos por sus <a href="{{ '/java/glosario/' | relative_url }}#parametro">parámetros</a> y puede devolver un resultado con <a href="{{ '/java/glosario/' | relative_url }}#return">return</a>. Java pasa a los parámetros una <strong>copia</strong> del valor: cambiarla dentro del método no cambia la variable de fuera.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/16.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/16.svg' | relative_url }}" alt="Tres paneles. A la izquierda, main y los métodos mostrarTitulo, calcularPuntos, medalla y perderVida. En el centro, main envía 3 a calcularPuntos, que devuelve 150; envía 150 a medalla, que devuelve ORO; y envía una copia de vidas a perderVida, que la baja a 2 mientras la variable de main sigue en 3. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, main y los métodos mostrarTitulo, calcularPuntos, medalla y perderVida. En el centro, main envía 3 a calcularPuntos, que devuelve 150; envía 150 a medalla, que devuelve ORO; y envía una copia de vidas a perderVida, que la baja a 2 mientras la variable de main sigue en 3. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>main</code> llama a cuatro métodos propios: uno sin parámetros, dos que devuelven un valor y uno que recibe las vidas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada llamada envía valores a los parámetros. <code>return</code> devuelve el resultado. El método recibe una copia del valor, no la variable.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El título, 150 puntos, <code>ORO</code> y las vidas: 2 dentro del método y 3 en <code>main</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un método recibe datos por sus parámetros y devuelve un resultado con <code>return</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    static final int PUNTOS_POR_ENEMIGO = 50;

    public static void main(String[] args) {
        mostrarTitulo();
        int puntos = calcularPuntos(3);
        System.out.println("Puntos: " + puntos);
        System.out.println("Medalla: " + medalla(puntos));
        int vidas = 3;
        perderVida(vidas);
        System.out.println("Vidas en main: " + vidas);
    }

    static void mostrarTitulo() {
        System.out.println("*** ASTRO PIXEL ***");
    }

    static int calcularPuntos(int enemigos) {
        return enemigos * PUNTOS_POR_ENEMIGO;
    }

    static String medalla(int puntos) {
        return puntos >= 150 ? "ORO" : "PLATA";
    }

    static void perderVida(int vidas) {
        vidas--;
        System.out.println("Vidas dentro del metodo: " + vidas);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
*** ASTRO PIXEL ***
Puntos: 150
Medalla: ORO
Vidas dentro del metodo: 2
Vidas en main: 3
```

### Línea a línea

1. `static void mostrarTitulo()` no recibe nada (paréntesis vacíos) y no devuelve nada (`void`).
2. `static int calcularPuntos(int enemigos)` recibe un `int` en el **parámetro** `enemigos` y devuelve un `int` con `return`.
3. `calcularPuntos(3)` envía el **argumento** 3. El resultado, 150, se guarda en `puntos`.
4. `medalla(puntos)` devuelve un `String`. Puedes usar la llamada directamente dentro de otra expresión.
5. `perderVida(vidas)` recibe **una copia** de `vidas`. Dentro baja a 2, pero la variable de `main` sigue valiendo 3: en Java, los argumentos se **pasan por valor**.
6. Los métodos son `static` porque se llaman desde `main`, que también lo es. Los métodos de objeto llegarán en la lección 04.

### Partes de un método

| Parte | En `static int calcularPuntos(int enemigos)` |
|---|---|
| Modificador | `static` |
| Tipo de retorno | `int` (o `void` si no devuelve nada) |
| Nombre | `calcularPuntos`, en *lowerCamelCase* y con un verbo |
| Parámetros | `(int enemigos)`, separados por comas si hay varios |
| Cuerpo | Entre llaves; si no es `void`, termina con `return` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar el return</strong><pre><code>static int doble(int n) {
    int r = n * 2;
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:7: error: missing return statement
    }
    ^
1 error</code></pre><p><strong>Solución:</strong> Un método que no es <code>void</code> debe devolver un valor en todos los casos. Añade <code>return r;</code> antes de la llave de cierre.</p></div>

**Compruébalo.** ¿Qué muestra `System.out.println(calcularPuntos(2) + calcularPuntos(1));`?

<details markdown="1">
<summary>Ver respuesta</summary>

**150**: 100 + 50.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la cabecera de un método que recibe un `int` y devuelve un `boolean`.

```java
static ___ estaVivo(int vidas) {
    return vidas > 0;
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
static boolean estaVivo(int vidas) {
    return vidas > 0;
}
```

</details>

**B2.** Escribe la llamada que muestra la medalla de una partida con 90 puntos.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(medalla(90));
```

</details>

**B3.** Después de llamar a `perderVida(vidas)`, ¿cuánto vale `vidas` en `main`? ¿Por qué?

<details markdown="1">
<summary>Ver solución</summary>

Sigue valiendo `3`: el método recibe una copia del valor, no la variable.

</details>

### Estándar

**E1.** Escribe `static int sumarBonus(int puntos, int bonus)`, que devuelve la suma, y `static String etiqueta(String nombre, int puntos)`, que devuelve, por ejemplo, `Rayo: 175`. Úsalos con 150 y 25.

Resultado esperado:

```text
Rayo: 175
```

**E2.** Escribe `static double litrosNecesarios(double km)`, que devuelve `km * 0.25` usando una constante, y muestra el resultado para 1200 km.

Resultado esperado:

```text
Litros: 300.0
```

### Reto (opcional)

Escribe un método `perderVida` que **devuelva** las vidas que quedan y úsalo así: `vidas = perderVida(vidas);`. Comprueba que ahora sí cambia el valor en `main`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n8-1" data-grupo="l02-n8"><span>Sé escribir un método con parámetros y <code>return</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n8-2" data-grupo="l02-n8"><span>Sé distinguir un método <code>void</code> de uno que devuelve un valor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n8-3" data-grupo="l02-n8"><span>Sé qué significa pasar por valor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n8-4" data-grupo="l02-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/15-clases-de-la-biblioteca/' | relative_url }}">← Clases de la biblioteca: Math, Random y LocalDate</a>
  <a href="{{ '/java/leccion02/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
