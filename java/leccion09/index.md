---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Persistencia y consultas avanzadas"
search_title: "Lección 09 - Persistencia y consultas avanzadas"
search_description: "Bases de datos orientadas a objetos, ObjectDB, JPA, entidades, persist, find, JPQL, actualizar, borrar, @Embeddable, relaciones y cascada con ASTRO PÍXEL."
description: "Bases de datos orientadas a objetos con ObjectDB y JPA: guardar, consultar, actualizar y relacionar objetos, con ASTRO PÍXEL."
permalink: /java/leccion09/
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
  <div class="cla-lesson-kicker">Lección 09 · Misión ASTRO PÍXEL</div>
  <h1 id="persistencia-y-consultas-avanzadas">Persistencia y consultas avanzadas</h1>
  <p class="cla-lesson-intro">Guarda el hangar de ASTRO PÍXEL tal como lo programas: objetos con sus relaciones. Aprenderás qué es una base de datos orientada a objetos, a instalar ObjectDB, a guardar, recuperar, actualizar y borrar objetos con JPA, y a guardar objetos compuestos y relacionados.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>5 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>8 niveles</strong><span>25–30 min cada uno</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>práctica guiada</span></div>
    <div class="cla-lesson-stat"><strong>60 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Explicar las características de las bases de datos orientadas a objetos e instalar ObjectDB.
2. Guardar, recuperar, actualizar y borrar objetos con JPA y consultas JPQL.
3. Guardar objetos estructurados y relacionados, y comprobar que persisten.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas haber terminado la <a href="{{ '/java/leccion08/' | relative_url }}">lección 08</a>: SQL, DAO y transacciones. Entregas la práctica guiada <em>Hangar de objetos</em> (obligatoria, en clase) y la misión para casa <em>Escuadrones en ObjectDB</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/09-mapa-mision.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/09-mapa-mision.svg' | relative_url }}" alt="Mapa de la lección 09: un camino con ocho niveles en orden, desde qué es una base de datos orientada a objetos hasta cerrar y reabrir para verificar, y al final la práctica Hangar de objetos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 09: un camino con ocho niveles en orden, desde qué es una base de datos orientada a objetos hasta cerrar y reabrir para verificar, y al final la práctica Hangar de objetos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Los niveles</strong><p>Ocho niveles en orden, de 25 a 30 minutos: de qué es una base orientada a objetos a reabrirla y comprobarla.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>La práctica final</strong><p>Al acabar llega la práctica Hangar de objetos: 35 minutos, obligatoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Cómo avanzar</strong><p>En cada nivel: un ejemplo, 3 ejercicios básicos, 2 estándar y un reto opcional. Marca las casillas para ver tu avance.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Avanza nivel a nivel; la práctica final junta todo lo aprendido.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la misión en clase, en partidas de 55 minutos. Si un día no da tiempo, sigue en la siguiente partida.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 1</span><strong>Objetos y gestor</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion09/68-bases-de-datos-orientadas-a-objetos/' | relative_url }}">Nivel 1</a><a class="cla-plan-chip" href="{{ '/java/leccion09/69-instalar-objectdb-y-crear-la-base/' | relative_url }}">Nivel 2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 2</span><strong>Guardar y recuperar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion09/70-guardar-objetos-con-persist/' | relative_url }}">Nivel 3</a><a class="cla-plan-chip" href="{{ '/java/leccion09/71-buscar-por-identidad-y-consulta/' | relative_url }}">Nivel 4</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 3</span><strong>Cambiar y componer</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion09/72-actualizar-revertir-y-borrar/' | relative_url }}">Nivel 5</a><a class="cla-plan-chip" href="{{ '/java/leccion09/73-tipos-estructurados-y-compuestos/' | relative_url }}">Nivel 6</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Partida 4</span><strong>Relacionar y verificar</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/java/leccion09/74-guardar-objetos-relacionados/' | relative_url }}">Nivel 7</a><a class="cla-plan-chip" href="{{ '/java/leccion09/75-cerrar-y-reabrir-para-verificar/' | relative_url }}">Nivel 8</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:54.5%"></span><span style="--w:45.5%"></span></div><small>30 + 25 = 55 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Partida 5</span><strong>Jefe final</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="#practica-guiada">Práctica guiada</a><a class="cla-plan-chip" href="#autoevaluacion">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:72.7%"></span><span style="--w:27.3%"></span></div><small>40 + 15 = 55 de 55 min</small></li>
</ol>

