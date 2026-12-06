---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Introducción a Java"
search_title: "Lección 01 - Introducción a Java"
search_description: "JDK, JVM y bytecode, instalar Java 21, anatomía de un programa, compilar y ejecutar, comentarios y Javadoc, errores y proyectos Maven con ASTRO PÍXEL."
description: "Pon en marcha Java 21 y tu primer programa de ASTRO PÍXEL."
permalink: /java/leccion01/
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
  <div class="cla-lesson-kicker">Lección 01 · Misión ASTRO PÍXEL</div>
  <h1 id="introduccion-a-java">Introducción a Java</h1>
  <p class="cla-lesson-intro">Pon en marcha la consola de ASTRO PÍXEL, el juego que programamos a lo largo de la ruta. Instalarás Java 21, escribirás tu primer programa, lo compilarás, lo documentarás y aprenderás a leer los errores.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>45 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Explicar qué son el JDK, la JVM y el bytecode, y dejar Java 21 instalado y comprobado.
2. Escribir, compilar y ejecutar programas sencillos, con comentarios y Javadoc.
3. Leer los mensajes de error y crear un proyecto Maven en tu IDE.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>No necesitas saber programar: esta es la primera lección de la ruta. Solo necesitas un ordenador donde puedas usar una terminal. Entregas la práctica guiada <em>Pantalla de arranque</em> (obligatoria, en clase) y la misión para casa <em>Pantalla de instrucciones</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/01-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/01-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 01: un camino con ocho niveles en orden, desde el JDK y la JVM hasta los proyectos con Maven, y al final la práctica Pantalla de arranque." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 01: un camino con ocho niveles en orden, desde el JDK y la JVM hasta los proyectos con Maven, y al final la práctica Pantalla de arranque.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos. Del JDK a tu primer proyecto.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Pantalla de arranque: 40 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Conocer la nave</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion01/01-java-jdk-y-jvm/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion01/02-instalar-y-comprobar-el-jdk/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Primer programa</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion01/03-anatomia-de-misionmarte-java/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion01/04-compilar-y-ejecutar/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Por dentro y documentado</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion01/05-bytecode-y-portabilidad/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion01/06-comentarios-y-javadoc/' | relative_url }}">Nivel 6</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Errores y proyectos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion01/07-diagnosticar-errores/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion01/08-proyectos-en-el-ide-y-maven/' | relative_url }}">Nivel 8</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:72.7%"></span><span style="--w:27.3%"></span></div><small>40 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion01/01-java-jdk-y-jvm/' | relative_url }}"><span aria-hidden="true">01</span><strong>Java, el JDK y la JVM</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion01/02-instalar-y-comprobar-el-jdk/' | relative_url }}"><span aria-hidden="true">02</span><strong>Instalar y comprobar el JDK</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion01/03-anatomia-de-misionmarte-java/' | relative_url }}"><span aria-hidden="true">03</span><strong>Anatomía de MisionMarte.java</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion01/04-compilar-y-ejecutar/' | relative_url }}"><span aria-hidden="true">04</span><strong>Compilar y ejecutar</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion01/05-bytecode-y-portabilidad/' | relative_url }}"><span aria-hidden="true">05</span><strong>Bytecode y portabilidad</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion01/06-comentarios-y-javadoc/' | relative_url }}"><span aria-hidden="true">06</span><strong>Comentarios y Javadoc</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion01/07-diagnosticar-errores/' | relative_url }}"><span aria-hidden="true">07</span><strong>Diagnosticar errores</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion01/08-proyectos-en-el-ide-y-maven/' | relative_url }}"><span aria-hidden="true">08</span><strong>Proyectos en el IDE y con Maven</strong><em>30 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Pantalla de arranque</strong><em>40 min · obligatoria</em></a>
</div>

