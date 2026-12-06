---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Elegir con switch"
search_title: "Lección 03 · Elegir con switch"
search_description: "Un switch compara un valor con una lista de casos y ejecuta el que coincide. Con la flecha -> (Java 14) no hace falta break. Usado como expresión, devuelve un valor: String zona = switch (nivel) { ... };."
permalink: /java/leccion03/18-elegir-con-switch/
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

# Elegir con switch

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Usar `switch` con flechas para elegir entre valores concretos.
- Escribir expresiones `switch` que devuelven un valor, con `yield` cuando hace falta un bloque.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#switch">switch</a> compara un valor con una lista de casos y ejecuta el que coincide. Con la flecha <code>-&gt;</code> (Java 14) no hace falta <code>break</code>. Usado como <strong>expresión</strong>, devuelve un valor: <code>String zona = switch (nivel) { ... };</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/18.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/18.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con tres switch. En el centro, el nivel 3 entra en un selector con cuatro salidas: 1 Orbita, 2 Asteroides, 3 y 4 Marte, y default Desconocida; se ilumina la salida Marte. Debajo, la tecla P da Pausa y el bloque con yield da 300. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con tres switch. En el centro, el nivel 3 entra en un selector con cuatro salidas: 1 Orbita, 2 Asteroides, 3 y 4 Marte, y default Desconocida; se ilumina la salida Marte. Debajo, la tecla P da Pausa y el bloque con yield da 300. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Tres <code>switch</code> con flechas <code>-&gt;</code>: uno da la zona, otro reacciona a una tecla y otro calcula puntos con <code>yield</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>switch</code> compara un valor con cada <code>case</code> y ejecuta el que coincide. Como expresión, devuelve un valor.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p><code>Zona: Marte</code>, <code>Pausa</code> y 300 puntos.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>switch</code> elige entre muchos valores concretos de forma más clara que una cadena de <code>if</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        int nivel = 3;
        String zona = switch (nivel) {
            case 1 -> "Orbita";
            case 2 -> "Asteroides";
            case 3, 4 -> "Marte";
            default -> "Desconocida";
        };
        System.out.println("Zona: " + zona);

        String tecla = "P";
        switch (tecla) {
            case "W" -> System.out.println("Arriba");
            case "S" -> System.out.println("Abajo");
            case "P" -> System.out.println("Pausa");
            default -> System.out.println("Tecla sin uso");
        }

        int puntos = switch (zona) {
            case "Marte" -> {
                int base = 100;
                yield base * nivel;
            }
            default -> 50;
        };
        System.out.println("Puntos de la zona: " + puntos);
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Zona: Marte
Pausa
Puntos de la zona: 300
```

### Línea a línea

1. `String zona = switch (nivel) { ... };` es una **expresión switch**: el valor del caso elegido se guarda en `zona`. Termina con `;`.
2. `case 3, 4 -> "Marte";` agrupa varios valores en un mismo caso.
3. `default` recoge los valores que no tienen caso. En una expresión switch, es obligatorio si no se cubren todos los valores posibles.
4. El segundo `switch` es una **sentencia**: no devuelve nada, solo ejecuta una acción según la tecla. También funciona con `String`.
5. Si un caso necesita varias líneas, usa un bloque `{ }` y devuelve el valor con `yield`.
6. Con la flecha no hay que escribir `break`. El `switch` clásico, con `case X:` y `break`, sigue existiendo; lo verás en código antiguo.

### El switch clásico y su trampa

Con dos puntos y sin `break`, la ejecución «cae» al caso siguiente:

```java
switch (tecla) {
    case "W": System.out.println("Arriba");
    case "P": System.out.println("Pausa");
    case "S": System.out.println("Abajo");
}
```

Con `tecla = "P"` muestra `Pausa` **y** `Abajo`. Por eso en la ruta usamos siempre la flecha `->`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Una expresión switch sin todos los casos</strong><pre><code>String zona = switch (nivel) {
    case 1 -&gt; "Orbita";
    case 2 -&gt; "Asteroides";
};</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:4: error: the switch expression does not cover all possible input values
        String zona = switch (nivel) {
                      ^
1 error</code></pre><p><strong>Solución:</strong> Un <code>int</code> puede valer cualquier cosa y la expresión siempre debe dar un valor. Añade un caso <code>default -&gt; "Desconocida";</code>.</p></div>

**Compruébalo.** ¿Qué guarda `zona` si `nivel` vale 4?

<details markdown="1">
<summary>Ver respuesta</summary>

**`"Marte"`**, porque el caso `3, 4` agrupa los dos valores.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la flecha del caso 2.

```java
case 2 ___ "Asteroides";
```

<details markdown="1">
<summary>Ver solución</summary>

```java
case 2 -> "Asteroides";
```

</details>

**B2.** ¿Qué palabra devuelve un valor desde un bloque `{ }` dentro de una expresión switch?

<details markdown="1">
<summary>Ver solución</summary>

`yield`.

</details>

**B3.** Escribe una expresión switch que guarde en `int velocidad` 3 para `"LENTO"`, 6 para `"NORMAL"` y 10 para cualquier otro modo.

<details markdown="1">
<summary>Ver solución</summary>

```java
int velocidad = switch (modo) {
    case "LENTO" -> 3;
    case "NORMAL" -> 6;
    default -> 10;
};
```

</details>

### Estándar

**E1.** Con `int dia` (1 a 7), usa una expresión switch para mostrar `LABORABLE` de 1 a 5 y `FIN DE SEMANA` para 6 y 7, y `ERROR` para cualquier otro valor. Prueba con 3, 7 y 9.

Resultado esperado:

```text
LABORABLE
FIN DE SEMANA
ERROR
```

**E2.** Con `String enemigo`, calcula los puntos con una expresión switch: `"Dron"` 50, `"Tanque"` 120 y `"Jefe"`, un bloque que calcule `200 * nivel` y lo devuelva con `yield`. Con `"Jefe"` y `nivel = 3`:

Resultado esperado:

```text
Puntos: 600
```

### Reto (opcional)

Escribe el mismo menú de teclas con el `switch` clásico (`case X:` y `break`). Quita un `break` a propósito y explica qué pasa.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n2-1" data-grupo="l03-n2"><span>Sé escribir un <code>switch</code> con flechas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n2-2" data-grupo="l03-n2"><span>Sé guardar el resultado de una expresión switch.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n2-3" data-grupo="l03-n2"><span>Sé usar <code>default</code> y <code>yield</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n2-4" data-grupo="l03-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/17-decidir-con-if/' | relative_url }}">← Decidir con if, else if y else</a>
  <a href="{{ '/java/leccion03/19-repetir-con-while-y-do-while/' | relative_url }}">Repetir con while y do-while →</a>
</div>