**Cómo trabajar cada nivel:** lee la idea en una frase y la infografía, ejecuta el ejemplo, haz los 3 ejercicios básicos y al menos 1 estándar, y marca las casillas de *Qué debes recordar*.

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/java/leccion09/68-bases-de-datos-orientadas-a-objetos/' | relative_url }}"><span aria-hidden="true">01</span><strong>Bases de datos orientadas a objetos</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion09/69-instalar-objectdb-y-crear-la-base/' | relative_url }}"><span aria-hidden="true">02</span><strong>Instalar ObjectDB y crear la base de datos</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion09/70-guardar-objetos-con-persist/' | relative_url }}"><span aria-hidden="true">03</span><strong>Guardar objetos: @Entity y persist</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion09/71-buscar-por-identidad-y-consulta/' | relative_url }}"><span aria-hidden="true">04</span><strong>Recuperar objetos: find y JPQL</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion09/72-actualizar-revertir-y-borrar/' | relative_url }}"><span aria-hidden="true">05</span><strong>Actualizar, borrar y revertir</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion09/73-tipos-estructurados-y-compuestos/' | relative_url }}"><span aria-hidden="true">06</span><strong>Tipos estructurados: @Embeddable y enum</strong><em>25 min · imprescindible</em></a>
  <a href="{{ '/java/leccion09/74-guardar-objetos-relacionados/' | relative_url }}"><span aria-hidden="true">07</span><strong>Objetos relacionados: @OneToMany y @ManyToOne</strong><em>30 min · imprescindible</em></a>
  <a href="{{ '/java/leccion09/75-cerrar-y-reabrir-para-verificar/' | relative_url }}"><span aria-hidden="true">08</span><strong>Cerrar, reabrir y verificar</strong><em>25 min · imprescindible</em></a>
  <a href="#practica-guiada"><span aria-hidden="true">→</span><strong>Práctica guiada · Hangar de objetos</strong><em>40 min · obligatoria</em></a>
</div>

## Práctica guiada · Hangar de objetos
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">40 min en clase</span><span class="cla-badge">Niveles 1 a 8</span></div>

Completa el DAO del hangar con ObjectDB: pilotos con sus partidas, consultas, cambios y borrados en cascada. Un comprobador crea una base de datos vacía y verifica cada método.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/09-practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/09-practica.svg' | relative_url }}" alt="Esquema de la práctica Hangar de objetos: completas los 6 TODO de HangarDao, el comprobador los prueba sobre una base de datos ObjectDB vacía y, con 6 de 6, ejecutas el cliente." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Hangar de objetos: completas los 6 TODO de HangarDao, el comprobador los prueba sobre una base de datos ObjectDB vacía y, con 6 de 6, ejecutas el cliente.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu DAO</strong><p>Completas los 6 métodos de <code>HangarDao</code>: guardar con cascada, buscar, consultar por zona, actualizar, borrar y sumar.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>mvn -q compile exec:java</code> crea una base de datos vacía y comprueba cada método.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tu cliente</strong><p>Con 6 / 6, ejecutas el cliente, que guarda un piloto con sus partidas y lo consulta.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Completa un TODO, comprueba y repite hasta llegar a 6 / 6.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/java/09-hangar-odb.zip' | relative_url }}">Descargar el proyecto (09-hangar-odb.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código de ObjectDB se ha compilado con JDK 21 contra un sustituto mínimo de la API Jakarta Persistence, pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar ObjectDB. Las salidas que se muestran son las que corresponden a la lógica del programa. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 1 · 5 min</span>

### Prepara el proyecto

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-p1-1" data-grupo="l09-p1"><span>Descomprime <code>09-hangar-odb.zip</code> y ábrelo en tu IDE como proyecto Maven.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-p1-2" data-grupo="l09-p1"><span>Lee <code>Piloto</code>, <code>Partida</code> y <code>Odb</code>: ya están hechos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-p1-3" data-grupo="l09-p1"><span>Ejecuta <code>mvn -q compile exec:java</code>: verás los 6 TODO como <code>(sin hacer)</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-p1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 2 · 25 min</span>

### Completa los TODO

