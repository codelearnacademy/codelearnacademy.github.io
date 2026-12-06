---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Estructuras de control"
search_title: "Lección 03 - Estructuras de control"
search_description: "if, switch moderno, while, do-while, for, arrays, for-each, break, continue, excepciones, try-with-resources, excepciones propias, assert, depurador y JUnit con ASTRO PÍXEL."
description: "Decisiones, bucles, arrays, excepciones y pruebas con ASTRO PÍXEL."
permalink: /java/leccion03/
lessons:
  - id: que-vas-a-conseguir
    title: "Qué vas a conseguir"
  - id: mapa-visual
    title: "Mapa visual"
  - id: niveles
    title: "Niveles"
  - id: practica-guiada
    title: "Práctica guiada"
  - id: mision-para-casa
    title: "Misión para casa"
  - id: autoevaluacion
    title: "Autoevaluación"
  - id: que-debes-recordar
    title: "Qué debes recordar"
  - id: para-el-profesorado
    title: "Para el profesorado"
---

<section class="cla-lesson-overview" markdown="0">
  <div class="cla-lesson-kicker">Lección 03 · Misión ASTRO PÍXEL</div>
  <h1 id="estructuras-de-control">Estructuras de control</h1>
  <p class="cla-lesson-intro">Haz que ASTRO PÍXEL tome decisiones y repita acciones: medallas, zonas, saltos, puntuaciones y enemigos. Aprenderás a controlar el flujo del programa, a atender los errores sin que se detenga y a comprobar que todo funciona.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>45 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Escribir decisiones con `if` y `switch`, y repeticiones con `while`, `do-while`, `for` y `for-each`.
2. Recorrer arrays y controlar los bucles con `break` y `continue`.
3. Capturar, lanzar y crear excepciones, y probar y depurar el código con `assert`, el depurador y JUnit.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion02/' | relative_url }}">lección 02</a>: variables, operadores, <code>Scanner</code>, <code>String</code> y métodos. Entregas la práctica guiada <em>Clasificación de la recreativa</em> (obligatoria, en clase) y la misión para casa <em>El portal secreto</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/03-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/03-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 03: un camino con ocho niveles en orden, desde if hasta las pruebas con JUnit, y al final la práctica Clasificación de la recreativa." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 03: un camino con ocho niveles en orden, desde if hasta las pruebas con JUnit, y al final la práctica Clasificación de la recreativa.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos: decidir, repetir, recorrer y controlar errores.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Clasificación de la recreativa: 40 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Decidir</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion03/17-decidir-con-if/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion03/18-elegir-con-switch/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Repetir</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion03/19-repetir-con-while-y-do-while/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion03/20-arrays-for-y-for-each/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Saltos y errores</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion03/21-break-continue-y-bucles-anidados/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion03/22-capturar-excepciones/' | relative_url }}">Nivel 6</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Avisar y probar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion03/23-lanzar-y-crear-excepciones/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion03/24-probar-y-depurar/' | relative_url }}">Nivel 8</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:72.7%"></span><span style="--w:27.3%"></span></div><small>40 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion03/17-decidir-con-if/' | relative_url }}"><span aria-hidden="true">01</span><strong>Decidir con if, else if y else</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion03/18-elegir-con-switch/' | relative_url }}"><span aria-hidden="true">02</span><strong>Elegir con switch</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion03/19-repetir-con-while-y-do-while/' | relative_url }}"><span aria-hidden="true">03</span><strong>Repetir con while y do-while</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion03/20-arrays-for-y-for-each/' | relative_url }}"><span aria-hidden="true">04</span><strong>Arrays, for y for-each</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion03/21-break-continue-y-bucles-anidados/' | relative_url }}"><span aria-hidden="true">05</span><strong>break, continue y bucles anidados</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion03/22-capturar-excepciones/' | relative_url }}"><span aria-hidden="true">06</span><strong>Capturar excepciones: try, catch y finally</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion03/23-lanzar-y-crear-excepciones/' | relative_url }}"><span aria-hidden="true">07</span><strong>Lanzar y crear excepciones</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion03/24-probar-y-depurar/' | relative_url }}"><span aria-hidden="true">08</span><strong>Probar y depurar: assert, depurador y JUnit</strong><em>30 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Clasificación de la recreativa</strong><em>40 min · obligatoria</em></a>
</div>

