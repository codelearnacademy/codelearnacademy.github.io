---
layout: lesson
route: java
lesson_id: leccion04
lesson_number: "04"
title: "Organización de clases"
search_title: "Lección 04 - Organización de clases"
search_description: "Clases, objetos, constructores, getters y setters, toString, equals, herencia simple, paquetes y JAR con la nave de ASTRO PÍXEL."
description: "Clases, objetos, encapsulación, herencia simple y JAR con la nave de ASTRO PÍXEL."
permalink: /java/leccion04/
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
  <div class="cla-lesson-kicker">Lección 04 · Misión ASTRO PÍXEL</div>
  <h1 id="organizacion-de-clases">Organización de clases</h1>
  <p class="cla-lesson-intro">Construye la nave de ASTRO PÍXEL, el juego de consola que programamos a lo largo de la ruta. Cada nivel mejora la misma clase: datos privados, constructores, getters y setters, toString y equals, paquetes, composición, herencia y, al final, un JAR.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>6 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>9 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>50 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>60 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Definir clases con datos privados, constructores, getters, setters y los métodos `toString`, `equals` y `hashCode`.
2. Organizar las clases en paquetes, combinarlas (composición) y crear clases hijas (herencia simple).
3. Empaquetar tus clases en un JAR y usarlas desde otro proyecto.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion03/' | relative_url }}">lección 03</a>: <code>if</code>, bucles, arrays y excepciones. Entregas la práctica guiada <em>Hangar de naves</em> (obligatoria, en clase) y la misión para casa <em>Escuadrón</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/04-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/04-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 04: un camino con nueve niveles en orden, de clases y objetos hasta el JAR, y al final la práctica Hangar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 04: un camino con nueve niveles en orden, de clases y objetos hasta el JAR, y al final la práctica Hangar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Nueve niveles en orden, de 25 a 30 minutos cada uno. Todos mejoran la misma nave.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar los niveles llega la práctica Hangar: 50 minutos, obligatoria, y junta todo lo aprendido.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica Hangar es la prueba final de la lección.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Clases y constructores</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion04/29-clases-objetos-y-estado/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion04/30-constructores-y-metodos/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Proteger y comparar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion04/31-encapsulacion-y-validacion/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion04/tostring-equals-y-hashcode/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Organizar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion04/32-paquetes-visibilidad-e-importaciones/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion04/33-metodos-estaticos-y-de-instancia/' | relative_url }}">Nivel 6</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Combinar y heredar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion04/34-composicion-entre-objetos/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion04/herencia-simple/' | relative_url }}">Nivel 8</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 5</span><strong>Empaquetar y empezar el Hangar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion04/35-crear-y-consumir-un-jar/' | relative_url }}">Nivel 9</a><a class="cla-plan-chip" href="#practica-guiada">Hangar · pasos 1–2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 6</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="#practica-guiada">Hangar · pasos 3–4</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a><a class="cla-plan-chip" href="#que-debes-recordar">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>20 + 15 + 20 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion04/29-clases-objetos-y-estado/' | relative_url }}"><span aria-hidden="true">01</span><strong>Clases, objetos y estado</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/30-constructores-y-metodos/' | relative_url }}"><span aria-hidden="true">02</span><strong>Constructores y métodos</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/31-encapsulacion-y-validacion/' | relative_url }}"><span aria-hidden="true">03</span><strong>Getters, setters y validación</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/tostring-equals-y-hashcode/' | relative_url }}"><span aria-hidden="true">04</span><strong>toString, equals y hashCode</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/32-paquetes-visibilidad-e-importaciones/' | relative_url }}"><span aria-hidden="true">05</span><strong>Paquetes, visibilidad e importaciones</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/33-metodos-estaticos-y-de-instancia/' | relative_url }}"><span aria-hidden="true">06</span><strong>Métodos estáticos y de instancia</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/34-composicion-entre-objetos/' | relative_url }}"><span aria-hidden="true">07</span><strong>Composición entre objetos</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/herencia-simple/' | relative_url }}"><span aria-hidden="true">08</span><strong>Herencia simple</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion04/35-crear-y-consumir-un-jar/' | relative_url }}"><span aria-hidden="true">09</span><strong>Crear y consumir un JAR</strong><em>25 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Hangar de naves</strong><em>50 min · obligatoria</em></a>
</div>

## Práctica guiada · Hangar de naves
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">50 min en clase</span><span class="cla-badge">Niveles 1 a 9</span></div>