Hazlos **de uno en uno** y comprueba después de cada uno.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-p2-1" data-grupo="l09-p2"><span><strong>TODO 1.</strong> <code>guardar</code> con <code>persist</code> en una transacción. Niveles 3 y 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-p2-2" data-grupo="l09-p2"><span><strong>TODO 2.</strong> <code>buscar</code> con JPQL y <code>Optional</code>. Niveles 4 y 8.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-p2-3" data-grupo="l09-p2"><span><strong>TODO 3.</strong> <code>pilotosDeZona</code> con <code>SELECT DISTINCT</code> y navegación. Nivel 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-p2-4" data-grupo="l09-p2"><span><strong>TODO 4.</strong> <code>actualizarVidas</code> sobre el objeto gestionado. Nivel 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-p2-5" data-grupo="l09-p2"><span><strong>TODO 5.</strong> <code>borrar</code> con <code>remove</code> y cascada. Niveles 5 y 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-p2-6" data-grupo="l09-p2"><span><strong>TODO 6.</strong> <code>totalPuntos</code> con <code>SUM</code> y el caso sin partidas. Nivel 4.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-p2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 3 · 5 min</span>

### Comprueba

```text
mvn -q compile exec:java
```

Cuando todo esté bien, verás `PRUEBAS SUPERADAS: 6 / 6`.

<div class="cla-note cla-note--warning"><strong>Si sale [FALLO]</strong><p>Lee el detalle entre paréntesis. Con <code>TransactionRequiredException</code>, te falta <code>begin()</code>; con <code>NoResultException</code>, usa <code>getResultList()</code> en lugar de <code>getSingleResult()</code>.</p></div>

</div>

<div class="cla-unit-block" markdown="1">
<span class="cla-unit-label">Paso 4 · 5 min</span>

### Ejecuta el cliente

```text
mvn -q compile exec:java -Dexec.mainClass=arcade.odb.MisionMarte
```

Resultado esperado:

```text
Guardado: Astra (4 vidas)
En Marte: [Astra]
Puntos de Astra: 1750
Tras actualizar: Astra (6 vidas)
```

**Caso de fallo.** En el cliente, llama a `dao.actualizarVidas("Astra", 12)`. Copia la excepción y explica dónde se valida (nivel 5).

</div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-entrega-1" data-grupo="l09-entrega"><span>Tu archivo <code>HangarDao.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-entrega-2" data-grupo="l09-entrega"><span>La salida <code>PRUEBAS SUPERADAS: 6 / 6</code> (captura o copia).</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-entrega-3" data-grupo="l09-entrega"><span>La salida del cliente.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-entrega-4" data-grupo="l09-entrega"><span>La excepción del caso de fallo y tu explicación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

### Cómo se evalúa

Cada criterio vale 2 puntos: 2 si está conseguido, 1 si está en proceso y 0 si todavía no.

| Criterio (CE) | Conseguido (2) | En proceso (1) | Todavía no (0) |
|---|---|---|---|
| Almacenar objetos (RA8.e, f) | Pasa el TODO 1 | Guarda el piloto, pero no sus partidas | No pasa |
| Recuperar objetos (RA8.d, g) | Pasan los TODO 2 y 6 | Pasa uno de los dos | No pasa ninguno |
| Actualizar y eliminar (RA8.g) | Pasan los TODO 4 y 5 | Pasa uno de los dos | No pasa ninguno |
| Objetos relacionados (RA8.h) | Pasa el TODO 3 navegando por la relación | Funciona, pero sin `DISTINCT` u orden | No pasa |
| Gestor y validación (RA8.c) | Explica la excepción del caso de fallo | La reproduce, pero no la explica | No la reproduce |

## Misión para casa · Escuadrones en ObjectDB
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">60 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Guarda los escuadrones de ASTRO PÍXEL, cada uno con su base (un objeto embebido) y sus naves (una relación uno a muchos), y consúltalos con JPQL.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-casa-1" data-grupo="l09-casa"><span>Crea la entidad <code>Escuadron</code> con un nombre, unas <code>Coordenadas</code> embebidas y una lista de <code>Nave</code> con <code>@OneToMany</code> y cascada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-casa-2" data-grupo="l09-casa"><span>Crea la entidad <code>Nave</code> (modelo y potencia) con <code>@ManyToOne</code> hacia su escuadrón.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-casa-3" data-grupo="l09-casa"><span>Guarda dos escuadrones con sus naves en una transacción.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-casa-4" data-grupo="l09-casa"><span>Consulta con JPQL el número de naves, la potencia total de un escuadrón y los escuadrones que tienen cazas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-casa-5" data-grupo="l09-casa"><span>Disuelve un escuadrón con <code>remove</code> y comprueba que sus naves desaparecen. Completa el README.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

