---
layout: lesson
route: java
lesson_id: leccion07
lesson_number: "07"
title: "Herencia e interfaces"
search_title: "Lección 07 - Herencia e interfaces"
search_description: "Superclase, subclases, constructores y super, sobrescritura, polimorfismo, abstract, final, sealed, interfaces, default, patrones con switch, composición, JUnit y Javadoc con ASTRO PÍXEL."
description: "Jerarquías, polimorfismo, abstract, final, sealed, interfaces, patrones y composición con ASTRO PÍXEL."
permalink: /java/leccion07/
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
  <div class="cla-lesson-kicker">Lección 07 · Misión ASTRO PÍXEL</div>
  <h1 id="herencia-e-interfaces">Herencia e interfaces</h1>
  <p class="cla-lesson-intro">Diseña la flota enemiga de ASTRO PÍXEL: drones, tanques blindados y jefes, con sus armas y sus premios. Aprenderás a construir jerarquías de clases, a aprovechar el polimorfismo, a controlar quién puede heredar, a usar interfaces y patrones, y a decidir cuándo componer en lugar de heredar.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>35 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>60 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Diseñar jerarquías de clases con superclases, subclases, constructores y métodos sobrescritos.
2. Controlar la herencia con `abstract`, `final` y `sealed`, y usar interfaces y patrones de Java 21.
3. Elegir entre herencia y composición, y probar y documentar una jerarquía.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion04/' | relative_url }}">lección 04</a> (clases, herencia simple) y la <a href="{{ '/java/leccion06/' | relative_url }}">lección 06</a> (records y lambdas). Entregas la práctica guiada <em>Flota de enemigos</em> (obligatoria, en clase) y la misión para casa <em>Arsenal con pruebas</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/07-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/07-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 07: un camino con ocho niveles en orden, desde las jerarquías hasta las pruebas, y al final la práctica Flota de enemigos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 07: un camino con ocho niveles en orden, desde las jerarquías hasta las pruebas, y al final la práctica Flota de enemigos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos: de las jerarquías a las pruebas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Flota de enemigos: 35 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Jerarquías</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion07/52-superclase-y-subclases/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion07/53-constructores-y-super/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Polimorfismo</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion07/54-sobrescritura-y-polimorfismo/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion07/55-abstract-final-y-sealed/' | relative_url }}">Nivel 4 · inicio</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Contratos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion07/55-abstract-final-y-sealed/' | relative_url }}">Nivel 4 · fin</a><a class="cla-plan-chip" href="{{ '/java/leccion07/56-interfaces-como-contratos/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion07/57-patrones-con-switch-e-instanceof/' | relative_url }}">Nivel 6 · inicio</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:9.1%"></span><span style="--w:54.5%"></span><span style="--w:36.4%"></span></div><small>5 + 30 + 20 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Diseñar y probar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion07/57-patrones-con-switch-e-instanceof/' | relative_url }}">Nivel 6 · fin</a><a class="cla-plan-chip" href="{{ '/java/leccion07/58-herencia-o-composicion/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion07/59-probar-y-documentar-una-jerarquia/' | relative_url }}">Nivel 8 · inicio</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:9.1%"></span><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>5 + 25 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion07/59-probar-y-documentar-una-jerarquia/' | relative_url }}">Nivel 8 · fin</a><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:9.1%"></span><span style="--w:63.6%"></span><span style="--w:27.3%"></span></div><small>5 + 35 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion07/52-superclase-y-subclases/' | relative_url }}"><span aria-hidden="true">01</span><strong>Jerarquías: superclase y subclases</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion07/53-constructores-y-super/' | relative_url }}"><span aria-hidden="true">02</span><strong>Constructores en la herencia</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion07/54-sobrescritura-y-polimorfismo/' | relative_url }}"><span aria-hidden="true">03</span><strong>Sobrescritura y polimorfismo</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion07/55-abstract-final-y-sealed/' | relative_url }}"><span aria-hidden="true">04</span><strong>abstract, final y sealed</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion07/56-interfaces-como-contratos/' | relative_url }}"><span aria-hidden="true">05</span><strong>Interfaces como contratos</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion07/57-patrones-con-switch-e-instanceof/' | relative_url }}"><span aria-hidden="true">06</span><strong>Patrones con switch e instanceof</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion07/58-herencia-o-composicion/' | relative_url }}"><span aria-hidden="true">07</span><strong>Herencia o composición</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion07/59-probar-y-documentar-una-jerarquia/' | relative_url }}"><span aria-hidden="true">08</span><strong>Probar y documentar una jerarquía</strong><em>30 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Flota de enemigos</strong><em>35 min · obligatoria</em></a>
</div>