Termina la clase `Nave`, empaquétala en un JAR y úsala desde otro proyecto. Un programa comprobador te dice qué partes funcionan. La clase `Arma` ya está hecha: úsala como modelo, porque tiene todo lo que has aprendido, Javadoc incluido.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/04-hangar.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/04-hangar.svg' | relative_url }}" alt="Esquema de la práctica Hangar: tu biblioteca arcade-modelo se empaqueta en arcade-modelo.jar, que usan el cliente y el comprobador." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Hangar: tu biblioteca arcade-modelo se empaqueta en arcade-modelo.jar, que usan el cliente y el comprobador.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu biblioteca</strong><p>Completas los 6 TODO de <code>Nave.java</code>. <code>Arma.java</code> ya está hecha y te sirve de modelo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El JAR</strong><p>Empaquetas tus clases en el archivo <code>arcade-modelo.jar</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y ejecutar</strong><p>El comprobador te dice qué TODO funciona. Cuando veas 6 / 6, ejecutas el cliente.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Corrige un TODO, crea el JAR y comprueba. Repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/04-hangar.zip' | relative_url }}">Descargar el proyecto Hangar (04-hangar.zip)</a></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 5 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-p1-1" data-grupo="l04-p1"><span>Descomprime <code>04-hangar.zip</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-p1-2" data-grupo="l04-p1"><span>Abre una terminal en la carpeta <code>04-hangar</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-p1-3" data-grupo="l04-p1"><span>Abre <code>arcade-modelo/src/arcade/modelo/Nave.java</code> y <code>Arma.java</code> en tu editor.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 25 min</span>

### Completa los TODO de Nave

Hazlos **de uno en uno**. Después de cada uno, haz el paso 3 para comprobarlo.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-p2-1" data-grupo="l04-p2"><span><strong>TODO 1.</strong> El constructor rechaza vidas no válidas con <code>IllegalArgumentException</code>. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-p2-2" data-grupo="l04-p2"><span><strong>TODO 2.</strong> <code>vidasValidas</code> (estático) devuelve <code>true</code> solo entre 1 y <code>MAX_VIDAS</code>. Nivel 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-p2-3" data-grupo="l04-p2"><span><strong>TODO 3.</strong> <code>recibirImpacto</code> nunca deja las vidas por debajo de 0.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-p2-4" data-grupo="l04-p2"><span><strong>TODO 4.</strong> <code>isDestruida</code> devuelve <code>true</code> cuando no quedan vidas. Nivel 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-p2-5" data-grupo="l04-p2"><span><strong>TODO 5.</strong> <code>disparar</code> delega en el arma y, si la nave está destruida, lanza <code>IllegalStateException</code>. Nivel 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-p2-6" data-grupo="l04-p2"><span><strong>TODO 6.</strong> <code>toString</code> devuelve nombre, vidas y arma. Nivel 4.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 10 min</span>

### Empaqueta y comprueba

```text
javac -d arcade-modelo/out arcade-modelo/src/arcade/modelo/*.java
jar --create --file arcade-modelo.jar -C arcade-modelo/out .
javac -cp arcade-modelo.jar -d comprobar/out comprobar/src/ComprobarHangar.java
java -cp arcade-modelo.jar:comprobar/out ComprobarHangar
```

En Windows, la última línea es `java -cp "arcade-modelo.jar;comprobar/out" ComprobarHangar`. Cuando todo esté bien, verás:

```text
PRUEBAS SUPERADAS: 6 / 6
NIVEL COMPLETADO. Ya puedes ejecutar el cliente.
```

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>Lee qué TODO indica, corrige solo ese método y repite <strong>todo</strong> el paso 3. El comprobador usa el JAR: si no lo vuelves a crear, no verá tus cambios.</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 10 min</span>

### Ejecuta el cliente

```text
javac -cp arcade-modelo.jar -d arcade-app/out arcade-app/src/arcade/app/MisionMarte.java
java -cp arcade-modelo.jar:arcade-app/out arcade.app.MisionMarte
```

En Windows: `java -cp "arcade-modelo.jar;arcade-app/out" arcade.app.MisionMarte`. Resultado esperado:

```text
Rayo dispara: LASER (10 de impacto)
Rayo | vidas: 2 | arma: LASER (10 de impacto)
Rayo dispara: MISIL (25 de impacto)
```

