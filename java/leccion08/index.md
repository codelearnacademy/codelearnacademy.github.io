---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Persistencia en Base de Datos"
search_title: "Lección 08 - Persistencia en Base de Datos"
search_description: "Bases de datos relacionales, SQL, JDBC, SQLite, PreparedStatement, ResultSet, UPDATE, DELETE, inyección SQL, restricciones, DAO y transacciones con ASTRO PÍXEL."
description: "SQL, JDBC y SQLite: guardar, consultar, modificar y borrar con integridad y transacciones, con ASTRO PÍXEL."
permalink: /java/leccion08/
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
  <div class="cla-lesson-kicker">Lección 08 · Misión ASTRO PÍXEL</div>
  <h1 id="persistencia-en-base-de-datos">Persistencia en Base de Datos</h1>
  <p class="cla-lesson-intro">Guarda los pilotos y las partidas de ASTRO PÍXEL en una base de datos SQLite. Aprenderás SQL básico, a conectar Java con JDBC, a guardar, consultar, modificar y borrar datos de forma segura, a organizar el acceso con un DAO y a mantener los datos consistentes con transacciones.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>35 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>60 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Reconocer tablas, claves y restricciones, y conectar Java con una base de datos relacional mediante JDBC.
2. Guardar, consultar, modificar y borrar información con `PreparedStatement` y `ResultSet`, sin inyección SQL.
3. Organizar el acceso a datos con un DAO y mantener la integridad con restricciones y transacciones.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion07/' | relative_url }}">lección 07</a>: interfaces y composición, y los records de la lección 06. Entregas la práctica guiada <em>Base de datos del hangar</em> (obligatoria, en clase) y la misión para casa <em>Consola del hangar</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/08-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/08-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 08: un camino con ocho niveles en orden, desde las tablas y el SQL hasta las transacciones, y al final la práctica Base de datos del hangar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 08: un camino con ocho niveles en orden, desde las tablas y el SQL hasta las transacciones, y al final la práctica Base de datos del hangar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos: del SQL a las transacciones.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Base de datos del hangar: 35 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>SQL y conexión</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion08/60-tablas-claves-y-sql/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion08/61-conectar-java-con-sqlite/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Guardar y consultar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion08/62-insertar-con-preparedstatement/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion08/63-consultar-con-resultset/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Cambiar y proteger</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion08/64-modificar-y-borrar/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion08/65-inyeccion-sql-y-restricciones/' | relative_url }}">Nivel 6</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Organizar y asegurar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion08/66-encapsular-el-acceso-en-un-dao/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion08/67-confirmar-y-revertir-transacciones/' | relative_url }}">Nivel 8 · inicio</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion08/67-confirmar-y-revertir-transacciones/' | relative_url }}">Nivel 8 · fin</a><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:9.1%"></span><span style="--w:63.6%"></span><span style="--w:27.3%"></span></div><small>5 + 35 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion08/60-tablas-claves-y-sql/' | relative_url }}"><span aria-hidden="true">01</span><strong>Tablas, claves y SQL</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion08/61-conectar-java-con-sqlite/' | relative_url }}"><span aria-hidden="true">02</span><strong>Conectar Java con SQLite</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion08/62-insertar-con-preparedstatement/' | relative_url }}"><span aria-hidden="true">03</span><strong>Guardar datos con PreparedStatement</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion08/63-consultar-con-resultset/' | relative_url }}"><span aria-hidden="true">04</span><strong>Consultar y mostrar datos: ResultSet</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion08/64-modificar-y-borrar/' | relative_url }}"><span aria-hidden="true">05</span><strong>Modificar y borrar datos</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion08/65-inyeccion-sql-y-restricciones/' | relative_url }}"><span aria-hidden="true">06</span><strong>Inyección SQL e integridad</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion08/66-encapsular-el-acceso-en-un-dao/' | relative_url }}"><span aria-hidden="true">07</span><strong>Encapsular el acceso en un DAO</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion08/67-confirmar-y-revertir-transacciones/' | relative_url }}"><span aria-hidden="true">08</span><strong>Transacciones: commit y rollback</strong><em>30 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Base de datos del hangar</strong><em>35 min · obligatoria</em></a>
</div>

