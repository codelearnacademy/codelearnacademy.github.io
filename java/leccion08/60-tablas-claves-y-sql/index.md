---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Tablas, claves y SQL"
search_title: "Lección 08 · Tablas, claves y SQL"
search_description: "Una base de datos relacional guarda los datos en tablas con filas y columnas. Cada fila se identifica por su clave primaria, y una clave ajena une una tabla con otra. Con SQL se crean las tablas y se guardan, consultan, cambian y borran los datos."
permalink: /java/leccion08/60-tablas-claves-y-sql/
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

# Tablas, claves y SQL

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Reconocer las tablas, las claves primarias y ajenas y las restricciones de una base de datos relacional.
- Leer y escribir SQL básico: `CREATE TABLE`, `INSERT` y `SELECT` con `JOIN`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Saber qué es una tabla de datos. Si lo has visto en el módulo de Bases de Datos, mejor.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#base-de-datos-relacional">base de datos relacional</a> guarda los datos en tablas con filas y columnas. Cada fila se identifica por su <a href="{{ '/java/glosario/' | relative_url }}#clave-primaria">clave primaria</a>, y una <a href="{{ '/java/glosario/' | relative_url }}#clave-ajena">clave ajena</a> une una tabla con otra. Con <a href="{{ '/java/glosario/' | relative_url }}#sql">SQL</a> se crean las tablas y se guardan, consultan, cambian y borran los datos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/60.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/60.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el script SQL con las dos tablas. En el centro, la tabla piloto con id, nombre y vidas, y la tabla partida con id, piloto_id, puntos y zona; flechas unen cada piloto_id con el id de su piloto; un candado CHECK impide 12 vidas. A la derecha, el resultado de la consulta." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el script SQL con las dos tablas. En el centro, la tabla piloto con id, nombre y vidas, y la tabla partida con id, piloto_id, puntos y zona; flechas unen cada piloto_id con el id de su piloto; un candado CHECK impide 12 vidas. A la derecha, el resultado de la consulta.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un script SQL crea dos tablas, <code>piloto</code> y <code>partida</code>, inserta datos y hace una consulta que une las dos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada fila de <code>partida</code> apunta a un piloto con <code>piloto_id</code>. Las restricciones impiden datos no válidos, como 12 vidas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las tres partidas de 900 puntos o más, con el nombre del piloto, de mayor a menor.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una base de datos relacional guarda los datos en tablas unidas por claves.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**hangar.sql**

```sql
-- Base de datos del hangar de ASTRO PIXEL
CREATE TABLE piloto (
    id     INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT    NOT NULL UNIQUE,
    vidas  INTEGER NOT NULL CHECK (vidas BETWEEN 1 AND 9)
);

CREATE TABLE partida (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    piloto_id INTEGER NOT NULL REFERENCES piloto(id),
    puntos    INTEGER NOT NULL CHECK (puntos >= 0),
    zona      TEXT    NOT NULL
);

INSERT INTO piloto (nombre, vidas) VALUES ('Rayo', 3), ('Nova', 5), ('Cometa', 2);
INSERT INTO partida (piloto_id, puntos, zona) VALUES (1, 1250, 'Marte'), (2, 1430, 'Marte'), (3, 980, 'Luna'), (1, 700, 'Luna');

SELECT p.nombre, pa.puntos, pa.zona
FROM partida pa
JOIN piloto p ON p.id = pa.piloto_id
WHERE pa.puntos >= 900
ORDER BY pa.puntos DESC;
```

Ejecuta el script con **DB Browser for SQLite** (*Nueva base de datos → Ejecutar SQL*) o con el programa `sqlite3`: `sqlite3 arcade.db < hangar.sql`.

**Resultado esperado**

```text
Nova|1430|Marte
Rayo|1250|Marte
Cometa|980|Luna
```

Es el formato de `sqlite3`, con las columnas separadas por `|`. En DB Browser aparece como una tabla. Este resultado se ha comprobado ejecutando el script en SQLite.

### Línea a línea

