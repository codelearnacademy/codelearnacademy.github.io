---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Colecciones y tipos avanzados"
search_title: "Lección 06 - Colecciones y tipos avanzados"
search_description: "Matrices, Arrays, ArrayList, Iterator, Set, Map, Deque, colecciones secuenciadas, genéricos, enum, lambdas, Comparator, streams, Optional, regex, XML y JSON con ASTRO PÍXEL."
description: "Matrices, colecciones, genéricos, lambdas, streams, expresiones regulares, XML y JSON con ASTRO PÍXEL."
permalink: /java/leccion06/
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
  <div class="cla-lesson-kicker">Lección 06 · Misión ASTRO PÍXEL</div>
  <h1 id="colecciones-y-tipos-avanzados">Colecciones y tipos avanzados</h1>
  <p class="cla-lesson-intro">Organiza los datos de ASTRO PÍXEL: el mapa, el escuadrón, los récords y el inventario del hangar. Aprenderás a usar matrices y colecciones, a escribir código genérico, a procesar datos con lambdas y streams, a validar textos con patrones y a intercambiar datos en XML y JSON.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>35 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>60 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Usar matrices y colecciones (`List`, `Set`, `Map`, `Deque`) y elegir la adecuada en cada caso.
2. Crear clases y métodos genéricos, y procesar colecciones con lambdas, `Comparator` y streams.
3. Buscar patrones con expresiones regulares y manipular documentos XML y JSON.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion05/' | relative_url }}">lección 05</a>: ficheros de texto y <code>BufferedReader</code>. Entregas la práctica guiada <em>Inventario del hangar</em> (obligatoria, en clase) y la misión para casa <em>Exportar el hangar a XML</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/06-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/06-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 06: un camino con ocho niveles en orden, desde las matrices hasta XML y JSON, y al final la práctica Inventario del hangar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 06: un camino con ocho niveles en orden, desde las matrices hasta XML y JSON, y al final la práctica Inventario del hangar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos: matrices, colecciones, genéricos, lambdas, streams, regex y XML o JSON.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Inventario del hangar: 40 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Matrices y listas</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion06/44-matrices-y-arrays/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion06/45-listas-e-iteradores/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Colecciones y genéricos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion06/46-elegir-entre-list-set-y-map/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion06/47-clases-y-metodos-genericos/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Lambdas y streams</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion06/48-enum-lambdas-y-comparator/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion06/49-streams-y-operaciones-agregadas/' | relative_url }}">Nivel 6 · inicio</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Patrones y documentos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion06/49-streams-y-operaciones-agregadas/' | relative_url }}">Nivel 6 · fin</a><a class="cla-plan-chip" href="{{ '/java/leccion06/50-expresiones-regulares/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion06/51-leer-y-modificar-xml-y-json/' | relative_url }}">Nivel 8 · inicio</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:9.1%"></span><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>5 + 25 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion06/51-leer-y-modificar-xml-y-json/' | relative_url }}">Nivel 8 · fin</a><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:9.1%"></span><span style="--w:63.6%"></span><span style="--w:27.3%"></span></div><small>5 + 35 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion06/44-matrices-y-arrays/' | relative_url }}"><span aria-hidden="true">01</span><strong>Matrices y la clase Arrays</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion06/45-listas-e-iteradores/' | relative_url }}"><span aria-hidden="true">02</span><strong>Listas: ArrayList e Iterator</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion06/46-elegir-entre-list-set-y-map/' | relative_url }}"><span aria-hidden="true">03</span><strong>Set, Map y Deque: elegir la colección</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion06/47-clases-y-metodos-genericos/' | relative_url }}"><span aria-hidden="true">04</span><strong>Clases y métodos genéricos</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion06/48-enum-lambdas-y-comparator/' | relative_url }}"><span aria-hidden="true">05</span><strong>enum, lambdas y Comparator</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion06/49-streams-y-operaciones-agregadas/' | relative_url }}"><span aria-hidden="true">06</span><strong>Streams: operaciones agregadas</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion06/50-expresiones-regulares/' | relative_url }}"><span aria-hidden="true">07</span><strong>Expresiones regulares</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion06/51-leer-y-modificar-xml-y-json/' | relative_url }}"><span aria-hidden="true">08</span><strong>Leer y modificar XML y JSON</strong><em>30 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Inventario del hangar</strong><em>35 min · obligatoria</em></a>
</div>