## Práctica guiada · Base de datos del hangar
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">35 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Completa el DAO de las partidas del hangar. Un comprobador prepara una base de datos de prueba y verifica cada método.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/08-practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/08-practica.svg' | relative_url }}" alt="Esquema de la práctica Base de datos del hangar: completas los 6 TODO de JdbcPartidaDao, el comprobador los prueba sobre una base de datos de prueba y, con 6 de 6, ejecutas el cliente." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Base de datos del hangar: completas los 6 TODO de JdbcPartidaDao, el comprobador los prueba sobre una base de datos de prueba y, con 6 de 6, ejecutas el cliente.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu DAO</strong><p>Completas los 6 métodos de <code>JdbcPartidaDao</code>: insertar, buscar, listar, actualizar, borrar y sumar con <code>JOIN</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>mvn -q compile exec:java</code> reinicia una base de datos de prueba y comprueba cada método.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tu cliente</strong><p>Con 6 / 6, ejecutas el cliente, que usa el DAO para mostrar y cambiar partidas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/08-hangar-bd.zip' | relative_url }}">Descargar el proyecto (08-hangar-bd.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código Java de esta lección se ha compilado con JDK 21 (las clases de JDBC están en el JDK), pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar el driver de SQLite. Las sentencias SQL y los resultados que se muestran se han comprobado ejecutando el mismo SQL en SQLite. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 3 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-p1-1" data-grupo="l08-p1"><span>Descomprime <code>08-hangar-bd.zip</code> y ábrelo en tu IDE como proyecto Maven.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-p1-2" data-grupo="l08-p1"><span>Abre <code>JdbcPartidaDao.java</code>. Lee <code>Partida</code>, <code>PartidaDao</code> y <code>Bd</code>: ya están hechos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-p1-3" data-grupo="l08-p1"><span>Ejecuta <code>mvn -q compile exec:java</code>: verás los 6 TODO como <code>(sin hacer)</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 22 min</span>

### Completa los TODO

Hazlos **de uno en uno** y comprueba después de cada uno.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-p2-1" data-grupo="l08-p2"><span><strong>TODO 1.</strong> <code>guardar</code> con <code>PreparedStatement</code> y <code>getGeneratedKeys</code>. Nivel 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-p2-2" data-grupo="l08-p2"><span><strong>TODO 2.</strong> <code>buscar</code> devuelve un <code>Optional</code>. Niveles 4 y 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-p2-3" data-grupo="l08-p2"><span><strong>TODO 3.</strong> <code>listarPorZona</code> con <code>ORDER BY puntos DESC</code>. Nivel 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-p2-4" data-grupo="l08-p2"><span><strong>TODO 4.</strong> <code>actualizarPuntos</code> comprueba las filas afectadas. Nivel 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-p2-5" data-grupo="l08-p2"><span><strong>TODO 5.</strong> <code>borrar</code> comprueba las filas afectadas. Nivel 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-p2-6" data-grupo="l08-p2"><span><strong>TODO 6.</strong> <code>totalDePiloto</code> con <code>JOIN</code> y <code>COALESCE(SUM(...), 0)</code>. Niveles 1 y 4.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 5 min</span>

### Comprueba

```text
mvn -q compile exec:java
```

Cuando todo esté bien, verás `PRUEBAS SUPERADAS: 6 / 6`.

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>Lee el detalle entre paréntesis: es el tipo y el mensaje de la excepción. Si es una <code>SQLException</code>, copia tu SQL en DB Browser for SQLite y pruébalo allí con <code>arcade.db</code>.</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Ejecuta el cliente

```text
mvn -q compile exec:java -Dexec.mainClass=arcade.bd.MisionMarte
```

Resultado esperado:

```text
Marte:
  partida 2: 1430
  partida 1: 1250
  partida 5: 1100
Total de Rayo: 1950
Total de Rayo tras borrar su peor partida: 1250
```