## Práctica guiada · Pantalla de arranque
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">40 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Programa la pantalla que aparece al encender ASTRO PÍXEL. Un programa comprobador revisa cada parte y te dice cuáles funcionan.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/01-arranque.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/01-arranque.svg' | relative_url }}" alt="Esquema de la práctica Pantalla de arranque: completas los 6 TODO de MisionMarte.java, el comprobador revisa cada uno y, con 6 de 6, compilas y generas el Javadoc." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Pantalla de arranque: completas los 6 TODO de MisionMarte.java, el comprobador revisa cada uno y, con 6 de 6, compilas y generas el Javadoc.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu programa</strong><p>Completas los 6 TODO de <code>src/MisionMarte.java</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>java comprobar/ComprobarArranque.java</code> compila tu programa, lo ejecuta y revisa cada TODO.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Compilar y documentar</strong><p>Cuando veas 6 / 6, compilas con <code>javac</code>, ejecutas con <code>java</code> y generas el Javadoc.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/01-arranque.zip' | relative_url }}">Descargar el proyecto (01-arranque.zip)</a></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 5 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-p1-1" data-grupo="l01-p1"><span>Descomprime <code>01-arranque.zip</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-p1-2" data-grupo="l01-p1"><span>Abre la carpeta <code>01-arranque</code> en tu IDE y abre <code>src/MisionMarte.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-p1-3" data-grupo="l01-p1"><span>Abre una terminal en la carpeta <code>01-arranque</code>. En IntelliJ IDEA y VS Code tienes una terminal integrada.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 20 min</span>

### Completa los TODO

Hazlos **de uno en uno**. Después de cada uno, haz el paso 3 para comprobarlo.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-p2-1" data-grupo="l01-p2"><span><strong>TODO 1.</strong> Cambia el comentario inicial por un Javadoc que diga qué hace el programa, con <code>@author</code> y tu nombre. Nivel 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-p2-2" data-grupo="l01-p2"><span><strong>TODO 2.</strong> Muestra el título <code>*** ASTRO PIXEL ***</code>. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-p2-3" data-grupo="l01-p2"><span><strong>TODO 3.</strong> Muestra <code>Piloto: </code> seguido de tu nombre. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-p2-4" data-grupo="l01-p2"><span><strong>TODO 4.</strong> Muestra <code>Java </code> seguido de <code>Runtime.version().feature()</code>. Nivel 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-p2-5" data-grupo="l01-p2"><span><strong>TODO 5.</strong> Muestra <code>Sistema: </code> seguido de <code>System.getProperty("os.name")</code>. Nivel 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-p2-6" data-grupo="l01-p2"><span><strong>TODO 6.</strong> La última línea es <code>Pulsa START para despegar</code>. Nivel 3.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 10 min</span>

### Comprueba

```text
java comprobar/ComprobarArranque.java
```

El comprobador compila tu programa, lo ejecuta y revisa cada TODO. Cuando todo esté bien, verás:

```text
[ OK ] TODO 1 - Comentario Javadoc con @author
[ OK ] TODO 2 - Titulo *** ASTRO PIXEL ***
...
PRUEBAS SUPERADAS: 6 / 6
NIVEL COMPLETADO. Ya puedes compilar con javac y generar el Javadoc.
```

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>Lee qué TODO indica, corrige solo esa parte y vuelve a comprobar. Si tu programa no compila, el comprobador muestra el error de <code>javac</code>: corrige primero ese error (nivel 7).</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Compila, ejecuta y documenta

```text
javac -d out src/MisionMarte.java
java -cp out MisionMarte
javadoc -author -d doc src/MisionMarte.java
```

Resultado esperado de `java` (con tu nombre y tu sistema):

```text
*** ASTRO PIXEL ***
Piloto: Rayo
Java 21
Sistema: Windows 11
Pulsa START para despegar
```

Abre `doc/index.html` y comprueba que aparecen tu descripción y tu nombre.

**Caso de fallo.** Cambia `public class MisionMarte` por `public class Mision` y repite el primer comando. Copia el error y explica qué significa (nivel 3). Después, deja el nombre como estaba.

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-entrega-1" data-grupo="l01-entrega"><span>Tu archivo <code>MisionMarte.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-entrega-2" data-grupo="l01-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-entrega-3" data-grupo="l01-entrega"><span>Una captura de <code>doc/index.html</code> con tu documentación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-entrega-4" data-grupo="l01-entrega"><span>El error del caso de fallo y tu explicación, en dos o tres líneas.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Entorno configurado (RA1.c) | Pasan los TODO 4 y 5 con Java 21 | Funciona, pero con otra versión de Java | El programa no se ejecuta |
| Estructura del programa (RA1.a, RA2.b) | Pasan los TODO 2, 3 y 6 | Pasan uno o dos | No pasa ninguno |
| Comentarios y Javadoc (RA1.i, RA3.g) | Pasa el TODO 1 y la documentación está generada | Hay Javadoc, pero no se ha generado la documentación | No hay Javadoc |
| Compilar y ejecutar con el JDK (RA2.i) | Compila con `javac -d out` y ejecuta con `java -cp out` | Solo lo ejecuta desde el IDE | No compila |
| Diagnóstico de errores (RA3.f) | Reproduce el caso de fallo y explica el mensaje | Lo reproduce, pero no lo explica | No lo hace |