**Caso de fallo.** En `MisionMarte.java` del cliente, cambia el `3` de `new Nave("Rayo", 3, ...)` por `0`. Debe aparecer `IllegalArgumentException: una nave necesita entre 1 y 9 vidas`. Después, vuelve a poner el `3`.

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-entrega-1" data-grupo="l04-entrega"><span>Tu archivo <code>Nave.java</code>, con Javadoc en los métodos que has completado.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-entrega-2" data-grupo="l04-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-entrega-3" data-grupo="l04-entrega"><span>La salida del cliente (captura o copia).</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Constructores que validan (RA4.d) | Pasa el TODO 1 | El constructor valida, pero con otro mensaje o excepción | No valida |
| Métodos de la clase (RA4.c) | Pasan los TODO 3 y 4 | Pasa uno de los dos | No pasa ninguno |
| Método estático (RA4.h) | Pasa el TODO 2 | Funciona, pero no usa `MAX_VIDAS` | No pasa |
| Composición y toString (RA4.e) | Pasan los TODO 5 y 6 | Pasa uno de los dos | No pasa ninguno |
| Biblioteca, JAR y documentación (RA4.i, RA3.g) | El cliente funciona con el JAR y hay Javadoc | Funciona, pero falta Javadoc | No se crea el JAR |

## Misión para casa · Escuadrón
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">60 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Amplía la biblioteca `arcade-modelo` con un marcador y un escuadrón de naves.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-casa-1" data-grupo="l04-casa"><span>Crea <code>Marcador</code> en <code>arcade.modelo</code>: <code>sumar(int)</code> (rechaza negativos), <code>getPuntos()</code>, el método estático <code>formatear(int)</code> y <code>toString()</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-casa-2" data-grupo="l04-casa"><span>Crea <code>Escuadron</code>: tiene un array de 3 naves (ninguna nula) y un marcador.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-casa-3" data-grupo="l04-casa"><span>Añade a <code>Escuadron</code> el método <code>dispararTodas()</code>: cada nave dispara y el marcador suma 10 puntos por disparo, usando una constante.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-casa-4" data-grupo="l04-casa"><span>Añade a <code>Escuadron</code> un <code>toString()</code> con el número de naves y la puntuación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-casa-5" data-grupo="l04-casa"><span>Vuelve a crear el JAR, escribe en el cliente un <code>main</code> que lo pruebe y completa el README.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado con tres naves (LASER 10, MISIL 25 y RAYO DOBLE 40):

```text
Rayo dispara: LASER (10 de impacto)
Cometa dispara: MISIL (25 de impacto)
Nova dispara: RAYO DOBLE (40 de impacto)
Escuadron de 3 naves | puntos: 000030
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Escuadrón · ASTRO PÍXEL

## Cómo se ejecuta
(Copia aquí los comandos que has usado.)

## Qué clases hay y qué hace cada una
- Nave:
- Arma:
- Marcador:
- Escuadron:

## Pruebas que he hecho
| Qué pruebo | Qué espero | Qué sale |
|---|---|---|
| Disparan las 3 naves | 3 disparos y 000030 | |
```

</details>

**Entrega mínima:** el código, el README y la salida del programa.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué diseño impide que una nave acabe con vidas negativas?

- A) Campo public y validación solo en el constructor
- B) Campo private, sin setVidas, y métodos de acción que respetan los límites
- C) Campo private y un setVidas que acepta cualquier valor
- D) Campo static compartido por todas las naves

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Las vidas solo cambian con acciones que comprueban los límites. A deja el campo abierto; C no comprueba nada; D mezclaría las vidas de todas las naves.

</details>

### 2. Dos armas tienen los mismos datos. ¿Qué devuelve a == b?

- A) true, porque tienen los mismos datos
- B) false, porque son dos objetos distintos
- C) Depende de toString
- D) Da un error de compilación

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** == compara si es el mismo objeto. Para comparar datos se usa equals, sobrescrito en la clase.

</details>

### 3. ¿Cuál es el nombre correcto, según la convención de Java, para el getter del campo boolean destruida?

- A) getDestruida()
- B) destruida()
- C) isDestruida()
- D) setDestruida()

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** Los getters de tipo boolean empiezan por is. Lo usan muchas librerías, como Jackson o JPA, que verás más adelante.

</details>

### 4. En el constructor de una clase hija, ¿qué debe ir en la primera línea si la madre no tiene constructor sin parámetros?

- A) this.blindaje = blindaje;
- B) super(...) con los parámetros de la madre
- C) @Override
- D) Nada especial

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Java necesita construir primero la parte de la madre, así que super(...) va antes que cualquier otra instrucción.

</details>

### 5. Has cambiado Nave.java, pero el cliente se comporta igual. ¿Qué falta?

