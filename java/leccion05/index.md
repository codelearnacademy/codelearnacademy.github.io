---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Entrada y salida"
search_title: "Lección 05 - Entrada y salida"
search_description: "printf, Path, Files, BufferedReader, ficheros binarios, RandomAccessFile, serialización, JavaFX, Scene Builder y eventos con ASTRO PÍXEL."
description: "Consola con formato, ficheros de texto y binarios, serialización e interfaces JavaFX con ASTRO PÍXEL."
permalink: /java/leccion05/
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
  <div class="cla-lesson-kicker">Lección 05 · Misión ASTRO PÍXEL</div>
  <h1 id="entrada-y-salida">Entrada y salida</h1>
  <p class="cla-lesson-intro">Haz que ASTRO PÍXEL recuerde: récords, partidas guardadas y naves del hangar. Aprenderás a mostrar datos con formato, guardarlos en ficheros de texto y binarios, acceder directamente a un registro, guardar objetos enteros y crear tus primeras ventanas.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>35 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>60 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Mostrar información con formato en la consola.
2. Guardar y recuperar datos en ficheros de texto y binarios, con acceso secuencial y aleatorio, y serializar objetos.
3. Crear interfaces gráficas sencillas con JavaFX y Scene Builder, y programar sus eventos.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion04/' | relative_url }}">lección 04</a>: clases, objetos, <code>toString</code> y herencia simple. Entregas la práctica guiada <em>Tabla de récords</em> (obligatoria, en clase) y la misión para casa <em>Ventana de récords</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/05-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/05-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 05: un camino con ocho niveles en orden, desde printf hasta los eventos de JavaFX, y al final la práctica Tabla de récords." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 05: un camino con ocho niveles en orden, desde printf hasta los eventos de JavaFX, y al final la práctica Tabla de récords.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos: consola, ficheros de texto y binarios, objetos y ventanas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Tabla de récords: 40 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Consola y texto</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion05/36-consola-con-formato/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion05/37-ficheros-con-path-y-files/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Línea a línea y binario</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion05/38-leer-y-escribir-linea-a-linea/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion05/39-ficheros-binarios/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Saltos y objetos</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion05/40-acceso-aleatorio/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion05/41-serializar-objetos/' | relative_url }}">Nivel 6</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Ventanas</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion05/42-crear-una-ventana-javafx/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion05/43-controladores-de-eventos/' | relative_url }}">Nivel 8 · inicio</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion05/43-controladores-de-eventos/' | relative_url }}">Nivel 8 · fin</a><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:9.1%"></span><span style="--w:63.6%"></span><span style="--w:27.3%"></span></div><small>5 + 35 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion05/36-consola-con-formato/' | relative_url }}"><span aria-hidden="true">01</span><strong>La consola con formato: printf</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion05/37-ficheros-con-path-y-files/' | relative_url }}"><span aria-hidden="true">02</span><strong>Ficheros de texto con Path y Files</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion05/38-leer-y-escribir-linea-a-linea/' | relative_url }}"><span aria-hidden="true">03</span><strong>Leer y escribir línea a línea</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion05/39-ficheros-binarios/' | relative_url }}"><span aria-hidden="true">04</span><strong>Ficheros binarios</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion05/40-acceso-aleatorio/' | relative_url }}"><span aria-hidden="true">05</span><strong>Acceso aleatorio con RandomAccessFile</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion05/41-serializar-objetos/' | relative_url }}"><span aria-hidden="true">06</span><strong>Guardar objetos: serialización</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion05/42-crear-una-ventana-javafx/' | relative_url }}"><span aria-hidden="true">07</span><strong>Crear una ventana con JavaFX y Scene Builder</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion05/43-controladores-de-eventos/' | relative_url }}"><span aria-hidden="true">08</span><strong>Controladores de eventos</strong><em>30 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Tabla de récords</strong><em>35 min · obligatoria</em></a>
</div>

