---
layout: lesson
route: java
lesson_id: leccion02
lesson_number: "02"
title: "Fundamentos de Java"
search_title: "Lección 02 - Fundamentos de Java"
search_description: "Variables, tipos primitivos, literales, constantes, var, operadores, conversiones, Scanner, String, Math, Random, LocalDate y métodos con ASTRO PÍXEL."
description: "Variables, operadores, objetos de la biblioteca y métodos propios con ASTRO PÍXEL."
permalink: /java/leccion02/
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
  <div class="cla-lesson-kicker">Lección 02 · Misión ASTRO PÍXEL</div>
  <h1 id="fundamentos-de-java">Fundamentos de Java</h1>
  <p class="cla-lesson-intro">Dale datos a ASTRO PÍXEL: vidas, puntos, combustible y el nombre del piloto. Aprenderás a guardarlos en variables, calcular con operadores, leer lo que escribe el jugador, usar objetos de la biblioteca de Java y escribir tus propios métodos.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>45 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Declarar variables y constantes de cada tipo, y calcular con operadores y conversiones.
2. Leer datos del teclado y usar objetos de la biblioteca: `Scanner`, `String`, `StringBuilder`, `Math`, `Random` y `LocalDate`.
3. Escribir métodos propios con parámetros y valor de retorno.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion01/' | relative_url }}">lección 01</a>: escribir, compilar y ejecutar un programa. Entregas la práctica guiada <em>Hoja de piloto</em> (obligatoria, en clase) y la misión para casa <em>Calculadora de combustible</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/02-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/02-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 02: un camino con ocho niveles en orden, desde las variables hasta los métodos, y al final la práctica Hoja de piloto." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 02: un camino con ocho niveles en orden, desde las variables hasta los métodos, y al final la práctica Hoja de piloto.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos: de las variables a tus propios métodos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Hoja de piloto: 40 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Datos y tipos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion02/09-variables-y-tipos-primitivos/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion02/10-literales-constantes-y-var/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Calcular y convertir</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion02/11-operadores-y-expresiones/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion02/12-conversiones-de-tipo/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Primeros objetos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion02/13-leer-datos-con-scanner/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion02/14-textos-string-y-stringbuilder/' | relative_url }}">Nivel 6</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Biblioteca y métodos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion02/15-clases-de-la-biblioteca/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion02/16-metodos-parametros-y-retorno/' | relative_url }}">Nivel 8</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:72.7%"></span><span style="--w:27.3%"></span></div><small>40 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion02/09-variables-y-tipos-primitivos/' | relative_url }}"><span aria-hidden="true">01</span><strong>Variables y tipos primitivos</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion02/10-literales-constantes-y-var/' | relative_url }}"><span aria-hidden="true">02</span><strong>Literales, constantes y var</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion02/11-operadores-y-expresiones/' | relative_url }}"><span aria-hidden="true">03</span><strong>Operadores y expresiones</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion02/12-conversiones-de-tipo/' | relative_url }}"><span aria-hidden="true">04</span><strong>Conversiones de tipo</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion02/13-leer-datos-con-scanner/' | relative_url }}"><span aria-hidden="true">05</span><strong>Leer datos con Scanner</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion02/14-textos-string-y-stringbuilder/' | relative_url }}"><span aria-hidden="true">06</span><strong>Textos: String y StringBuilder</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion02/15-clases-de-la-biblioteca/' | relative_url }}"><span aria-hidden="true">07</span><strong>Clases de la biblioteca: Math, Random y LocalDate</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion02/16-metodos-parametros-y-retorno/' | relative_url }}"><span aria-hidden="true">08</span><strong>Métodos: parámetros y retorno</strong><em>30 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Hoja de piloto</strong><em>40 min · obligatoria</em></a>
</div>