## Práctica guiada · Inventario del hangar
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">35 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Haz el inventario del hangar: mapa, pilotos, puntos por zona, limpieza de registros, el top 3 y la validación de códigos. Un comprobador prueba cada método.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/06-practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/06-practica.svg' | relative_url }}" alt="Esquema de la práctica Inventario del hangar: completas los 6 TODO de Hangar.java, el comprobador los prueba con listas de registros y, con 6 de 6, ejecutas el resumen." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Inventario del hangar: completas los 6 TODO de Hangar.java, el comprobador los prueba con listas de registros y, con 6 de 6, ejecutas el resumen.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu programa</strong><p>Completas los 6 métodos de <code>src/Hangar.java</code>: matriz, <code>Set</code>, <code>Map</code>, <code>Iterator</code>, stream y regex.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>java comprobar/ComprobarInventario.java</code> prueba cada método con listas de registros.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tu inventario</strong><p>Con 6 / 6, ejecutas el programa y ves el resumen del hangar.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/06-inventario.zip' | relative_url }}">Descargar el proyecto (06-inventario.zip)</a></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 3 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-p1-1" data-grupo="l06-p1"><span>Descomprime <code>06-inventario.zip</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-p1-2" data-grupo="l06-p1"><span>Abre la carpeta <code>06-inventario</code> en tu IDE y abre <code>src/Hangar.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-p1-3" data-grupo="l06-p1"><span>Mira el <code>record Registro</code>: ya está hecho.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 22 min</span>

### Completa los TODO

Hazlos **de uno en uno** y comprueba después de cada uno.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-p2-1" data-grupo="l06-p2"><span><strong>TODO 1.</strong> <code>totalMatriz</code> con dos bucles. Nivel 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-p2-2" data-grupo="l06-p2"><span><strong>TODO 2.</strong> <code>sinRepetidos</code> con un <code>TreeSet</code>. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-p2-3" data-grupo="l06-p2"><span><strong>TODO 3.</strong> <code>puntosPorZona</code> con un <code>TreeMap</code>. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-p2-4" data-grupo="l06-p2"><span><strong>TODO 4.</strong> <code>eliminarBajos</code> con un <code>Iterator</code>. Nivel 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-p2-5" data-grupo="l06-p2"><span><strong>TODO 5.</strong> <code>top3</code> con un stream. Niveles 5 y 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-p2-6" data-grupo="l06-p2"><span><strong>TODO 6.</strong> <code>codigoValido</code> con una expresión regular. Nivel 7.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 5 min</span>

### Comprueba

```text
java comprobar/ComprobarInventario.java
```

Cuando todo esté bien, verás `PRUEBAS SUPERADAS: 6 / 6`.

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>Fíjate en el tipo que se pide: el TODO 3 debe devolver un <code>TreeMap</code> y el TODO 2, una lista ordenada. Con <code>ConcurrentModificationException</code>, repasa el nivel 2.</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Ejecuta el inventario

```text
java src/Hangar.java
```

Resultado esperado:

```text
Enemigos en el mapa: 6
Pilotos: [Astra, Nova, Rayo]
Por zona: {Luna=1980, Marte=2680}
Top 3: [Nova, Rayo, Cometa]
Quitados (menos de 500): 1 | quedan 4
AP-2027: true | ap-27: false
```

**Caso de fallo.** En `eliminarBajos`, cambia el `Iterator` por un `for-each` con `registros.remove(r)` y ejecuta con un mínimo de 1000. Copia la excepción y explícala (nivel 2).

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-entrega-1" data-grupo="l06-entrega"><span>Tu archivo <code>Hangar.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-entrega-2" data-grupo="l06-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-entrega-3" data-grupo="l06-entrega"><span>La salida del programa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-entrega-4" data-grupo="l06-entrega"><span>La excepción del caso de fallo y tu explicación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Matrices (RA6.a) | Pasa el TODO 1 | Funciona solo con filas del mismo tamaño | No pasa |
| Colecciones (RA6.b, c, e) | Pasan los TODO 2 y 3 | Pasa uno de los dos | No pasa ninguno |
| Iteradores (RA6.d) | Pasa el TODO 4 con `Iterator` | Funciona, pero sin `Iterator` | No pasa |
| Operaciones agregadas (RA6.j) | Pasa el TODO 5 con un stream | Funciona, pero con bucles | No pasa |
| Expresiones regulares (RA6.g) | Pasa el TODO 6 | Valida, pero acepta casos incorrectos | No pasa |