Resultado esperado:

```text
Naves guardadas: 3
Potencia de Alfa: 110
Escuadrones con cazas: [Alfa, Beta]
Naves tras disolver Beta: 2
```

<details markdown="1">
<summary>Plantilla del README</summary>

```markdown
# Escuadrones en ObjectDB · ASTRO PÍXEL

## Cómo se ejecuta
(Comandos que has usado.)

## Modelo
- Escuadron: (atributos y relaciones)
- Nave: (atributos y relaciones)
- Coordenadas: (por qué es @Embeddable)

## Consultas JPQL
| Qué consulto | JPQL | Resultado |
|---|---|---|
| Número de naves | SELECT COUNT(n) FROM Nave n | |
```

</details>

**Entrega mínima:** el proyecto con las tres clases, el programa de prueba y el README.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué ventaja principal tiene una base de datos orientada a objetos?

- A) Es más rápida siempre
- B) Guarda los objetos con sus relaciones sin convertirlos en tablas
- C) No necesita transacciones
- D) Usa SQL estándar

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** Evita el desajuste objeto-relacional: no hay que traducir objetos a filas y claves.

</details>

### 2. ¿Qué necesita una clase para que ObjectDB guarde sus objetos?

- A) Implementar Serializable
- B) @Entity, un @Id y un constructor sin parámetros
- C) Una tabla creada antes
- D) Heredar de Object

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** JPA reconoce las entidades por @Entity, las identifica por @Id y usa el constructor vacío para crear los objetos al leerlos.

</details>

### 3. Lees un piloto gestionado y le cambias las vidas dentro de una transacción. ¿Qué falta para guardarlo?

- A) Un UPDATE
- B) Llamar a persist otra vez
- C) Solo hacer commit
- D) Borrarlo y crearlo de nuevo

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: C.** Los objetos gestionados se sincronizan solos con la base de datos al hacer commit.

</details>

### 4. ¿Cómo se escribe en JPQL «las partidas del piloto Rayo»?

- A) SELECT * FROM partida WHERE piloto = 'Rayo'
- B) SELECT pa FROM Partida pa WHERE pa.piloto.nombre = 'Rayo'
- C) SELECT pa FROM partida JOIN piloto
- D) FIND Partida WHERE Rayo

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** JPQL usa la clase (Partida) y navega por la relación (pa.piloto.nombre), sin JOIN explícito.

</details>

### 5. Borras un piloto con remove y su lista de partidas tiene cascade = ALL. ¿Qué pasa con sus partidas?

- A) Quedan sin piloto
- B) Se borran también
- C) Da un error
- D) Se pasan a otro piloto

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: B.** La cascada aplica a los objetos relacionados la misma operación que al objeto principal.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Una base de datos **orientada a objetos** guarda los objetos con sus relaciones: no hay tablas ni traducción. ObjectDB usa la API estándar **JPA**.
2. Instalar ObjectDB es añadir su repositorio y su dependencia; la base de datos (`.odb`) se **crea al abrirla**. `EntityManagerFactory` → `EntityManager`, y cierra los dos.
3. Una **entidad** lleva `@Entity`, `@Id` y un constructor vacío. Se guarda con `persist` dentro de una transacción (`begin`, `commit`, `rollback`).
4. Se recupera con `find` (por id) o con **JPQL** (clases y atributos, parámetros `:nombre`). Para actualizar, cambia el objeto gestionado; para borrar, `remove`.
5. `@Embeddable` guarda objetos compuestos dentro de otros; `@OneToMany` y `@ManyToOne`, con **cascada**, guardan objetos relacionados. Cierra y reabre para comprobar la **persistencia**.