## Práctica guiada · Hoja de piloto
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">40 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Programa la hoja que ASTRO PÍXEL muestra al terminar una partida: puntos, medalla y combustible. Un comprobador prueba cada método con datos y te dice cuáles funcionan.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/02-practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/02-practica.svg' | relative_url }}" alt="Esquema de la práctica Hoja de piloto: completas los 6 TODO de HojaPiloto.java, el comprobador prueba cada método y, con 6 de 6, ejecutas el programa con tus datos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Hoja de piloto: completas los 6 TODO de HojaPiloto.java, el comprobador prueba cada método y, con 6 de 6, ejecutas el programa con tus datos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu programa</strong><p>Completas los 6 TODO de <code>src/HojaPiloto.java</code>: una constante, cuatro métodos y el <code>main</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>java comprobar/ComprobarHoja.java</code> llama a cada método con datos de prueba y revisa el resultado.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tu hoja</strong><p>Con 6 / 6, ejecutas el programa, escribes tus datos y ves tu hoja de piloto.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/02-hoja-piloto.zip' | relative_url }}">Descargar el proyecto (02-hoja-piloto.zip)</a></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 5 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-p1-1" data-grupo="l02-p1"><span>Descomprime <code>02-hoja-piloto.zip</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-p1-2" data-grupo="l02-p1"><span>Abre la carpeta <code>02-hoja-piloto</code> en tu IDE y abre <code>src/HojaPiloto.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-p1-3" data-grupo="l02-p1"><span>Abre una terminal en esa carpeta.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 25 min</span>

### Completa los TODO

Hazlos **de uno en uno** y comprueba después de cada uno.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-p2-1" data-grupo="l02-p2"><span><strong>TODO 1.</strong> La constante <code>PUNTOS_POR_ENEMIGO</code>, con valor 50. Nivel 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-p2-2" data-grupo="l02-p2"><span><strong>TODO 2.</strong> <code>calcularPuntos</code> devuelve <code>enemigos * PUNTOS_POR_ENEMIGO + bonus</code>. Niveles 3 y 8.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-p2-3" data-grupo="l02-p2"><span><strong>TODO 3.</strong> <code>litrosEnteros</code> quita los decimales con un cast. Nivel 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-p2-4" data-grupo="l02-p2"><span><strong>TODO 4.</strong> <code>medalla</code> devuelve ORO, PLATA o BRONCE con el operador ternario. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-p2-5" data-grupo="l02-p2"><span><strong>TODO 5.</strong> <code>formatearNombre</code> quita los espacios y pone la primera letra en mayúscula. Nivel 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-p2-6" data-grupo="l02-p2"><span><strong>TODO 6.</strong> <code>main</code> lee los datos con <code>Scanner</code> y muestra la hoja. Nivel 5.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 5 min</span>

### Comprueba

```text
java comprobar/ComprobarHoja.java
```

Cuando todo esté bien, verás:

```text
PRUEBAS SUPERADAS: 6 / 6
NIVEL COMPLETADO. Ya puedes ejecutar tu programa con java src/HojaPiloto.java
```

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>Lee qué TODO indica, corrige solo ese método y vuelve a comprobar. Si aparece un error entre paréntesis, es la excepción que ha lanzado tu método.</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Juega con tu hoja

```text
java src/HojaPiloto.java
```

Ejemplo, escribiendo `  rayo `, `3` y `75.9`:

```text
Nombre:   rayo 
Enemigos derribados: 3
Combustible: 75.9
Piloto: Rayo | Puntos: 150 | Medalla: PLATA | Combustible: 75 litros
```