## Misión para casa · Exportar el hangar a XML
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">60 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Convierte el fichero `partidas.csv` en un documento XML y comprueba los datos leyendo el XML.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-casa-1" data-grupo="l06-casa"><span>Crea <code>partidas.csv</code> con la cabecera <code>piloto;zona;puntos</code> y tres partidas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-casa-2" data-grupo="l06-casa"><span>Crea <code>Exportar.java</code> con un <code>record Partida</code> y un método que lea el CSV, saltando la cabecera, y devuelva una <code>List&lt;Partida&gt;</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-casa-3" data-grupo="l06-casa"><span>Crea <code>partidas.xml</code> con DOM: un elemento <code>partida</code> por línea, con los atributos <code>piloto</code> y <code>zona</code> y los puntos como texto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-casa-4" data-grupo="l06-casa"><span>Lee el XML que has creado y suma los puntos de Marte. Con un stream sobre la lista, muestra el mejor piloto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-casa-5" data-grupo="l06-casa"><span>Añade Javadoc y completa el README.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado:

```text
Exportadas: 3
Puntos en Marte segun el XML: 2680
Mejor piloto: Nova
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Exportar el hangar a XML · ASTRO PÍXEL

## Cómo se ejecuta
(Comandos que has usado.)

## Ficheros
- partidas.csv: (qué contiene)
- partidas.xml: (pega aquí el XML generado)

## Pruebas
| Cambio en el CSV | Qué espero | Qué sale |
|---|---|---|
| El de ejemplo | 2680 en Marte | |
| Añado una partida en Marte con 100 | 2780 | |
```

</details>

**Entrega mínima:** `Exportar.java`, `partidas.csv`, `partidas.xml` generado y el README.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué colección usarías para guardar el récord de cada piloto y buscarlo por su nombre?

- A) List
- B) Set
- C) Map
- D) Deque

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** Un Map asocia cada clave (el nombre) con su valor (el récord) y busca por la clave.

</details>

### 2. ¿Qué pasa si borras elementos de una ArrayList dentro de un for-each que la recorre?

- A) Funciona siempre
- B) Puede lanzar ConcurrentModificationException
- C) No compila
- D) Borra todos los elementos

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** La lista detecta que ha cambiado mientras se recorría. Usa un Iterator con remove() o removeIf.

</details>

### 3. ¿Qué indica &lt;T extends Comparable&lt;T&gt;&gt; en un método genérico?

- A) Que T debe ser un número
- B) Que T debe poder compararse con compareTo
- C) Que T hereda de List
- D) Que el método devuelve un Comparable

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Es un límite: el método solo acepta tipos comparables porque necesita compareTo.

</details>

### 4. ¿Qué devuelve partidas.stream().filter(p -&gt; p.puntos() &gt; 5000).findFirst() si ninguna partida llega a 5000?

- A) null
- B) Un Optional vacío
- C) Lanza una excepción
- D) La primera partida

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** findFirst devuelve un Optional, que puede estar vacío. Se trata con orElse o isPresent.

</details>

### 5. ¿Qué textos encajan con matches("[A-Z]{2}-\\d{4}")?