**Caso de fallo.** En `guardar`, usa un `piloto_id` que no existe (99). Copia la excepción y explica qué restricción la provoca (nivel 6).

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-entrega-1" data-grupo="l08-entrega"><span>Tu archivo <code>JdbcPartidaDao.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-entrega-2" data-grupo="l08-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-entrega-3" data-grupo="l08-entrega"><span>La salida del cliente.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-entrega-4" data-grupo="l08-entrega"><span>La excepción del caso de fallo y tu explicación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Conexión y almacenamiento (RA9.b, c) | Pasa el TODO 1 | Inserta, pero no devuelve el id | No pasa |
| Recuperar y mostrar (RA9.d, f) | Pasan los TODO 2 y 3 | Pasa uno de los dos | No pasa ninguno |
| Modificar y borrar (RA9.e) | Pasan los TODO 4 y 5 | Pasa uno de los dos | No pasa ninguno |
| Consultas con relaciones (RA9.a, d) | Pasa el TODO 6 | Suma, pero falla sin partidas | No pasa |
| Integridad (RA9.g) | Explica la restricción del caso de fallo | La reproduce, pero no la explica | No la reproduce |

## Misión para casa · Consola del hangar
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">60 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Crea una aplicación de consola para gestionar los pilotos del hangar guardados en la base de datos: listar, dar de alta, cambiar vidas y dar de baja.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-casa-1" data-grupo="l08-casa"><span>En el proyecto del nivel 2, añade <code>Piloto</code>, <code>PilotoDao</code> y <code>JdbcPilotoDao</code> del nivel 7, con el método <code>cambiarVidas</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-casa-2" data-grupo="l08-casa"><span>Crea <code>ConsolaHangar</code> con un menú en bucle (<code>do-while</code> y <code>switch</code>): 1 Listar, 2 Alta, 3 Cambiar vidas, 4 Baja y 0 Salir.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-casa-3" data-grupo="l08-casa"><span>Lee los datos con <code>Scanner</code> y trata los errores: texto en lugar de número y datos que la base de datos rechaza.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-casa-4" data-grupo="l08-casa"><span>Muestra la lista de pilotos alineada con <code>printf</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-casa-5" data-grupo="l08-casa"><span>Añade Javadoc y completa el README con una sesión de prueba.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado:

```text
1. Listar  2. Alta  3. Cambiar vidas  4. Baja  0. Salir
2
Nombre: Astra
Vidas: 4
Guardado con id 1
1. Listar  2. Alta  3. Cambiar vidas  4. Baja  0. Salir
1
  1  Astra      4 vidas
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Consola del hangar · ASTRO PÍXEL

## Cómo se ejecuta
(Comandos que has usado.)

## Sesión de prueba
| Acción | Datos | Qué espero | Qué sale |
|---|---|---|---|
| Alta | Astra, 4 | Guardado con id 1 | |
| Alta | Astra, 5 | Rechazado: nombre repetido | |
| Alta | Vega, 12 | Rechazado: vidas fuera de rango | |
| Baja | Astra | Borrado | |
```

</details>

**Entrega mínima:** el código, el README con la sesión de prueba y el fichero `arcade.db`.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué columna une cada partida con su piloto?

- A) partida.id
- B) partida.piloto_id, una clave ajena
- C) piloto.nombre
- D) partida.zona

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** La clave ajena piloto_id guarda el id del piloto; la restricción REFERENCES impide que apunte a un piloto que no existe.

</details>

### 2. ¿Qué método de JDBC se usa para ejecutar un SELECT?

- A) executeUpdate
- B) executeQuery
- C) execute
- D) next

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** executeQuery devuelve un ResultSet. executeUpdate se usa para INSERT, UPDATE y DELETE y devuelve las filas afectadas.

</details>

### 3. ¿Por qué no hay que montar el SQL concatenando lo que escribe el usuario?

- A) Porque es más lento
- B) Porque permite la inyección SQL
- C) Porque no compila
- D) Porque SQLite no lo admite

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Un texto malicioso puede cambiar la consulta. Con PreparedStatement, el dato es siempre un valor.

</details>

### 4. Un UPDATE no encuentra ninguna fila con su WHERE. ¿Qué pasa?

- A) Lanza SQLException
- B) executeUpdate devuelve 0
- C) Actualiza todas las filas
- D) Crea la fila

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** No es un error: simplemente no había filas que cambiar. Por eso hay que comprobar el número devuelto.

</details>

### 5. En una transferencia de vidas, el segundo UPDATE falla. ¿Qué hay que hacer?