**Caso de fallo.** Escribe `tres` en los enemigos. Copia el error, explica qué método lo lanza y por qué (nivel 4).

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-entrega-1" data-grupo="l02-entrega"><span>Tu archivo <code>HojaPiloto.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-entrega-2" data-grupo="l02-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-entrega-3" data-grupo="l02-entrega"><span>Dos ejecuciones con datos distintos (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-entrega-4" data-grupo="l02-entrega"><span>El error del caso de fallo y tu explicación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Variables, constantes y literales (RA1.d, e, f) | Pasa el TODO 1 y los tipos son adecuados | La constante existe, pero no es `static final` | No hay constante |
| Operadores y expresiones (RA1.g) | Pasan los TODO 2 y 4 | Pasa uno de los dos | No pasa ninguno |
| Conversiones de tipo (RA1.h) | Pasa el TODO 3 y `main` convierte los textos | Solo una de las dos | Ninguna |
| Objetos de la biblioteca (RA2.c, d) | Pasan los TODO 5 y 6 | Pasa uno de los dos | No pasa ninguno |
| Métodos y parámetros (RA2.f) y caso de fallo | Usa los métodos desde `main` y explica el error | Usa los métodos, pero no explica el error | No usa los métodos |

## Misión para casa · Calculadora de combustible
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">45 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

ASTRO PÍXEL necesita saber cuánto combustible gasta cada viaje. Escribe una calculadora que lea la distancia y diga si hay que repostar.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-casa-1" data-grupo="l02-casa"><span>Crea <code>Combustible.java</code> con las constantes <code>LITROS_POR_KM</code> (0.25) y <code>CAPACIDAD_DEPOSITO</code> (400).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-casa-2" data-grupo="l02-casa"><span>Escribe el método <code>litrosNecesarios(double km)</code>, que devuelve los litros.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-casa-3" data-grupo="l02-casa"><span>En <code>main</code>, lee la distancia con <code>Scanner</code> y <code>Double.parseDouble</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-casa-4" data-grupo="l02-casa"><span>Muestra los litros, los depósitos necesarios (con <code>Math.ceil</code> y un cast) y el estado con el ternario: <code>REPOSTAR</code> si superan la capacidad; si no, <code>OK</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-casa-5" data-grupo="l02-casa"><span>Añade Javadoc y completa el README con dos pruebas.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado:

```text
Distancia en km: 2000
Litros necesarios: 500.0
Depositos: 2
Estado: REPOSTAR
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Calculadora de combustible · ASTRO PÍXEL

## Cómo se ejecuta
(Comandos que has usado.)

## Pruebas
| Distancia | Qué espero | Qué sale |
|---|---|---|
| 2000 | 500.0 litros, 2 depósitos, REPOSTAR | |
| 800 | 200.0 litros, 1 depósito, OK | |
```

</details>

**Entrega mínima:** `Combustible.java`, el README y la salida de las dos pruebas.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué tipo es el adecuado para guardar 2 500 000 000 puntos?

- A) int
- B) long
- C) double
- D) char

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** No cabe en un int, cuyo máximo es 2 147 483 647. long es el tipo entero grande; double guardaría decimales que no necesitas.

</details>

### 2. ¿Qué muestra System.out.println("Total: " + 2 + 3)?

- A) Total: 5
- B) Total: 23
- C) Un error
- D) Total: 2 + 3

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Se evalúa de izquierda a derecha: primero se une "Total: " con 2 y después con 3. Para sumar, usa paréntesis.

</details>

### 3. ¿Qué vale (int) 9.99?

- A) 10
- B) 9
- C) 9.99
- D) Un error

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** El cast a int corta los decimales; no redondea. Para redondear, Math.round.

</details>

### 4. ¿Cómo compruebas si el texto escrito es igual a "START"?

- A) escrito == "START"
- B) escrito.equals("START")
- C) escrito = "START"
- D) escrito.length("START")

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** equals compara el contenido. == solo dice si son el mismo objeto, y lo que lee un Scanner es un objeto nuevo.

</details>

### 5. Un método recibe vidas y le resta 1. ¿Qué pasa con la variable vidas de main?

