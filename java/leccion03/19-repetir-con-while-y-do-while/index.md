---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Repetir con while y do-while"
search_title: "Lección 03 · Repetir con while y do-while"
search_description: "Una estructura de repetición (un bucle) repite un bloque. while comprueba la condición antes de cada vuelta; do-while, después, así que siempre da al menos una. Dentro, algo tiene que cambiar para que la condición acabe siendo falsa."
permalink: /java/leccion03/19-repetir-con-while-y-do-while/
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

# Repetir con while y do-while

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Repetir instrucciones con `while` mientras se cumpla una condición.
- Usar `do-while` cuando el bloque debe ejecutarse al menos una vez, y llevar contadores y acumuladores.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#bucle">estructura de repetición</a> (un bucle) repite un bloque. <code>while</code> comprueba la condición <strong>antes</strong> de cada vuelta; <code>do-while</code>, <strong>después</strong>, así que siempre da al menos una. Dentro, algo tiene que cambiar para que la condición acabe siendo falsa.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/19.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/19.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con while y do-while. En el centro, un circuito: el combustible 100 pasa por la condición ¿mayor o igual que 30?, baja a 70, 40 y 10, y con 10 sale del bucle con 3 saltos; debajo, el do-while ejecuta primero y pregunta después. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con while y do-while. En el centro, un circuito: el combustible 100 pasa por la condición ¿mayor o igual que 30?, baja a 70, 40 y 10, y con 10 sale del bucle con 3 saltos; debajo, el do-while ejecuta primero y pregunta después. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>while</code> salta mientras quede combustible; un <code>do-while</code> hace la cuenta atrás.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>while</code> comprueba la condición antes de cada vuelta; <code>do-while</code>, después, así que se ejecuta al menos una vez.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Tres saltos (70, 40 y 10 litros) y la cuenta atrás de 3 a 1.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un bucle repite mientras la condición sea verdadera; algo dentro debe hacer que deje de serlo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        int combustible = 100;
        int saltos = 0;
        while (combustible >= 30) {
            combustible -= 30;
            saltos++;
            System.out.println("Salto " + saltos + " | combustible: " + combustible);
        }
        System.out.println("Saltos posibles: " + saltos);

        int cuenta = 3;
        do {
            System.out.println("Despegue en " + cuenta);
            cuenta--;
        } while (cuenta > 0);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Salto 1 | combustible: 70
Salto 2 | combustible: 40
Salto 3 | combustible: 10
Saltos posibles: 3
Despegue en 3
Despegue en 2
Despegue en 1
```

### Línea a línea

1. `while (combustible >= 30)` se comprueba antes de cada vuelta. Con 10 litros es falsa y el bucle termina.
2. `combustible -= 30;` hace que la condición cambie. Sin esta línea, el bucle no terminaría nunca: un **bucle infinito**.
3. `saltos` es un **contador**: suma 1 en cada vuelta. Un **acumulador** suma cantidades variables, como `total += puntos`.
4. `do { ... } while (cuenta > 0);` ejecuta el bloque y **después** comprueba. Termina con `;`.
5. Usa `do-while` cuando necesitas hacer algo al menos una vez, como mostrar un menú antes de saber qué elige el jugador.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un bucle que no termina</strong><pre><code>while (combustible &gt;= 30) {
    saltos++;   // falta: combustible -= 30;
}</code></pre><p>Resultado:</p><pre><code>(el programa no muestra nada y no termina)</code></pre><p><strong>Solución:</strong> La condición nunca cambia. Para el programa con <strong>Ctrl + C</strong> en la terminal (o con el botón rojo del IDE) y añade la línea que gasta combustible.</p></div>

**Compruébalo.** Si `combustible` empieza en 20, ¿cuántas veces se ejecuta el `while`?

<details markdown="1">
<summary>Ver respuesta</summary>

**Ninguna.** `20 >= 30` es falso desde el principio. Un `do-while` sí daría una vuelta.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para que el bucle se repita mientras queden vidas.

```java
___ (vidas > 0) {
    vidas--;
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
while (vidas > 0) {
    vidas--;
}
```

</details>

**B2.** ¿En qué se diferencia `do-while` de `while`?

<details markdown="1">
<summary>Ver solución</summary>

`do-while` comprueba la condición **después** de cada vuelta, así que siempre se ejecuta al menos una vez.

</details>

**B3.** Escribe un `while` que muestre los números del 1 al 5.

<details markdown="1">
<summary>Ver solución</summary>

```java
int i = 1;
while (i <= 5) {
    System.out.println(i);
    i++;
}
```

</details>

### Estándar

**E1.** Un escudo empieza con 100 de energía y cada impacto le quita 35. Con un `while`, muestra la energía tras cada impacto mientras sea mayor que 0, y cuántos impactos ha aguantado.

Resultado esperado:

```text
Energia: 65
Energia: 30
Energia: -5
Impactos: 3
```

**E2.** Con un `while` y un acumulador, suma las puntuaciones 10, 20, 30… hasta que el total supere 100. Muestra el total y cuántos números has sumado.

Resultado esperado:

```text
Total: 150
Sumados: 5
```

> En el primer ejercicio, la condición se comprueba antes de cada impacto; por eso aparece el valor negativo antes de terminar.

### Reto (opcional)

Escribe un menú con `do-while` y `Scanner` que muestre `1. Jugar`, `2. Records`, `0. Salir` y se repita hasta que el jugador escriba 0.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n3-1" data-grupo="l03-n3"><span>Sé escribir un <code>while</code> que termina.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n3-2" data-grupo="l03-n3"><span>Sé cuándo usar <code>do-while</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n3-3" data-grupo="l03-n3"><span>Sé usar contadores y acumuladores.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n3-4" data-grupo="l03-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/18-elegir-con-switch/' | relative_url }}">← Elegir con switch</a>
  <a href="{{ '/java/leccion03/20-arrays-for-y-for-each/' | relative_url }}">Arrays, for y for-each →</a>
</div>