## Práctica guiada · Clasificación de la recreativa
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">40 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Programa la tabla de clasificación de la recreativa: medallas, zonas, totales, la mejor partida y la lectura segura de puntos. Un comprobador prueba cada método, incluidos los casos límite.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/03-practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/03-practica.svg' | relative_url }}" alt="Esquema de la práctica Clasificación de la recreativa: completas los 6 TODO de Clasificacion.java, el comprobador prueba cada método con casos límite y, con 6 de 6, ejecutas la tabla." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Clasificación de la recreativa: completas los 6 TODO de Clasificacion.java, el comprobador prueba cada método con casos límite y, con 6 de 6, ejecutas la tabla.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu programa</strong><p>Completas los 6 métodos de <code>src/Clasificacion.java</code>: <code>if</code>, <code>switch</code>, <code>for</code>, <code>for-each</code>, <code>break</code> y <code>try</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>java comprobar/ComprobarClasificacion.java</code> llama a cada método con datos de prueba, incluidos casos límite.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tu clasificación</strong><p>Con 6 / 6, ejecutas el programa y ves la tabla de partidas con sus medallas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/03-clasificacion.zip' | relative_url }}">Descargar el proyecto (03-clasificacion.zip)</a></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 5 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-p1-1" data-grupo="l03-p1"><span>Descomprime <code>03-clasificacion.zip</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-p1-2" data-grupo="l03-p1"><span>Abre la carpeta <code>03-clasificacion</code> en tu IDE y abre <code>src/Clasificacion.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-p1-3" data-grupo="l03-p1"><span>Abre una terminal en esa carpeta.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 25 min</span>

### Completa los TODO

Hazlos **de uno en uno** y comprueba después de cada uno.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-p2-1" data-grupo="l03-p2"><span><strong>TODO 1.</strong> <code>medalla</code> con <code>if</code>, <code>else if</code> y <code>else</code>. Nivel 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-p2-2" data-grupo="l03-p2"><span><strong>TODO 2.</strong> <code>nombreNivel</code> con una expresión <code>switch</code> que lanza una excepción en el <code>default</code>. Niveles 2 y 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-p2-3" data-grupo="l03-p2"><span><strong>TODO 3.</strong> <code>total</code> con un <code>for</code> con índice. Nivel 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-p2-4" data-grupo="l03-p2"><span><strong>TODO 4.</strong> <code>mejor</code> con un <code>for-each</code>. Nivel 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-p2-5" data-grupo="l03-p2"><span><strong>TODO 5.</strong> <code>primeraSobre</code> con <code>break</code>. Nivel 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-p2-6" data-grupo="l03-p2"><span><strong>TODO 6.</strong> <code>leerPuntos</code> con <code>try</code> y <code>catch</code>. Nivel 6.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 5 min</span>

### Comprueba

```text
java comprobar/ComprobarClasificacion.java
```

Cuando todo esté bien, verás `PRUEBAS SUPERADAS: 6 / 6`.

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>El comprobador prueba los casos límite: 1000 y 999, 500, 0, un array vacío, un texto que no es un número… Repasa tu condición con esos valores, o usa el depurador (nivel 8).</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Ejecuta la clasificación

```text
java src/Clasificacion.java
```

Resultado esperado:

```text
Partida 1: 450 BRONCE
Partida 2: 1200 ORO
Partida 3: 80 BRONCE
Partida 4: 730 PLATA
Total: 2460 | Mejor: 1200
Primera sobre 1000: posicion 1
Nivel 3: Marte
Puntos leidos: 250 y 0
```