## Misión para casa · Pantalla de instrucciones
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">45 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Crea la pantalla que explica cómo se juega a ASTRO PÍXEL y documenta tu entorno de trabajo.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-casa-1" data-grupo="l01-casa"><span>Crea <code>Instrucciones.java</code>, con un Javadoc que incluya <code>@author</code> y <code>@version</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-casa-2" data-grupo="l01-casa"><span>Haz que muestre el título, los cuatro controles y los créditos, como en el resultado esperado.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-casa-3" data-grupo="l01-casa"><span>Añade al menos un comentario <code>//</code> y uno <code>/* */</code> que expliquen algo útil.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-casa-4" data-grupo="l01-casa"><span>Compílalo con <code>javac -d out Instrucciones.java</code>, ejecútalo y genera su Javadoc con <code>javadoc -author -version -d doc Instrucciones.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-casa-5" data-grupo="l01-casa"><span>Completa el README con tu entorno, los comandos y dos errores que te hayan salido.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado:

```text
=== INSTRUCCIONES ===
Flechas: mover la nave
Espacio: disparar
P: pausa
ESC: salir
Creado por Rayo - 1 DAM
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Pantalla de instrucciones · ASTRO PÍXEL

## Mi entorno
- Sistema operativo:
- Salida de `java -version`:
- Salida de `javac -version`:
- IDE:

## Cómo se compila y se ejecuta
(Copia aquí los comandos que has usado.)

## Dos errores que me han salido
| Qué hice | Mensaje de error | Cómo lo arreglé |
|---|---|---|
| | | |
| | | |
```

</details>

**Entrega mínima:** `Instrucciones.java`, el README y la salida del programa.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué herramienta del JDK traduce MisionMarte.java a bytecode?

- A) java
- B) javac
- C) javadoc
- D) javap

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** javac es el compilador. java pone en marcha la JVM, javadoc genera documentación y javap muestra el contenido de un .class.

</details>

### 2. Has compilado MisionMarte.java. ¿Cómo lo ejecutas?

- A) java MisionMarte.class
- B) javac MisionMarte
- C) java MisionMarte
- D) run MisionMarte

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** Se escribe el nombre de la clase, sin extensión. Con .class, la JVM busca una clase llamada «MisionMarte.class» y no la encuentra.

</details>

### 3. ¿Por qué el mismo MisionMarte.class funciona en Windows y en Linux?

- A) Porque javac crea un .class distinto para cada sistema
- B) Porque el bytecode es para la JVM y cada sistema tiene la suya
- C) Porque Windows y Linux usan el mismo procesador
- D) No funciona: hay que compilar en cada sistema

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** El bytecode no depende del sistema operativo. Cada sistema tiene su JVM, que sabe ejecutarlo.

</details>

### 4. El programa compila, pero al ejecutarse muestra java.lang.ArithmeticException: / by zero. ¿Qué tipo de error es?

- A) Un error de compilación
- B) Un error de ejecución
- C) Un aviso del IDE
- D) Un error del JDK

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** javac no lo detectó: el fallo aparece con el programa en marcha, al dividir entre cero.

</details>

### 5. ¿Qué comentario usa la herramienta javadoc para crear la documentación?