- A) commit
- B) rollback, para deshacer también el primero
- C) Repetir solo el segundo
- D) Nada

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** La transacción es todo o nada: rollback deshace el primer cambio y los datos quedan consistentes.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Una base de datos relacional guarda **tablas** unidas por **claves** (primaria y ajena), con **restricciones** que protegen los datos. CRUD: `INSERT`, `SELECT`, `UPDATE`, `DELETE`.
2. **JDBC** conecta Java con la base de datos a través del **driver**: `DriverManager.getConnection("jdbc:sqlite:arcade.db")`, siempre con try-with-resources.
3. Para los datos, **`PreparedStatement`** con `?`: evita la inyección SQL. `executeUpdate` devuelve las filas afectadas; `executeQuery`, un **`ResultSet`** que se recorre con `next()`.
4. Un **DAO** reúne el SQL de cada tabla y devuelve objetos (y `Optional` en las búsquedas).
5. Una **transacción** (`setAutoCommit(false)`, `commit`, `rollback`) hace varios cambios como uno solo: todo o nada.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#base-de-datos-relacional">base de datos relacional</a><a href="{{ '/java/glosario/' | relative_url }}#clave-primaria">clave primaria</a><a href="{{ '/java/glosario/' | relative_url }}#clave-ajena">clave ajena</a><a href="{{ '/java/glosario/' | relative_url }}#sql">SQL</a><a href="{{ '/java/glosario/' | relative_url }}#jdbc">JDBC</a><a href="{{ '/java/glosario/' | relative_url }}#driver">driver</a><a href="{{ '/java/glosario/' | relative_url }}#preparedstatement">PreparedStatement</a><a href="{{ '/java/glosario/' | relative_url }}#resultset">ResultSet</a><a href="{{ '/java/glosario/' | relative_url }}#inyeccion-sql">inyección SQL</a><a href="{{ '/java/glosario/' | relative_url }}#restriccion">restricción</a><a href="{{ '/java/glosario/' | relative_url }}#dao">DAO</a><a href="{{ '/java/glosario/' | relative_url }}#transaccion">transacción</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Antes de la lección 09:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-final-1" data-grupo="l08-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-final-2" data-grupo="l08-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-final-3" data-grupo="l08-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-final-4" data-grupo="l08-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Ranking.** Añade al DAO una consulta con `GROUP BY` que devuelva el ranking de pilotos por puntos totales.
2. **Ventana de datos.** Muestra la lista de pilotos en una ventana JavaFX (lección 05) con un botón para refrescarla.
3. **Copia de seguridad.** Exporta todas las partidas a un CSV (lección 05) y vuelve a importarlas en una transacción.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Tablas, claves y SQL | RA9.a | Ejercicios básicos y estándar |
| Nivel 2 · Conectar Java con SQLite | RA9.a, RA9.b | Ejercicios básicos y estándar |
| Nivel 3 · Guardar datos con PreparedStatement | RA9.c | Ejercicios básicos y estándar |
| Nivel 4 · Consultar y mostrar datos: ResultSet | RA9.d, RA9.f | Ejercicios básicos y estándar |
| Nivel 5 · Modificar y borrar datos | RA9.e | Ejercicios básicos y estándar |
| Nivel 6 · Inyección SQL e integridad | RA9.c, RA9.g | Ejercicios básicos y estándar |
| Nivel 7 · Encapsular el acceso en un DAO | RA9.f, RA9.g | Ejercicios básicos y estándar |
| Nivel 8 · Transacciones: commit y rollback | RA9.g | Ejercicios básicos y estándar |
| Práctica guiada · Base de datos del hangar | RA9.a, b, c, d, e, f, g | Comprobador 6/6, salida del cliente y caso de fallo explicado |
| Misión para casa · Consola del hangar | RA9.c, d, e, f, g | Aplicación de consola, README con la sesión de prueba y la base de datos |

La lección cubre los 7 CE del RA9 (3.ª evaluación). La persistencia con objetos y JPA pasa a la lección 09 (RA8).
El código Java de esta lección se ha compilado con JDK 21 (las clases de JDBC están en el JDK), pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar el driver de SQLite. Las sentencias SQL y los resultados que se muestran se han comprobado ejecutando el mismo SQL en SQLite. Pruébalo en el aula con el proyecto Maven del nivel 2.
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion07/' | relative_url }}">← 07 · Herencia e interfaces</a><a href="{{ '/java/leccion09/' | relative_url }}">09 · Persistencia y consultas avanzadas →</a></div>