## Práctica guiada · Tabla de récords
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">35 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Guarda los récords de ASTRO PÍXEL en un fichero de texto y las puntuaciones en un fichero binario. Un comprobador prueba cada método con ficheros temporales.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/05-practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/05-practica.svg' | relative_url }}" alt="Esquema de la práctica Tabla de récords: completas los 6 TODO de Records.java, el comprobador los prueba con ficheros temporales y, con 6 de 6, el programa crea records.txt y puntos.dat." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Tabla de récords: completas los 6 TODO de Records.java, el comprobador los prueba con ficheros temporales y, con 6 de 6, el programa crea records.txt y puntos.dat.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu programa</strong><p>Completas los 6 métodos de <code>src/Records.java</code>: formato, texto línea a línea y binario.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>java comprobar/ComprobarRecords.java</code> prueba cada método con ficheros temporales.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tus ficheros</strong><p>Con 6 / 6, ejecutas el programa y se crean <code>records.txt</code> y <code>puntos.dat</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/05-records.zip' | relative_url }}">Descargar el proyecto (05-records.zip)</a></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 3 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-p1-1" data-grupo="l05-p1"><span>Descomprime <code>05-records.zip</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-p1-2" data-grupo="l05-p1"><span>Abre la carpeta <code>05-records</code> en tu IDE y abre <code>src/Records.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-p1-3" data-grupo="l05-p1"><span>Abre una terminal en esa carpeta.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 22 min</span>

### Completa los TODO

Hazlos **de uno en uno** y comprueba después de cada uno.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-p2-1" data-grupo="l05-p2"><span><strong>TODO 1.</strong> <code>formatear</code> con <code>String.format</code>. Nivel 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-p2-2" data-grupo="l05-p2"><span><strong>TODO 2.</strong> <code>anadir</code> con <code>Files.writeString</code> y <code>APPEND</code>. Nivel 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-p2-3" data-grupo="l05-p2"><span><strong>TODO 3.</strong> <code>contar</code> con <code>Files.exists</code> y <code>Files.readAllLines</code>. Nivel 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-p2-4" data-grupo="l05-p2"><span><strong>TODO 4.</strong> <code>mejor</code> con <code>BufferedReader</code> y <code>split</code>. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-p2-5" data-grupo="l05-p2"><span><strong>TODO 5.</strong> <code>guardarBinario</code> con <code>DataOutputStream</code>. Nivel 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-p2-6" data-grupo="l05-p2"><span><strong>TODO 6.</strong> <code>leerBinario</code> con <code>DataInputStream</code>. Nivel 4.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 5 min</span>

### Comprueba

```text
java comprobar/ComprobarRecords.java
```

Cuando todo esté bien, verás `PRUEBAS SUPERADAS: 6 / 6`.

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>El nombre de la excepción entre paréntesis te da la pista: <code>NoSuchFileException</code> si el fichero no se ha creado, <code>EOFException</code> si lees más de lo que escribiste.</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Ejecuta y mira los ficheros

```text
java src/Records.java
```

Resultado esperado:

```text
Records guardados: 3
Mejor: Nova     001430
Leidos del binario: 3 (16 bytes)
```

Abre `records.txt` con el editor. Intenta abrir `puntos.dat`: ¿por qué no se lee?

**Caso de fallo.** En `leerBinario`, lee un número más de los que hay. Copia la excepción y explica por qué aparece (nivel 4).

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-entrega-1" data-grupo="l05-entrega"><span>Tu archivo <code>Records.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-entrega-2" data-grupo="l05-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-entrega-3" data-grupo="l05-entrega"><span>La salida del programa y el contenido de <code>records.txt</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-entrega-4" data-grupo="l05-entrega"><span>La excepción del caso de fallo y tu explicación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Formato de la información (RA5.b) | Pasa el TODO 1 | Formatea, pero sin el ancho o las cifras pedidas | No formatea |
| Ficheros de texto (RA5.d) | Pasan los TODO 2 y 3 | Pasa uno de los dos | No pasa ninguno |
| Acceso secuencial (RA5.e) | Pasa el TODO 4 con `BufferedReader` | Funciona, pero lee todo de golpe | No pasa |
| Ficheros binarios (RA5.c, e) | Pasan los TODO 5 y 6 | Pasa uno de los dos | No pasa ninguno |
| Excepciones de E/S | Explica la excepción del caso de fallo | La reproduce, pero no la explica | No la reproduce |