- A) AP-2027
- B) ap-2027
- C) AP-27
- D) AP-2027X

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: A.** Hacen falta exactamente dos mayúsculas, un guion y cuatro cifras, y matches exige que encaje el texto entero.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Una **matriz** es un array de arrays (`mapa[fila][col]`); la clase **`Arrays`** muestra, ordena, busca y rellena.
2. `List` (orden, repetidos), `Set` (sin repetidos), `Map` (clave → valor) y `Deque` (cola o pila). Para borrar mientras recorres, **`Iterator`**.
3. Con **genéricos** (`Caja<T>`, `<T> T ultimo(...)`) el código sirve para cualquier tipo y el compilador comprueba los tipos.
4. Las **lambdas** (`p -> ...`) y referencias a métodos (`Piloto::puntos`) alimentan a `Comparator` y a los **streams**: `filter`, `map`, `sorted`, `toList`, `sum`, `groupingBy`. Un `Optional` puede estar vacío.
5. Las **expresiones regulares** validan y buscan texto. **XML** se trata con DOM, en el JDK; **JSON**, con librerías como Jackson.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#matriz">matriz</a><a href="{{ '/java/glosario/' | relative_url }}#arrays">Arrays</a><a href="{{ '/java/glosario/' | relative_url }}#lista">lista</a><a href="{{ '/java/glosario/' | relative_url }}#iterador">iterador</a><a href="{{ '/java/glosario/' | relative_url }}#coleccion">colección</a><a href="{{ '/java/glosario/' | relative_url }}#map">Map</a><a href="{{ '/java/glosario/' | relative_url }}#generico">genérico</a><a href="{{ '/java/glosario/' | relative_url }}#enum">enum</a><a href="{{ '/java/glosario/' | relative_url }}#lambda">lambda</a><a href="{{ '/java/glosario/' | relative_url }}#stream">stream</a><a href="{{ '/java/glosario/' | relative_url }}#operacion-agregada">operación agregada</a><a href="{{ '/java/glosario/' | relative_url }}#expresion-regular">expresión regular</a><a href="{{ '/java/glosario/' | relative_url }}#formato-de-intercambio">formato de intercambio</a><a href="{{ '/java/glosario/' | relative_url }}#dom">DOM</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 07:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-final-1" data-grupo="l06-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-final-2" data-grupo="l06-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-final-3" data-grupo="l06-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-final-4" data-grupo="l06-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Mapa del radar.** Coloca 5 enemigos al azar en una matriz de 8 × 8 con `Random` y muéstrala.
2. **Récords por piloto.** Lee `records.txt` de la lección 05 en un `Map<String, List<Integer>>` y muestra la mejor marca de cada piloto con streams.
3. **JSON de verdad.** Crea un proyecto Maven con Jackson y guarda el inventario del hangar en `hangar.json`.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Matrices y la clase Arrays | RA6.a, RA6.b | Ejercicios básicos y estándar |
| Nivel 2 · Listas: ArrayList e Iterator | RA6.c, RA6.d | Ejercicios básicos y estándar |
| Nivel 3 · Set, Map y Deque: elegir la colección | RA6.b, RA6.e | Ejercicios básicos y estándar |
| Nivel 4 · Clases y métodos genéricos | RA6.f | Ejercicios básicos y estándar |
| Nivel 5 · enum, lambdas y Comparator | RA6.b, RA6.e, RA6.j | Ejercicios básicos y estándar |
| Nivel 6 · Streams: operaciones agregadas | RA6.j | Ejercicios básicos y estándar |
| Nivel 7 · Expresiones regulares | RA6.g | Ejercicios básicos y estándar |
| Nivel 8 · Leer y modificar XML y JSON | RA6.h, RA6.i | Ejercicios básicos y estándar |
| Práctica guiada · Inventario del hangar | RA6.a, b, c, d, e, g, j | Comprobador 6/6, salida y caso de fallo explicado |
| Misión para casa · Exportar el hangar a XML | RA6.c, h, i, j | Código, CSV, XML generado y README |

La lección cubre los 10 CE del RA6 (3.ª evaluación, aunque puede empezarse en la 2.ª). Las clases genéricas (RA6.f) se practican en los ejercicios del nivel 4.
El ejemplo de JSON con Jackson no se ha podido ejecutar al preparar el material, porque no había conexión para descargar la librería. Se ha compilado con un sustituto mínimo de la API de Jackson. El ejemplo de XML usa solo clases del JDK y sí está ejecutado.
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion05/' | relative_url }}">← 05 · Entrada y salida</a><a href="{{ '/java/leccion07/' | relative_url }}">07 · Herencia e interfaces →</a></div>
