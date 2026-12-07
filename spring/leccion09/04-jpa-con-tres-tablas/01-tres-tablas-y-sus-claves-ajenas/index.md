---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Tres tablas y sus claves ajenas"
search_title: "Spring · Nivel 09.4.1 · Tres tablas y sus claves ajenas"
search_description: "La desarrolladora y las reseñas tienen su propia tabla; las claves ajenas desarrolladora_id y juego_id las unen."
permalink: /spring/leccion09/04-jpa-con-tres-tablas/01-tres-tablas-y-sus-claves-ajenas/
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

# Tres tablas y sus claves ajenas

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 4</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.4 · JPA con tres tablas</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el esquema de las tres tablas.
- Identificar las dos relaciones 1 a N.
- Explicar `ON DELETE CASCADE`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 09.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>La desarrolladora y las reseñas tienen <strong>su propia tabla</strong>; las <strong>claves ajenas</strong> <code>desarrolladora_id</code> y <code>juego_id</code> las unen.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>En la <a href="{{ '/java/leccion09/' | relative_url }}">lección 09 de la ruta Java</a> guardaste objetos con JPA y ObjectDB. Aquí la base de datos es relacional (SQLite) y Spring Data escribe por ti las consultas habituales.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-4-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-4-1.svg' | relative_url }}" alt="Diagrama de tres tablas. desarrolladoras tiene id y nombre único. juegos tiene id, titulo, genero, precio y la clave ajena desarrolladora_id. resenas tiene id, la clave ajena juego_id, autor, puntuación de 1 a 5 y comentario. Una desarrolladora tiene muchos juegos y un juego tiene muchas reseñas. Debajo: juegos.desarrolladora_id se mapea con @ManyToOne; resenas.juego_id, con @OneToMany y borrado en cascada; el nombre de la desarrolladora se guarda una sola vez." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Diagrama de tres tablas. desarrolladoras tiene id y nombre único. juegos tiene id, titulo, genero, precio y la clave ajena desarrolladora_id. resenas tiene id, la clave ajena juego_id, autor, puntuación de 1 a 5 y comentario. Una desarrolladora tiene muchos juegos y un juego tiene muchas reseñas. Debajo: juegos.desarrolladora_id se mapea con @ManyToOne; resenas.juego_id, con @OneToMany y borrado en cascada; el nombre de la desarrolladora se guarda una sola vez.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tres tablas en lugar de una</strong><p>La desarrolladora y las reseñas tienen su propia tabla. El nombre del estudio ya no se repite en cada juego.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Las claves ajenas unen las tablas</strong><p><code>juegos.desarrolladora_id</code> apunta a una desarrolladora; <code>resenas.juego_id</code>, a un juego.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>JPA las convierte en objetos</strong><p>Con <code>@ManyToOne</code> y <code>@OneToMany</code>, <code>JuegoEntity</code> tiene una <code>DesarrolladoraEntity</code> y una lista de <code>ResenaEntity</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> cada tabla es una entidad y cada clave ajena es una relación entre entidades.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/resources/sql/jpa-esquema.sql**

```sql
CREATE TABLE IF NOT EXISTS desarrolladoras (
    id     INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT    NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS juegos (
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo            TEXT    NOT NULL,
    genero            TEXT    NOT NULL,
    precio            NUMERIC NOT NULL CHECK (precio >= 0),
    desarrolladora_id INTEGER NOT NULL REFERENCES desarrolladoras (id)
);

CREATE TABLE IF NOT EXISTS resenas (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    juego_id   INTEGER NOT NULL REFERENCES juegos (id) ON DELETE CASCADE,
    autor      TEXT    NOT NULL,
    puntuacion INTEGER NOT NULL CHECK (puntuacion BETWEEN 1 AND 5),
    comentario TEXT
);
```

**src/main/resources/sql/jpa-datos.sql**

```sql
INSERT OR IGNORE INTO desarrolladoras (id, nombre) VALUES
    (1, 'Estudio Píxel'),
    (2, 'Lumen Games');

INSERT OR IGNORE INTO juegos (id, titulo, genero, precio, desarrolladora_id) VALUES
    (1, 'Rally Nebulosa', 'Carreras', 14.99, 1),
    (2, 'Castillo de Bits', 'Aventura', 9.99, 2),
    (3, 'Órbita Cero', 'Estrategia', 19.99, 1);

INSERT OR IGNORE INTO resenas (id, juego_id, autor, puntuacion, comentario) VALUES
    (1, 1, 'Ana', 5, 'Muy rápido y divertido'),
    (2, 3, 'Leo', 4, 'Hay que pensar cada turno');
```

Arranca con el perfil `jpa` y cuenta las filas:

```sh
sqlite3 data/juegos.sqlite3 "SELECT COUNT(*) FROM desarrolladoras;"
```

### Línea a línea

1. `REFERENCES desarrolladoras (id)`: clave ajena: SQLite rechaza un `desarrolladora_id` que no exista (con `PRAGMA foreign_keys=ON`).
2. `ON DELETE CASCADE`: si se borra un juego, la base de datos borra sus reseñas.
3. `nombre TEXT NOT NULL UNIQUE`: una desarrolladora no puede aparecer dos veces.
4. `PRAGMA foreign_keys=ON`: en `application.properties`: sin él, SQLite no comprueba las claves ajenas.

<details markdown="1">
<summary>Más detalle</summary>

**¿Por qué las tablas las crea un script y no Hibernate?** Con SQLite, que Hibernate cree las tablas y sus claves ajenas no es fiable. Por eso `spring.jpa.hibernate.ddl-auto=none` y las tablas salen de `jpa-esquema.sql`, igual que en JDBC.

</details>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>FOREIGN KEY constraint failed</code></pre><p>Un juego apunta a una desarrolladora que no existe.</p><p><strong>Solución:</strong> Inserta antes la desarrolladora.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Las claves ajenas no se comprueban</strong><p>Falta <code>PRAGMA foreign_keys=ON</code>.</p><p><strong>Solución:</strong> Revisa <code>spring.datasource.hikari.connection-init-sql</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Filas en `desarrolladoras`

<details markdown="1">
<summary>Ver respuesta</summary>

`2`: «Estudio Píxel» está una vez aunque tenga dos juegos

</details>

**2.** Filas en `resenas`

<details markdown="1">
<summary>Ver respuesta</summary>

`2`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué columna une un juego con su desarrolladora?

<details markdown="1">
<summary>Ver solución</summary>

`juegos.desarrolladora_id`.

</details>

**B2.** ¿Qué pasa con las reseñas al borrar un juego?

<details markdown="1">
<summary>Ver solución</summary>

Se borran: `ON DELETE CASCADE`.

</details>

### Estándar

**E1.** ¿Cuántas desarrolladoras, juegos y reseñas carga `jpa-datos.sql`?

<details markdown="1">
<summary>Ver solución</summary>

2 desarrolladoras, 3 juegos y 2 reseñas.

</details>

### Reto (opcional)

Si una desarrolladora tuviera que mostrar la lista de sus juegos, ¿qué relación añadirías en `DesarrolladoraEntity` y con qué `mappedBy`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-4-1-1" data-grupo="spring-09-4-1"><span>Sé leer el esquema.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-1-2" data-grupo="spring-09-4-1"><span>Sé qué une cada clave ajena.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-1-3" data-grupo="spring-09-4-1"><span>Sé qué hace <code>ON DELETE CASCADE</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-1-4" data-grupo="spring-09-4-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-1-5" data-grupo="spring-09-4-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-4-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/02-entidades-y-relaciones/' | relative_url }}">09.4.2 · Entidades y relaciones →</a>
</div>