1. `id INTEGER PRIMARY KEY AUTOINCREMENT` es la **clave primaria**: identifica cada fila y la base de datos la numera sola.
2. `NOT NULL` obliga a dar un valor; `UNIQUE` impide repetir nombres; `CHECK (vidas BETWEEN 1 AND 9)` limita las vidas.
3. `piloto_id INTEGER NOT NULL REFERENCES piloto(id)` es una **clave ajena**: cada partida pertenece a un piloto que existe.
4. `INSERT INTO ... VALUES (...)` añade filas. Rayo recibe el id 1, Nova el 2 y Cometa el 3.
5. `JOIN piloto p ON p.id = pa.piloto_id` une cada partida con su piloto para mostrar el nombre en lugar del número.
6. `WHERE` filtra las filas y `ORDER BY ... DESC` las ordena de mayor a menor.

### Las cuatro operaciones con datos (CRUD)

| Operación | SQL | Ejemplo |
|---|---|---|
| Crear (*Create*) | `INSERT` | `INSERT INTO piloto (nombre, vidas) VALUES ('Astra', 4);` |
| Leer (*Read*) | `SELECT` | `SELECT nombre FROM piloto WHERE vidas > 2;` |
| Actualizar (*Update*) | `UPDATE` | `UPDATE piloto SET vidas = 4 WHERE nombre = 'Cometa';` |
| Borrar (*Delete*) | `DELETE` | `DELETE FROM partida WHERE puntos < 800;` |

Las vas a usar desde Java en los niveles 3, 4 y 5.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un dato que incumple una restricción</strong><pre><code>INSERT INTO piloto (nombre, vidas) VALUES ('Astra', 12);</code></pre><p>Resultado:</p><pre><code>CHECK constraint failed: vidas BETWEEN 1 AND 9</code></pre><p><strong>Solución:</strong> La base de datos protege sus datos: 12 vidas no están entre 1 y 9. Con un nombre repetido sale <code>UNIQUE constraint failed: piloto.nombre</code>, y con un piloto que no existe, <code>FOREIGN KEY constraint failed</code>.</p></div>

**Compruébalo.** ¿Qué devuelve `SELECT nombre FROM piloto WHERE vidas >= 3 ORDER BY nombre;`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`Nova` y `Rayo`**: Cometa tiene 2 vidas.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para consultar los pilotos con más de 2 vidas.

```sql
SELECT nombre, vidas FROM piloto ___ vidas > 2;
```

<details markdown="1">
<summary>Ver solución</summary>

```sql
SELECT nombre, vidas FROM piloto WHERE vidas > 2;
```

</details>

**B2.** ¿Qué columna de `partida` es la clave ajena?

<details markdown="1">
<summary>Ver solución</summary>

**`piloto_id`**, que apunta a `piloto(id)`.

</details>

**B3.** Escribe el `INSERT` de una partida de Nova en Europa con 600 puntos.

<details markdown="1">
<summary>Ver solución</summary>

```sql
INSERT INTO partida (piloto_id, puntos, zona) VALUES (2, 600, 'Europa');
```

</details>

### Estándar

**E1.** Escribe una consulta que muestre, para cada zona, el número de partidas y la suma de puntos, ordenada por zona. Pista: `GROUP BY zona`.

Resultado esperado:

```text
Luna|2|1680
Marte|2|2680
```

**E2.** Escribe una consulta con `JOIN` que muestre el total de puntos de cada piloto, de mayor a menor.

Resultado esperado:

```text
Rayo|1950
Nova|1430
Cometa|980
```

> Los resultados son los de los datos del script, comprobados en SQLite.

### Reto (opcional)

Añade una tabla `nave` (id, nombre, modelo) y una columna `nave_id` en `piloto` que apunte a ella. Escribe un `SELECT` con dos `JOIN` que muestre partida, piloto y nave.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n1-1" data-grupo="l08-n1"><span>Sé qué son la clave primaria y la clave ajena.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n1-2" data-grupo="l08-n1"><span>Sé escribir <code>CREATE TABLE</code>, <code>INSERT</code> y <code>SELECT</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n1-3" data-grupo="l08-n1"><span>Sé unir tablas con <code>JOIN</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n1-4" data-grupo="l08-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion08/61-conectar-java-con-sqlite/' | relative_url }}">Conectar Java con SQLite →</a>
</div>