- A) También baja
- B) No cambia
- C) Pasa a 0
- D) Da un error

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Java pasa una copia del valor. Para cambiarla, el método debe devolver el nuevo valor y main debe guardarlo.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Una **variable** tiene tipo, nombre y valor. `int` para contar, `double` para medir, `boolean` para sí o no, `String` para textos.
2. Las **constantes** son `static final` y van en mayúsculas. `var` deduce el tipo de una variable local por su valor.
3. Cuidado con la **división entera** (`7 / 2` es 3) y con unir textos y números: usa paréntesis.
4. Reducir un tipo necesita **cast** y puede perder datos. Un texto se convierte en número con `Integer.parseInt` o `Double.parseDouble`.
5. Los **objetos** se crean con `new` y se usan con sus métodos. Los textos se comparan con **`equals`**. Los métodos reciben **parámetros** y devuelven con **`return`**.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#variable">variable</a><a href="{{ '/java/glosario/' | relative_url }}#tipo">tipo</a><a href="{{ '/java/glosario/' | relative_url }}#literal">literal</a><a href="{{ '/java/glosario/' | relative_url }}#constante">constante</a><a href="{{ '/java/glosario/' | relative_url }}#var">var</a><a href="{{ '/java/glosario/' | relative_url }}#operador">operador</a><a href="{{ '/java/glosario/' | relative_url }}#expresion">expresión</a><a href="{{ '/java/glosario/' | relative_url }}#precedencia">precedencia</a><a href="{{ '/java/glosario/' | relative_url }}#conversion-explicita">cast</a><a href="{{ '/java/glosario/' | relative_url }}#objeto">objeto</a><a href="{{ '/java/glosario/' | relative_url }}#metodo">método</a><a href="{{ '/java/glosario/' | relative_url }}#inmutable">inmutable</a><a href="{{ '/java/glosario/' | relative_url }}#biblioteca">biblioteca</a><a href="{{ '/java/glosario/' | relative_url }}#static">static</a><a href="{{ '/java/glosario/' | relative_url }}#parametro">parámetro</a><a href="{{ '/java/glosario/' | relative_url }}#return">return</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 03:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l02-final-1" data-grupo="l02-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-final-2" data-grupo="l02-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-final-3" data-grupo="l02-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l02-final-4" data-grupo="l02-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l02-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Ficha completa.** Añade a la hoja de piloto la fecha de la partida con `LocalDate.now()`.
2. **Dado trucado.** Crea un método que devuelva una tirada de dos dados con `Random` y muestra 3 tiradas.
3. **Formato.** Investiga `String.format("%06d", puntos)` y muestra los puntos con 6 cifras, como en las recreativas.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Variables y tipos primitivos | RA1.d, RA1.e | Ejercicios básicos y estándar |
| Nivel 2 · Literales, constantes y var | RA1.f, RA1.e | Ejercicios básicos y estándar |
| Nivel 3 · Operadores y expresiones | RA1.g | Ejercicios básicos y estándar |
| Nivel 4 · Conversiones de tipo | RA1.h | Ejercicios básicos y estándar |
| Nivel 5 · Leer datos con Scanner | RA2.c, RA2.d, RA5.a | Ejercicios básicos y estándar |
| Nivel 6 · Textos: String y StringBuilder | RA2.a, RA2.c, RA2.d, RA2.h | Ejercicios básicos y estándar |
| Nivel 7 · Clases de la biblioteca: Math, Random y LocalDate | RA2.e, RA2.g | Ejercicios básicos y estándar |
| Nivel 8 · Métodos: parámetros y retorno | RA2.f, RA2.b | Ejercicios básicos y estándar |
| Práctica guiada · Hoja de piloto | RA1.d, e, f, g, h · RA2.c, d, f | Comprobador 6/6, ejecuciones y caso de fallo explicado |
| Misión para casa · Calculadora de combustible | RA1.f, g, h · RA2.e, f · RA5.a | Código, README y salida |

La lección completa RA1 (d–h) y RA2 (a–h); RA1.a–c, i y RA2.b, i se trabajaron en la lección 01. Las clases propias, los constructores escritos por el alumnado y los métodos de instancia se amplían en la lección 04 (RA4).
`Scanner` introduce la entrada por consola (RA5.a), que se completa en la lección 05.
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion01/' | relative_url }}">← 01 · Introducción a Java</a><a href="{{ '/java/leccion03/' | relative_url }}">03 · Estructuras de control →</a></div>