**Caso de fallo.** Cambia `nombreNivel(3)` por `nombreNivel(7)` en `main`. Copia la excepción, explica de dónde sale y vuelve a dejarlo como estaba.

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-entrega-1" data-grupo="l03-entrega"><span>Tu archivo <code>Clasificacion.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-entrega-2" data-grupo="l03-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-entrega-3" data-grupo="l03-entrega"><span>La salida del programa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-entrega-4" data-grupo="l03-entrega"><span>La excepción del caso de fallo y tu explicación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Selección (RA3.a) | Pasan los TODO 1 y 2 | Pasa uno de los dos | No pasa ninguno |
| Repetición y arrays (RA3.b, e) | Pasan los TODO 3 y 4 | Pasa uno de los dos | No pasa ninguno |
| Sentencias de salto (RA3.c) | Pasa el TODO 5 usando `break` | Funciona, pero sin `break` | No pasa |
| Excepciones (RA3.d, h) | Pasa el TODO 6 y el `default` lanza la excepción del TODO 2 | Solo una de las dos | Ninguna |
| Prueba y depuración (RA3.f) | Explica la excepción del caso de fallo | La reproduce, pero no la explica | No la reproduce |

## Misión para casa · El portal secreto
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">45 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Para entrar en la base de Marte hay que adivinar el código del portal, un número del 1 al 50, en 6 intentos como máximo.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-casa-1" data-grupo="l03-casa"><span>Crea <code>Portal.java</code> con la constante <code>MAX_INTENTOS</code> (6) y el número secreto <code>new Random(7).nextInt(50) + 1</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-casa-2" data-grupo="l03-casa"><span>Escribe el método <code>pista(int intento, int secreto)</code>, que devuelve <code>MAYOR</code>, <code>MENOR</code> o <code>ACIERTO</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-casa-3" data-grupo="l03-casa"><span>En un bucle, lee cada intento con <code>Scanner</code>. Si no es un número, captura la excepción, muestra <code>Solo numeros</code> y no lo cuentes (usa <code>continue</code>).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-casa-4" data-grupo="l03-casa"><span>Sal del bucle con <code>break</code> al acertar y muestra el resultado final.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-casa-5" data-grupo="l03-casa"><span>Añade Javadoc y completa el README con dos partidas de prueba.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado:

```text
Codigo del portal (1-50): 25
MAYOR
Codigo del portal (1-50): x
Solo numeros
Codigo del portal (1-50): 40
MENOR
Codigo del portal (1-50): 37
ACIERTO
PORTAL ABIERTO en 3 intentos
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# El portal secreto · ASTRO PÍXEL

## Cómo se ejecuta
(Comandos que has usado.)

## Partidas de prueba
| Entradas | Qué espero | Qué sale |
|---|---|---|
| 25, x, 40, 37 | Abierto en 3 intentos | |
| 1, 2, 3, 4, 5, 6 | Cerrado: era el 37 | |
```

</details>

**Entrega mínima:** `Portal.java`, el README y la salida de las dos partidas.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. Con combustible = 60, ¿qué muestra un if (combustible &gt; 20) RESERVA else if (combustible &gt; 50) LLENO?

- A) LLENO
- B) RESERVA
- C) Las dos
- D) Nada

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Se ejecuta el primer bloque cuya condición es verdadera: 60 &gt; 20 ya lo es, así que el else if no se mira. Por eso las condiciones más estrictas van primero.

</details>

### 2. ¿Qué bucle se ejecuta siempre al menos una vez?

- A) while
- B) for
- C) do-while
- D) for-each

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** do-while comprueba la condición después de cada vuelta.

</details>

### 3. Un array tiene 5 elementos. ¿Cuál es la última posición válida?

- A) 5
- B) 4
- C) 6
- D) Depende del tipo

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Las posiciones empiezan en 0, así que van de 0 a length - 1.

</details>

### 4. ¿Qué pasa si una excepción comprobada no se captura ni se declara con throws?

- A) Se ignora
- B) El programa no compila
- C) Se detiene al ejecutar
- D) Se convierte en un aviso

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** El compilador obliga a tratar las excepciones comprobadas: unreported exception ...; must be caught or declared to be thrown.

</details>

### 5. Ejecutas java MisionMarte.java y una aserción es falsa. ¿Qué ocurre?