## Práctica guiada · Flota de enemigos
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">35 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Completa la flota enemiga: cada tipo de enemigo con sus puntos y su forma de recibir disparos, un jefe que dispara y dos métodos que tratan la flota con polimorfismo y patrones. Un comprobador prueba cada clase.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/07-practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/07-practica.svg' | relative_url }}" alt="Esquema de la práctica Flota de enemigos: completas los 6 TODO de Flota.java, el comprobador crea los enemigos y prueba cada clase y, con 6 de 6, ejecutas la batalla." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Flota de enemigos: completas los 6 TODO de Flota.java, el comprobador crea los enemigos y prueba cada clase y, con 6 de 6, ejecutas la batalla.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu programa</strong><p>Completas las clases <code>Dron</code>, <code>Blindado</code> y <code>Jefe</code> y dos métodos de <code>src/Flota.java</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>java comprobar/ComprobarFlota.java</code> crea los enemigos y prueba cada clase y cada método.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tu flota</strong><p>Con 6 / 6, ejecutas la batalla y ves los puntos ganados.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/07-flota.zip' | relative_url }}">Descargar el proyecto (07-flota.zip)</a></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 3 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-p1-1" data-grupo="l07-p1"><span>Descomprime <code>07-flota.zip</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-p1-2" data-grupo="l07-p1"><span>Abre la carpeta <code>07-flota</code> en tu IDE y abre <code>src/Flota.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-p1-3" data-grupo="l07-p1"><span>Lee la interfaz <code>Disparable</code> y la clase <code>Enemigo</code>: ya están hechas.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 22 min</span>

### Completa los TODO

Hazlos **de uno en uno** y comprueba después de cada uno.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-p2-1" data-grupo="l07-p2"><span><strong>TODO 1.</strong> <code>Dron.puntos()</code> devuelve 50. Nivel 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-p2-2" data-grupo="l07-p2"><span><strong>TODO 2.</strong> El constructor de <code>Blindado</code> valida y guarda el blindaje. Nivel 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-p2-3" data-grupo="l07-p2"><span><strong>TODO 3.</strong> <code>Blindado</code> sobrescribe <code>recibirDisparo</code> con <code>super</code>. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-p2-4" data-grupo="l07-p2"><span><strong>TODO 4.</strong> <code>Jefe</code> da 500 puntos y cumple <code>Disparable</code> con potencia 30. Nivel 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-p2-5" data-grupo="l07-p2"><span><strong>TODO 5.</strong> <code>puntosGanados</code> suma con polimorfismo. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-p2-6" data-grupo="l07-p2"><span><strong>TODO 6.</strong> <code>describir</code> con un <code>switch</code> de patrones, sin <code>default</code>. Nivel 6.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 5 min</span>

### Comprueba

```text
java comprobar/ComprobarFlota.java
```

Cuando todo esté bien, verás `PRUEBAS SUPERADAS: 6 / 6`.

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>El comprobador prueba los casos límite: un blindaje negativo y un disparo más débil que el blindaje. Si tu <code>switch</code> no compila, revisa que trata los tres tipos.</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Ejecuta la batalla

```text
java src/Flota.java
```

Resultado esperado:

```text
Dron D-1
Blindado T-9 con blindaje 5
Jefe Coloso dispara con potencia 30
D-1: energia 0
T-9: energia 20
Coloso: energia 75
Puntos ganados: 50
```