## Misión para casa · Ventana de récords
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">60 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Crea una ventana JavaFX para apuntar récords: el piloto escribe su nombre y sus puntos y, al pulsar el botón, se añaden a `records.txt`.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-casa-1" data-grupo="l05-casa"><span>Crea el proyecto JavaFX del nivel 7 y la clase <code>arcade.fx.VentanaRecords</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-casa-2" data-grupo="l05-casa"><span>Coloca en un <code>VBox</code> una etiqueta, dos <code>TextField</code> (piloto y puntos), un botón y una etiqueta para los mensajes.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-casa-3" data-grupo="l05-casa"><span>Al pulsar el botón, valida: nombre no vacío y puntos numéricos no negativos. Cada error muestra un mensaje en la ventana.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-casa-4" data-grupo="l05-casa"><span>Si los datos son válidos, añade <code>nombre;puntos</code> a <code>records.txt</code> y muestra cuántos récords hay.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-casa-5" data-grupo="l05-casa"><span>Añade Javadoc y completa el README con capturas de un caso correcto y de dos errores.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Ventana de récords · ASTRO PÍXEL

## Cómo se ejecuta
(Comandos que has usado.)

## Pruebas
| Piloto | Puntos | Qué espero | Qué sale |
|---|---|---|---|
| Rayo | 1250 | Guardado. Records: 1 | |
| (vacío) | 5 | Escribe el nombre del piloto | |
| Nova | mucho | Los puntos deben ser un numero | |
```

</details>

**Entrega mínima:** el proyecto, el README con las capturas y el fichero `records.txt` generado.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué muestra printf("%05d", 42)?

- A) 42
- B) 00042
- C) 42000
- D)    42

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** El 0 rellena con ceros hasta 5 cifras. Sin el 0, %5d rellenaría con espacios.

</details>

### 2. Ejecutas dos veces un programa que hace Files.writeString(f, "Rayo\n"). ¿Cuántas líneas tiene f?

- A) 1
- B) 2
- C) 0
- D) Da un error

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: A.** writeString sobrescribe el fichero. Para añadir hay que usar StandardOpenOption.APPEND.

</details>

### 3. ¿Por qué conviene abrir los ficheros dentro de un try-with-resources?

- A) Para que vaya más rápido
- B) Para que se cierren aunque haya un error
- C) Para no tener que capturar IOException
- D) Porque si no, no compila

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** try-with-resources cierra el fichero al salir del bloque, pase lo que pase. Si no se cierra, lo escrito puede no llegar al disco.

</details>

### 4. Cada registro de un RandomAccessFile ocupa 4 bytes. ¿Dónde empieza el registro 5?

- A) Byte 5
- B) Byte 16
- C) Byte 20
- D) Byte 24

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** 5 × 4 = 20; el primer registro es el 0.

</details>

### 5. En una vista FXML, ¿qué une un botón con el método crearNave del controlador?

- A) fx:id="crearNave"
- B) onAction="#crearNave"
- C) @FXML crearNave
- D) setOnAction en el FXML

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** onAction indica el método que atiende el clic; fx:id conecta un control con un campo del controlador.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. `printf` y `String.format` usan huecos: `%d` enteros, `%.2f` decimales, `%-8s` textos alineados y `%n` salto de línea. Los decimales siguen el idioma del equipo.
2. `Path` representa rutas y `Files` lee y escribe. Las operaciones de E/S lanzan `IOException`, que es **comprobada**.
3. Abre los ficheros con **try-with-resources**. `BufferedReader` lee línea a línea (secuencial) y `split` parte cada línea.
4. En **binario**, los datos se leen en el mismo orden en que se escribieron. `RandomAccessFile` y `seek` permiten el **acceso aleatorio**. Una clase `Serializable` se guarda entera con `ObjectOutputStream`.
5. En **JavaFX**: `Stage` → `Scene` → contenedor → controles. Scene Builder crea el **FXML** y el **controlador** atiende los eventos con métodos `@FXML`.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#flujo">flujo</a><a href="{{ '/java/glosario/' | relative_url }}#especificador-de-formato">formato</a><a href="{{ '/java/glosario/' | relative_url }}#fichero">fichero</a><a href="{{ '/java/glosario/' | relative_url }}#path">Path</a><a href="{{ '/java/glosario/' | relative_url }}#acceso-secuencial">acceso secuencial</a><a href="{{ '/java/glosario/' | relative_url }}#fichero-binario">fichero binario</a><a href="{{ '/java/glosario/' | relative_url }}#acceso-aleatorio">acceso aleatorio</a><a href="{{ '/java/glosario/' | relative_url }}#serializar">serializar</a><a href="{{ '/java/glosario/' | relative_url }}#interfaz-grafica">interfaz gráfica</a><a href="{{ '/java/glosario/' | relative_url }}#fxml">FXML</a><a href="{{ '/java/glosario/' | relative_url }}#evento">evento</a><a href="{{ '/java/glosario/' | relative_url }}#controlador-de-eventos">controlador de eventos</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 06:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-final-1" data-grupo="l05-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-final-2" data-grupo="l05-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-final-3" data-grupo="l05-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-final-4" data-grupo="l05-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Partida completa.** Guarda en un único fichero binario el nombre, las vidas, los puntos y el nivel de 3 pilotos, y recupera solo el segundo con `RandomAccessFile`.
2. **Copia de seguridad.** Copia `records.txt` a `records.bak` con `Files.copy` antes de escribir.
3. **Ventana completa.** Une el hangar y la ventana de récords: crea una nave y guarda su récord desde la misma ventana.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · La consola con formato: printf | RA5.a, RA5.b | Ejercicios básicos y estándar |
| Nivel 2 · Ficheros de texto con Path y Files | RA5.c, RA5.d | Ejercicios básicos y estándar |
| Nivel 3 · Leer y escribir línea a línea | RA5.d, RA5.e | Ejercicios básicos y estándar |
| Nivel 4 · Ficheros binarios | RA5.c, RA5.e | Ejercicios básicos y estándar |
| Nivel 5 · Acceso aleatorio con RandomAccessFile | RA5.e | Ejercicios básicos y estándar |
| Nivel 6 · Guardar objetos: serialización | RA5.c, RA5.e | Ejercicios básicos y estándar |
| Nivel 7 · Crear una ventana con JavaFX y Scene Builder | RA5.f, RA5.h | Ejercicios básicos y estándar |
| Nivel 8 · Controladores de eventos | RA5.g, RA5.h | Ejercicios básicos y estándar |
| Práctica guiada · Tabla de récords | RA5.b, c, d, e | Comprobador 6/6, salida, fichero y caso de fallo explicado |
| Misión para casa · Ventana de récords | RA5.d, f, g, h | Proyecto JavaFX, README con capturas y fichero generado |

La lección cubre los 8 CE del RA5 (2.ª evaluación). La consola (RA5.a) se introdujo con `Scanner` en la lección 02. CSV, JSON y XML pasan a la lección 06 (RA6.h, i).
El código JavaFX no se ha podido ejecutar al preparar el material, porque no había conexión para descargar JavaFX. Se ha compilado con un sustituto mínimo de la API de JavaFX 21, y la lógica de los controladores se ha probado con él. Pruébalo en el aula con el proyecto Maven del nivel 7 (`mvn javafx:run`).
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion04/' | relative_url }}">← 04 · Organización de clases</a><a href="{{ '/java/leccion06/' | relative_url }}">06 · Colecciones y tipos avanzados →</a></div>