</div>

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo del juego. Estas son las palabras clave de la lección:</p>
    <div class="cla-glosario-chips"><a href="{{ '/java/glosario/' | relative_url }}#base-de-datos-orientada-a-objetos">base de datos orientada a objetos</a><a href="{{ '/java/glosario/' | relative_url }}#jpa">JPA</a><a href="{{ '/java/glosario/' | relative_url }}#entitymanagerfactory">EntityManagerFactory</a><a href="{{ '/java/glosario/' | relative_url }}#entitymanager">EntityManager</a><a href="{{ '/java/glosario/' | relative_url }}#entidad">entidad</a><a href="{{ '/java/glosario/' | relative_url }}#jpql">JPQL</a><a href="{{ '/java/glosario/' | relative_url }}#entidad-gestionada">entidad gestionada</a><a href="{{ '/java/glosario/' | relative_url }}#embeddable">@Embeddable</a><a href="{{ '/java/glosario/' | relative_url }}#relacion">relación</a><a href="{{ '/java/glosario/' | relative_url }}#persistencia">persistencia</a></div>
    <a class="cla-glosario-boton" href="{{ '/java/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

**Para terminar la ruta:**

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-final-1" data-grupo="l09-final"><span>He completado los 8 niveles.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-final-2" data-grupo="l09-final"><span>He terminado la práctica guiada con 6 de 6 pruebas superadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-final-3" data-grupo="l09-final"><span>He entregado la misión para casa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-final-4" data-grupo="l09-final"><span>He hecho la autoevaluación.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-final" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. **Explorer.** Abre `hangar.odb` con el Explorer de ObjectDB y ejecuta allí tus consultas JPQL.
2. **Del CSV al objeto.** Importa las partidas de un CSV (lección 05) y guárdalas como objetos relacionados con sus pilotos.
3. **Comparativa.** Implementa la misma interfaz `PilotoDao` con JDBC (lección 08) y con JPA, y usa una u otra sin cambiar el programa.

</details>

## Para el profesorado
{: #para-el-profesorado }

<details markdown="1">
<summary>Criterios de evaluación de la programación que cubre la lección</summary>

| Parte | Criterios | Evidencia |
|---|---|---|
| Nivel 1 · Bases de datos orientadas a objetos | RA8.a, RA8.b | Ejercicios básicos y estándar |
| Nivel 2 · Instalar ObjectDB y crear la base de datos | RA8.c, RA8.e | Ejercicios básicos y estándar |
| Nivel 3 · Guardar objetos: @Entity y persist | RA8.e, RA8.f | Ejercicios básicos y estándar |
| Nivel 4 · Recuperar objetos: find y JPQL | RA8.d, RA8.g | Ejercicios básicos y estándar |
| Nivel 5 · Actualizar, borrar y revertir | RA8.g | Ejercicios básicos y estándar |
| Nivel 6 · Tipos estructurados: @Embeddable y enum | RA8.h | Ejercicios básicos y estándar |
| Nivel 7 · Objetos relacionados: @OneToMany y @ManyToOne | RA8.h | Ejercicios básicos y estándar |
| Nivel 8 · Cerrar, reabrir y verificar | RA8.d, RA8.f, RA8.g | Ejercicios básicos y estándar |
| Práctica guiada · Hangar de objetos | RA8.c, d, e, f, g, h | Comprobador 6/6, salida del cliente y caso de fallo explicado |
| Misión para casa · Escuadrones en ObjectDB | RA8.e, f, g, h | Proyecto con entidades, consultas JPQL y README |

La lección cubre los 8 CE del RA8 (3.ª evaluación). RA8.a y RA8.b se trabajan en el nivel 1 y en la comparativa del nivel 8; RA8.g (recuperar, actualizar y eliminar) y RA8.h (tipos estructurados y relacionados), que el análisis de la ruta original señalaba como ausentes, tienen ahora niveles propios.
El código de ObjectDB se ha compilado con JDK 21 contra un sustituto mínimo de la API Jakarta Persistence, pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar ObjectDB. Las salidas que se muestran son las que corresponden a la lógica del programa. Pruébalo en el aula con el proyecto Maven del nivel 2.
Las soluciones de la práctica y de la misión están en la carpeta `docente/`, que no debe publicarse.

</details>

<div class="cla-lesson-nav"><a href="{{ '/java/leccion08/' | relative_url }}">← 08 · Persistencia en Base de Datos</a><a href="{{ '/java/' | relative_url }}">Volver a la ruta Java →</a></div>