**Caso de fallo.** Añade `static final class Tanque extends Enemigo` sin tocar `permits`. Copia el error, explica qué protege `sealed` y quita la clase.

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-entrega-1" data-grupo="l07-entrega"><span>Tu archivo <code>Flota.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-entrega-2" data-grupo="l07-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-entrega-3" data-grupo="l07-entrega"><span>La salida de la batalla.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-entrega-4" data-grupo="l07-entrega"><span>El error del caso de fallo y tu explicación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Herencia y constructores (RA7.a, c) | Pasan los TODO 1 y 2 | Pasa uno de los dos | No pasa ninguno |
| Sobrescritura (RA7.d) | Pasa el TODO 3 usando `super` | Funciona, pero sin `super` | No pasa |
| Interfaces (RA7.i) | Pasa el TODO 4 | Da los puntos, pero no la potencia | No pasa |
| Polimorfismo y jerarquías (RA7.e, g) | Pasan los TODO 5 y 6 | Pasa uno de los dos | No pasa ninguno |
| Modificadores de herencia (RA7.b) | Explica el error de `sealed` | Lo reproduce, pero no lo explica | No lo reproduce |

## Misión para casa · Arsenal con pruebas
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">60 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Diseña el arsenal de la nave con una interfaz y composición, y demuestra con pruebas JUnit que funciona.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-casa-1" data-grupo="l07-casa"><span>Crea <code>Arsenal.java</code> con la interfaz <code>Arma</code> (<code>dano()</code> y <code>nombre()</code>) documentada con Javadoc.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-casa-2" data-grupo="l07-casa"><span>Implementa <code>Laser</code> (10 de daño) y <code>Misil(int cabezas)</code> (25 por cabeza; rechaza menos de 1 cabeza) como records.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-casa-3" data-grupo="l07-casa"><span>Crea la clase <code>Nave</code>, que <strong>tiene un</strong> <code>Arma</code> (nunca nula), puede cambiarla y acumula el daño total de sus disparos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-casa-4" data-grupo="l07-casa"><span>Escribe <code>ArsenalTest</code> con al menos 5 pruebas: cada arma, un caso límite y la nave cambiando de arma.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-casa-5" data-grupo="l07-casa"><span>Explica en el README por qué has usado composición y no herencia.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado:

```text
Rayo dispara LASER (10)
Rayo dispara MISIL x2 (50)
Dano total: 60
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Arsenal con pruebas · ASTRO PÍXEL

## Cómo se ejecuta
(Comandos para el programa y para las pruebas.)

## Diseño
- ¿Por qué Arma es una interfaz?
- ¿Por qué la nave tiene un arma en lugar de heredar de ella?

## Pruebas
| Prueba | Qué comprueba | Resultado |
|---|---|---|
| elLaserHaceDiez | El daño del láser | |
```

</details>

**Entrega mínima:** `Arsenal.java`, `ArsenalTest.java`, la salida de las pruebas y el README.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué se ejecuta primero al crear un objeto de una subclase?

- A) El constructor de la subclase
- B) El constructor de la superclase
- C) Los métodos sobrescritos
- D) Depende del orden de las clases

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** El constructor de la hija llama primero a super(...), así que la parte de la madre se construye antes.

</details>

### 2. Enemigo e = new Dron("D"); e.atacar(); ¿Qué método atacar se ejecuta si Dron lo sobrescribe?

- A) El de Enemigo
- B) El de Dron
- C) Los dos
- D) Ninguno: no compila

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Polimorfismo: se ejecuta el método del objeto real, no el del tipo de la variable.

</details>

### 3. ¿Qué consigues con sealed class Enemigo permits Dron, Jefe?

- A) Que Enemigo no se pueda instanciar
- B) Que solo Dron y Jefe puedan heredar de Enemigo
- C) Que Dron y Jefe no se puedan modificar
- D) Que Enemigo sea una interfaz

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** sealed limita quién puede heredar. Para impedir instancias se usa abstract.

</details>

### 4. Una Torreta y una Nave no tienen madre común, pero las dos disparan. ¿Qué usas para tratarlas igual?

- A) Una superclase común
- B) Una interfaz Disparable
- C) Un método static
- D) Un enum

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Una interfaz expresa lo que sabe hacer un objeto, sin obligar a compartir madre. Una clase puede implementar varias.

</details>

### 5. Una nave puede cambiar de arma durante la partida. ¿Qué diseño es mejor?

