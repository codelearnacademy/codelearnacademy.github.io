---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Variables y tipos primitivos"
search_title: "Lección 02 · Variables y tipos primitivos"
search_description: "Una variable es una caja con nombre que guarda un dato. Su tipo dice qué puede guardar: números enteros (int, long), decimales (double), verdadero o falso (boolean), un carácter (char) o un texto (String)."
permalink: /java/leccion02/09-variables-y-tipos-primitivos/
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

# Variables y tipos primitivos

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Declarar variables con su tipo y darles un valor.
- Elegir el tipo primitivo adecuado para cada dato.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** La lección 01: escribir, compilar y ejecutar un programa.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#variable">variable</a> es una caja con nombre que guarda un dato. Su <a href="{{ '/java/glosario/' | relative_url }}#tipo">tipo</a> dice qué puede guardar: números enteros (<code>int</code>, <code>long</code>), decimales (<code>double</code>), verdadero o falso (<code>boolean</code>), un carácter (<code>char</code>) o un texto (<code>String</code>).</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/09.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/09.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código que declara las variables del piloto. En el centro, seis cajas con etiqueta: String piloto con Rayo, int vidas con 3, long puntos, double combustible con 75.5, boolean escudoActivo con true y char rango con A. A la derecha, la salida con los datos y las vidas tras el impacto: 2." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código que declara las variables del piloto. En el centro, seis cajas con etiqueta: String piloto con Rayo, int vidas con 3, long puntos, double combustible con 75.5, boolean escudoActivo con true y char rango con A. A la derecha, la salida con los datos y las vidas tras el impacto: 2.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se declaran seis variables, cada una con su tipo: <code>String</code>, <code>int</code>, <code>long</code>, <code>double</code>, <code>boolean</code> y <code>char</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada variable es una caja con nombre que guarda un valor de su tipo. <code>vidas = vidas - 1</code> cambia lo que hay en la caja.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los seis datos del piloto y, al final, las vidas tras el impacto: 2.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una variable tiene tipo, nombre y valor; el tipo decide qué puede guardar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        String piloto = "Rayo";
        int vidas = 3;
        long puntos = 2_500_000_000L;
        double combustible = 75.5;
        boolean escudoActivo = true;
        char rango = 'A';
        System.out.println("Piloto: " + piloto);
        System.out.println("Vidas: " + vidas);
        System.out.println("Puntos: " + puntos);
        System.out.println("Combustible: " + combustible);
        System.out.println("Escudo: " + escudoActivo);
        System.out.println("Rango: " + rango);
        vidas = vidas - 1;
        System.out.println("Vidas tras el impacto: " + vidas);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Piloto: Rayo
Vidas: 3
Puntos: 2500000000
Combustible: 75.5
Escudo: true
Rango: A
Vidas tras el impacto: 2
```

### Línea a línea

1. `int vidas = 3;` declara una variable: primero el **tipo**, luego el **nombre** y, con `=`, su **valor inicial**.
2. `long puntos = 2_500_000_000L;` usa `long` porque el número no cabe en un `int`. La `L` final indica que el literal es `long`, y los `_` solo ayudan a leerlo.
3. `double` guarda decimales, con punto: `75.5`. `boolean` solo admite `true` o `false`. `char` guarda un carácter entre comillas simples: `'A'`.
4. `String` no es un tipo primitivo: es una clase. Lo verás a fondo en el nivel 6.
5. `vidas = vidas - 1;` calcula `vidas - 1` y guarda el resultado en la misma variable: ahora vale 2.
6. Los nombres de variable empiezan en minúscula y, si tienen varias palabras, las siguientes empiezan en mayúscula: `escudoActivo`.

### Los 8 tipos primitivos

| Tipo | Guarda | Ejemplo | Rango aproximado |
|---|---|---|---|
| `byte` | Entero muy pequeño | `byte nivel = 5;` | −128 a 127 |
| `short` | Entero pequeño | `short altura = 3000;` | −32 768 a 32 767 |
| `int` | Entero (el más usado) | `int vidas = 3;` | ± 2 100 millones |
| `long` | Entero muy grande | `long puntos = 2_500_000_000L;` | ± 9 trillones |
| `float` | Decimal con menos precisión | `float escala = 1.5f;` | unos 7 dígitos |
| `double` | Decimal (el más usado) | `double combustible = 75.5;` | unos 15 dígitos |
| `boolean` | Verdadero o falso | `boolean escudoActivo = true;` | `true` o `false` |
| `char` | Un carácter | `char rango = 'A';` | un carácter Unicode |

Regla práctica: `int` para contar, `double` para medir, `boolean` para sí o no, `String` para textos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un número que no cabe en un int</strong><pre><code>int puntos = 2500000000;</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:3: error: integer number too large
        int puntos = 2500000000;
                     ^
1 error</code></pre><p><strong>Solución:</strong> Un <code>int</code> llega hasta 2 147 483 647. Usa <code>long</code> y añade una <code>L</code> al número: <code>long puntos = 2_500_000_000L;</code>.</p></div>

**Compruébalo.** ¿Qué tipo usarías para guardar si la partida está en pausa?

<details markdown="1">
<summary>Ver respuesta</summary>

**`boolean`**: solo puede estar en pausa (`true`) o no (`false`).

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la declaración para guardar 75.5 litros.

```java
___ combustible = 75.5;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
double combustible = 75.5;
```

</details>

**B2.** Declara una variable `char` llamada `tecla` con el carácter `P` y muéstrala.

<details markdown="1">
<summary>Ver solución</summary>

```java
char tecla = 'P';
System.out.println(tecla);
```

</details>

**B3.** ¿Qué muestra este código?

```java
int vidas = 3;
vidas = vidas + 2;
System.out.println(vidas);
```

<details markdown="1">
<summary>Ver solución</summary>

Muestra `5`: primero calcula `3 + 2` y después lo guarda en `vidas`.

</details>

### Estándar

**E1.** Declara las variables de un enemigo: `tipo` (texto, `"Dron"`), `energia` (entero, 20), `velocidad` (decimal, 3.5) y `jefe` (`false`). Muéstralas así:

Resultado esperado:

```text
Enemigo: Dron | Energia: 20 | Velocidad: 3.5 | Jefe: false
```

**E2.** Crea `int disparos = 10;` y `int aciertos = 7;`. Después, resta 2 a `disparos` y suma 1 a `aciertos`, y muestra los dos valores.

Resultado esperado:

```text
Disparos: 8
Aciertos: 8
```

### Reto (opcional)

Muestra el valor más grande que cabe en un `int` y en un `long` con `Integer.MAX_VALUE` y `Long.MAX_VALUE`. ¿Qué pasa si sumas 1 al máximo de un `int`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-n1-1" data-grupo="l02-n1"><span>Sé declarar una variable con tipo, nombre y valor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n1-2" data-grupo="l02-n1"><span>Sé elegir entre <code>int</code>, <code>long</code>, <code>double</code>, <code>boolean</code> y <code>char</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n1-3" data-grupo="l02-n1"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-n1-4" data-grupo="l02-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion02/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion02/10-literales-constantes-y-var/' | relative_url }}">Literales, constantes y var →</a>
</div>