- A) Lanza AssertionError
- B) No ocurre nada, porque las aserciones están desactivadas
- C) No compila
- D) Se muestra un aviso

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Las aserciones solo se comprueban si se activan con java -ea.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. `if` / `else if` / `else` ejecuta **un solo camino**: el primero cuya condición es verdadera. `switch` con `->` elige entre valores concretos y puede devolver un valor.
2. `while` pregunta antes de cada vuelta y `do-while`, después. Algo dentro del bucle debe hacer que la condición acabe siendo falsa.
3. Un **array** tiene posiciones de 0 a `length - 1`. Se recorre con `for` (si necesitas la posición) o con `for-each`.
4. `break` sale del bucle y `continue` salta una vuelta. `try` / `catch` atiende las excepciones; `throw` las lanza y `throws` las declara.
5. `assert` comprueba mientras desarrollas (`java -ea`), el **depurador** muestra las variables paso a paso y **JUnit** prueba los métodos automáticamente.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#seleccion">selección</a><a href="{{ '/java/glosario/' | relative_url }}#switch">switch</a><a href="{{ '/java/glosario/' | relative_url }}#bucle">bucle</a><a href="{{ '/java/glosario/' | relative_url }}#array">array</a><a href="{{ '/java/glosario/' | relative_url }}#for-each">for-each</a><a href="{{ '/java/glosario/' | relative_url }}#salto">salto</a><a href="{{ '/java/glosario/' | relative_url }}#excepcion">excepción</a><a href="{{ '/java/glosario/' | relative_url }}#try-catch">try y catch</a><a href="{{ '/java/glosario/' | relative_url }}#excepcion-propia">excepción propia</a><a href="{{ '/java/glosario/' | relative_url }}#throws">throws</a><a href="{{ '/java/glosario/' | relative_url }}#asercion">aserción</a><a href="{{ '/java/glosario/' | relative_url }}#depurador">depurador</a><a href="{{ '/java/glosario/' | relative_url }}#prueba-unitaria">prueba unitaria</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 04:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-final-1" data-grupo="l03-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-final-2" data-grupo="l03-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-final-3" data-grupo="l03-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-final-4" data-grupo="l03-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Ranking ordenado.** Ordena el array de la clasificación de mayor a menor con dos bucles anidados (método de la burbuja).
2. **Menú completo.** Une la clasificación y el portal en un menú con `do-while` y `switch`.
3. **Pruebas.** Escribe pruebas JUnit para los 6 métodos de la práctica, con un caso normal y un caso límite cada uno.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Decidir con if, else if y else | RA3.a | Ejercicios básicos y estándar |
| Nivel 2 · Elegir con switch | RA3.a | Ejercicios básicos y estándar |
| Nivel 3 · Repetir con while y do-while | RA3.b | Ejercicios básicos y estándar |
| Nivel 4 · Arrays, for y for-each | RA3.b, RA3.e | Ejercicios básicos y estándar |
| Nivel 5 · break, continue y bucles anidados | RA3.c, RA3.e | Ejercicios básicos y estándar |
| Nivel 6 · Capturar excepciones: try, catch y finally | RA3.d | Ejercicios básicos y estándar |
| Nivel 7 · Lanzar y crear excepciones | RA3.d, RA3.h | Ejercicios básicos y estándar |
| Nivel 8 · Probar y depurar: assert, depurador y JUnit | RA3.f, RA3.g, RA3.i | Ejercicios básicos y estándar |
| Práctica guiada · Clasificación de la recreativa | RA3.a, b, c, d, e, f, h | Comprobador 6/6, salida y caso de fallo explicado |
| Misión para casa · El portal secreto | RA3.a, b, c, d, e, g | Código, README y salida |

La lección cubre los 9 CE del RA3 (1.ª evaluación). Los arrays se introducen aquí como apoyo a los bucles; las matrices y las colecciones se trabajan en la lección 06 (RA6).
El código de JUnit no se ha podido ejecutar con la librería real al preparar el material, porque no había conexión para descargarla. Se ha compilado y ejecutado con un sustituto mínimo de la API de JUnit 5, y las 4 pruebas pasan. Pruébalo en el aula con el proyecto Maven que se indica.
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion02/' | relative_url }}">← 02 · Fundamentos de Java</a><a href="{{ '/java/leccion04/' | relative_url }}">04 · Organización de clases →</a></div>