- A) // una línea
- B) /* varias líneas */
- C) /** documentación */
- D) Ninguno: lee el código

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** Los comentarios que empiezan por /** son de documentación. Los otros dos solo los leen las personas.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. El **JDK** es lo que instalas para programar. **`javac`** compila el código a **bytecode** y la **JVM** lo ejecuta en cualquier sistema.
2. `java -version` y `javac -version` deben mostrar **21**. Si la terminal no los encuentra, revisa el `PATH` y abre una terminal nueva.
3. Un programa es una **clase** con un método **`main`**; sus **sentencias** terminan en `;` y se ejecutan en orden.
4. Se compila con **`javac MisionMarte.java`** y se ejecuta con **`java MisionMarte`**, sin extensión. Con un solo archivo, vale `java MisionMarte.java`.
5. `//` y `/* */` comentan; `/** */` es **Javadoc**. En un error, lee primero el **archivo y la línea**, y corrige el primero.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#jdk">JDK</a><a href="{{ '/java/glosario/' | relative_url }}#jvm">JVM</a><a href="{{ '/java/glosario/' | relative_url }}#bytecode">bytecode</a><a href="{{ '/java/glosario/' | relative_url }}#lts">LTS</a><a href="{{ '/java/glosario/' | relative_url }}#variable-de-entorno">variable de entorno</a><a href="{{ '/java/glosario/' | relative_url }}#terminal">terminal</a><a href="{{ '/java/glosario/' | relative_url }}#metodo-main">método main</a><a href="{{ '/java/glosario/' | relative_url }}#sentencia">sentencia</a><a href="{{ '/java/glosario/' | relative_url }}#bloque">bloque</a><a href="{{ '/java/glosario/' | relative_url }}#compilar">compilar</a><a href="{{ '/java/glosario/' | relative_url }}#portabilidad">portabilidad</a><a href="{{ '/java/glosario/' | relative_url }}#comentario">comentario</a><a href="{{ '/java/glosario/' | relative_url }}#javadoc">Javadoc</a><a href="{{ '/java/glosario/' | relative_url }}#error-de-compilacion">error de compilación</a><a href="{{ '/java/glosario/' | relative_url }}#error-de-ejecucion">error de ejecución</a><a href="{{ '/java/glosario/' | relative_url }}#excepcion">excepción</a><a href="{{ '/java/glosario/' | relative_url }}#ide">IDE</a><a href="{{ '/java/glosario/' | relative_url }}#proyecto">proyecto</a><a href="{{ '/java/glosario/' | relative_url }}#maven">Maven</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 02:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-final-1" data-grupo="l01-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-final-2" data-grupo="l01-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-final-3" data-grupo="l01-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-final-4" data-grupo="l01-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Pantalla de puntuaciones.** Crea `Records.java`, que muestre una tabla con tres pilotos y sus puntos alineados en columnas.
2. **Dos versiones.** Compila la práctica con `javac --release 17 -d out17 src/MisionMarte.java` y compara el `major version` de los dos `.class` con `javap -v`.
3. **Atajos del IDE.** Busca en tu IDE el atajo para ejecutar, el de dar formato al código y el de comentar una línea. Apúntalos en tu README.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Java, el JDK y la JVM | RA1.a | Ejercicios básicos y estándar |
| Nivel 2 · Instalar y comprobar el JDK | RA1.c, RA2.i | Ejercicios básicos y estándar |
| Nivel 3 · Anatomía de MisionMarte.java | RA1.a, RA2.b | Ejercicios básicos y estándar |
| Nivel 4 · Compilar y ejecutar | RA2.b, RA2.i | Ejercicios básicos y estándar |
| Nivel 5 · Bytecode y portabilidad | RA1.a | Ejercicios básicos y estándar |
| Nivel 6 · Comentarios y Javadoc | RA1.i, RA3.g | Ejercicios básicos y estándar |
| Nivel 7 · Diagnosticar errores | RA2.b, RA3.f | Ejercicios básicos y estándar |
| Nivel 8 · Proyectos en el IDE y con Maven | RA1.b, RA1.c, RA2.i | Ejercicios básicos y estándar |
| Práctica guiada · Pantalla de arranque | RA1.a, c, i · RA2.b, i · RA3.f, g | Comprobador 6/6, Javadoc generado y caso de fallo explicado |
| Misión para casa · Pantalla de instrucciones | RA1.a, i · RA2.b, i · RA3.g | Código, README y salida |

La lección cubre RA1.a, b, c, i y RA2.b, i (1.ª evaluación), e introduce RA3.f (depuración) y RA3.g (documentación), que se amplían en la lección 03. Las variables, constantes, operadores y conversiones (RA1.d–h) y los objetos de clases predefinidas (RA2.a, c–h) se trabajan en la lección 02.
Los comandos de Maven del nivel 8 necesitan conexión la primera vez: conviene que el aula tenga los complementos descargados o acceso a internet. El `pom.xml` y los comandos `mvn` no se han podido probar sin conexión al preparar el material; el código Java del proyecto sí está compilado y probado con JDK 21.
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion02/' | relative_url }}">02 · Fundamentos de Java →</a></div>