- A) Reiniciar el ordenador
- B) Cambiar el nombre del cliente
- C) Compilar la biblioteca y volver a crear el JAR
- D) Borrar el classpath

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** El cliente usa las clases del JAR. Si no lo regeneras, sigue usando la versión antigua.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Los campos son **`private`**. Se leen con **getters** (`getVidas`, `isDestruida`) y cambian con **setters que validan** o con métodos de acción.
2. El **constructor** deja el objeto listo y válido. Con `this(...)`, un constructor reutiliza otro.
3. **`toString`**, **`equals`** y **`hashCode`** se sobrescriben con `@Override`; `equals` y `hashCode`, siempre juntos.
4. **`static`** pertenece a la clase; lo demás, a cada objeto. Las constantes son `static final`.
5. **Composición** («tiene un») y **herencia** («es un», con `extends` y `super`) reutilizan código. Los **paquetes** y el **JAR** lo organizan.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#clase">clase</a><a href="{{ '/java/glosario/' | relative_url }}#objeto">objeto</a><a href="{{ '/java/glosario/' | relative_url }}#constructor">constructor</a><a href="{{ '/java/glosario/' | relative_url }}#getter">getter</a><a href="{{ '/java/glosario/' | relative_url }}#setter">setter</a><a href="{{ '/java/glosario/' | relative_url }}#encapsulacion">encapsulación</a><a href="{{ '/java/glosario/' | relative_url }}#atributo-final">atributo final</a><a href="{{ '/java/glosario/' | relative_url }}#tostring">toString</a><a href="{{ '/java/glosario/' | relative_url }}#equals">equals</a><a href="{{ '/java/glosario/' | relative_url }}#override">@Override</a><a href="{{ '/java/glosario/' | relative_url }}#paquete">paquete</a><a href="{{ '/java/glosario/' | relative_url }}#protected">protected</a><a href="{{ '/java/glosario/' | relative_url }}#static">static</a><a href="{{ '/java/glosario/' | relative_url }}#composicion">composición</a><a href="{{ '/java/glosario/' | relative_url }}#herencia">herencia</a><a href="{{ '/java/glosario/' | relative_url }}#jar">JAR</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 05:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l04-final-1" data-grupo="l04-final"><span>He completado los 9 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-final-2" data-grupo="l04-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-final-3" data-grupo="l04-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l04-final-4" data-grupo="l04-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l04-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Enemigos en la biblioteca.** Añade a `arcade.modelo` la jerarquía `Enemigo` y `EnemigoBlindado` del nivel 8, con Javadoc.
2. **Combate por turnos.** En el cliente, haz que la nave dispare a un enemigo hasta derrotarlo y muestra cada turno.
3. **Records.** Convierte `Arma` en un `record` y comprueba que la práctica sigue pasando el comprobador. ¿Qué tienes que añadir para que `toString` siga igual?

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Clases, objetos y estado | RA4.a, RA4.b, RA4.e | Ejercicios básicos y estándar |
| Nivel 2 · Constructores y métodos | RA4.c, RA4.d, RA2.h | Ejercicios básicos y estándar |
| Nivel 3 · Getters, setters y validación | RA4.c, RA4.f | Ejercicios básicos y estándar |
| Nivel 4 · toString, equals y hashCode | RA4.c | Ejercicios básicos y estándar |
| Nivel 5 · Paquetes, visibilidad e importaciones | RA4.f, RA4.i, RA2.g | Ejercicios básicos y estándar |
| Nivel 6 · Métodos estáticos y de instancia | RA4.h, RA2.e | Ejercicios básicos y estándar |
| Nivel 7 · Composición entre objetos | RA4.e, RA4.c | Ejercicios básicos y estándar |
| Nivel 8 · Herencia simple | RA4.g | Ejercicios básicos y estándar |
| Nivel 9 · Crear y consumir un JAR | RA4.i, RA2.g | Ejercicios básicos y estándar |
| Práctica guiada · Hangar | RA4.b, c, d, e, f, h, i · RA3.g | Comprobador 6/6, salida del cliente y Javadoc |
| Misión para casa · Escuadrón | RA4.b, c, e, h, i | Código, README y salida |

La lección cubre todos los CE del RA4 (2.ª evaluación). La herencia avanzada (`abstract`, `final`, interfaces, polimorfismo) queda para la lección 07 y el RA7.
Las soluciones de la práctica, la misión y los ejercicios estándar están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion03/' | relative_url }}">← 03 · Estructuras de control</a><a href="{{ '/java/leccion05/' | relative_url }}">05 · Entrada y salida →</a></div>