- A) NaveLaser y NaveMisil heredan de Nave
- B) Nave tiene un atributo de tipo Arma (composición)
- C) Nave hereda de Arma
- D) Un if por cada arma dentro de Nave

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** La composición permite cambiar la pieza en tiempo de ejecución y combinar sin crear una subclase por combinación.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Una **subclase** hereda de una **superclase** con `extends`; todo hereda de `Object`. Lo `private` sigue siendo privado; para las hijas, métodos `protected`.
2. Los constructores se ejecutan **de la madre a la hija**: `super(...)` va siempre en la primera línea.
3. **Sobrescribir** con `@Override` y **polimorfismo**: se ejecuta el método del objeto real. `abstract` obliga a heredar, `final` lo impide y `sealed ... permits` dice quién puede.
4. Una **interfaz** es un contrato (`implements`), con métodos `default` y `static`. Con jerarquías selladas, el `switch` de **patrones** comprueba que no falte ningún caso.
5. «Es un» → herencia; «tiene un» → **composición**, que es más flexible. Cada clase de la jerarquía se **prueba** y se **documenta** (`{@inheritDoc}`, `@see`).

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#jerarquia">jerarquía</a><a href="{{ '/java/glosario/' | relative_url }}#superclase">superclase</a><a href="{{ '/java/glosario/' | relative_url }}#subclase">subclase</a><a href="{{ '/java/glosario/' | relative_url }}#super">super</a><a href="{{ '/java/glosario/' | relative_url }}#sobrescritura">sobrescritura</a><a href="{{ '/java/glosario/' | relative_url }}#polimorfismo">polimorfismo</a><a href="{{ '/java/glosario/' | relative_url }}#abstract">abstract</a><a href="{{ '/java/glosario/' | relative_url }}#final">final</a><a href="{{ '/java/glosario/' | relative_url }}#sealed">sealed</a><a href="{{ '/java/glosario/' | relative_url }}#interfaz">interfaz</a><a href="{{ '/java/glosario/' | relative_url }}#implements">implements</a><a href="{{ '/java/glosario/' | relative_url }}#patron">patrón</a><a href="{{ '/java/glosario/' | relative_url }}#composicion">composición</a><a href="{{ '/java/glosario/' | relative_url }}#inheritdoc">{@inheritDoc}</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 08:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l07-final-1" data-grupo="l07-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-final-2" data-grupo="l07-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-final-3" data-grupo="l07-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l07-final-4" data-grupo="l07-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l07-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Oleadas.** Crea una clase `Oleada` que tenga una `List<Enemigo>` y genere enemigos al azar con un `switch` sobre un número aleatorio.
2. **Premios en la flota.** Al derrotar a un enemigo, devuelve un `Premio` (nivel 6) distinto según su tipo.
3. **Diagrama.** Dibuja el diagrama de clases UML de la flota con herramientas como PlantUML o el diagrama de tu IDE.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Jerarquías: superclase y subclases | RA7.a, RA7.e | Ejercicios básicos y estándar |
| Nivel 2 · Constructores en la herencia | RA7.c | Ejercicios básicos y estándar |
| Nivel 3 · Sobrescritura y polimorfismo | RA7.d, RA7.g | Ejercicios básicos y estándar |
| Nivel 4 · abstract, final y sealed | RA7.b | Ejercicios básicos y estándar |
| Nivel 5 · Interfaces como contratos | RA7.i | Ejercicios básicos y estándar |
| Nivel 6 · Patrones con switch e instanceof | RA7.e, RA7.g | Ejercicios básicos y estándar |
| Nivel 7 · Herencia o composición | RA7.j | Ejercicios básicos y estándar |
| Nivel 8 · Probar y documentar una jerarquía | RA7.f, RA7.h | Ejercicios básicos y estándar |
| Práctica guiada · Flota de enemigos | RA7.a, b, c, d, e, g, i | Comprobador 6/6, salida y caso de fallo explicado |
| Misión para casa · Arsenal con pruebas | RA7.f, h, i, j | Código, pruebas JUnit y README con el diseño |

La lección cubre los 10 CE del RA7 (3.ª evaluación, aunque puede empezarse en la 2.ª). Retoma la herencia simple de la lección 04 (RA4.g) y la composición (RA4.e).
Las pruebas JUnit no se han podido ejecutar con la librería real al preparar el material, porque no había conexión para descargarla. Se han compilado y ejecutado con un sustituto mínimo de la API de JUnit 5, y todas pasan. Pruébalas en el aula con `mvn test`.
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion06/' | relative_url }}">← 06 · Colecciones y tipos avanzados</a><a href="{{ '/java/leccion08/' | relative_url }}">08 · Persistencia en Base de Datos →</a></div>
