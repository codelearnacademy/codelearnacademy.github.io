---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Decidir con if, else if y else"
search_title: "Lección 03 · Decidir con if, else if y else"
search_description: "Una estructura de selección decide qué código se ejecuta. if ejecuta un bloque si la condición es verdadera; else if prueba otra condición; else recoge el resto de casos. Solo se ejecuta uno de los caminos."
permalink: /java/leccion03/17-decidir-con-if/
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

# Decidir con if, else if y else

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir decisiones con `if`, `else if` y `else`.
- Combinar condiciones con `&&`, `||` y `!`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** La lección 02: variables, operadores relacionales y lógicos.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#seleccion">estructura de selección</a> decide qué código se ejecuta. <code>if</code> ejecuta un bloque si la condición es verdadera; <code>else if</code> prueba otra condición; <code>else</code> recoge el resto de casos. Solo se ejecuta <strong>uno</strong> de los caminos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/17.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/17.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con if, else if y else. En el centro, el combustible 35 baja por tres rombos: ¿más de 50? no; ¿más de 20? sí, y sale RESERVA; el camino VACIO queda apagado. Debajo, vidas 0 y escudo activo dan Sigue jugando. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con if, else if y else. En el centro, el combustible 35 baja por tres rombos: ¿más de 50? no; ¿más de 20? sí, y sale RESERVA; el camino VACIO queda apagado. Debajo, vidas 0 y escudo activo dan Sigue jugando. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>if</code> con <code>else if</code> y <code>else</code> mira el combustible; otro <code>if</code> combina dos condiciones con <code>&amp;&amp;</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Java prueba las condiciones de arriba abajo y ejecuta solo el primer bloque cuya condición sea verdadera.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Con 35 litros, <code>RESERVA</code>. Como el escudo está activo, <code>Sigue jugando</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>if</code> elige un camino; con <code>else if</code> y <code>else</code>, solo se ejecuta uno de ellos.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        int combustible = 35;
        if (combustible > 50) {
            System.out.println("Deposito: LLENO");
        } else if (combustible > 20) {
            System.out.println("Deposito: RESERVA");
        } else {
            System.out.println("Deposito: VACIO");
        }

        int vidas = 0;
        boolean escudo = true;
        if (vidas == 0 && !escudo) {
            System.out.println("GAME OVER");
        } else {
            System.out.println("Sigue jugando");
        }
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Deposito: RESERVA
Sigue jugando
```

### Línea a línea

1. `if (combustible > 50)` es falso con 35, así que Java pasa al `else if`.
2. `else if (combustible > 20)` es verdadero: se ejecuta su bloque y **se salta el resto**. El `else` no se mira.
3. El `else` final recoge todo lo que no cumple ninguna condición anterior.
4. `vidas == 0 && !escudo` necesita las dos cosas: sin vidas **y** sin escudo. Como el escudo está activo, es falso y se ejecuta el `else`.
5. Usa siempre llaves, aunque el bloque tenga una sola línea: evita errores al añadir líneas después.
6. El orden importa: pon primero las condiciones más estrictas. Si `> 20` fuera antes que `> 50`, nunca saldría `LLENO`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un punto y coma después del if</strong><pre><code>if (combustible &gt; 50);
{
    System.out.println("LLENO");
} else {
    System.out.println("VACIO");
}</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:7: error: 'else' without 'if'
        } else {
          ^
1 error</code></pre><p><strong>Solución:</strong> El <code>;</code> termina el <code>if</code> ahí mismo: el bloque de llaves ya no le pertenece y el <code>else</code> se queda solo. Quita el <code>;</code> de detrás de la condición.</p></div>

**Compruébalo.** Con `combustible = 50`, ¿qué muestra el ejemplo?

<details markdown="1">
<summary>Ver respuesta</summary>

**`Deposito: RESERVA`.** `50 > 50` es falso, pero `50 > 20` es verdadero.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para mostrar `GAME OVER` cuando no queden vidas.

```java
___ (vidas == 0) {
    System.out.println("GAME OVER");
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
if (vidas == 0) {
    System.out.println("GAME OVER");
}
```

</details>

**B2.** Escribe la condición: la partida sigue si quedan vidas **o** hay escudo.

<details markdown="1">
<summary>Ver solución</summary>

vidas > 0 || escudo

</details>

**B3.** ¿Qué muestra este código con `puntos = 300`?

```java
if (puntos >= 500) {
    System.out.println("ORO");
} else if (puntos >= 200) {
    System.out.println("PLATA");
} else {
    System.out.println("BRONCE");
}
```

<details markdown="1">
<summary>Ver solución</summary>

Muestra `PLATA`.

</details>

### Estándar

**E1.** Con `int velocidad`, muestra `LENTO` si es menor que 3, `NORMAL` si está entre 3 y 7 (los dos incluidos) y `TURBO` si es mayor que 7. Prueba con 2, 7 y 9.

Resultado esperado:

```text
LENTO
NORMAL
TURBO
```

**E2.** Con `int vidas` y `int puntos`, muestra `VIDA EXTRA` si hay menos de 3 vidas y 1000 puntos o más; si no, `SIN PREMIO`. Prueba con (2, 1500) y (4, 1500).

Resultado esperado:

```text
VIDA EXTRA
SIN PREMIO
```

### Reto (opcional)

Pide un año con `Scanner` y di si es bisiesto: divisible entre 4 y no entre 100, o divisible entre 400. Prueba con 2024, 2100 y 2000.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n1-1" data-grupo="l03-n1"><span>Sé escribir <code>if</code>, <code>else if</code> y <code>else</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n1-2" data-grupo="l03-n1"><span>Sé combinar condiciones con <code>&amp;&amp;</code>, <code>||</code> y <code>!</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n1-3" data-grupo="l03-n1"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n1-4" data-grupo="l03-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion03/18-elegir-con-switch/' | relative_url }}">Elegir con switch →</a>
</div>
