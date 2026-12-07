---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "La tabla y los scripts SQL"
search_title: "Spring · Nivel 09.3.1 · La tabla y los scripts SQL"
search_description: "Al arrancar con el perfil jdbc, Spring ejecuta jdbc-esquema.sql (crea la tabla) y jdbc-datos.sql (tres juegos) sobre el archivo data/juegos.sqlite3."
permalink: /spring/leccion09/03-jdbc/01-la-tabla-y-los-scripts-sql/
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

# La tabla y los scripts SQL

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 4</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.3 · JDBC</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el esquema de `juegos_jdbc`.
- Saber cuándo se ejecutan los scripts.
- Configurar la conexión a SQLite.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 09.1 terminada (no hace falta haber hecho los ficheros).

<div class="cla-note"><strong>En una frase</strong><p>Al arrancar con el perfil <code>jdbc</code>, Spring ejecuta <strong><code>jdbc-esquema.sql</code></strong> (crea la tabla) y <strong><code>jdbc-datos.sql</code></strong> (tres juegos) sobre el archivo <code>data/juegos.sqlite3</code>.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>En la <a href="{{ '/java/leccion08/' | relative_url }}">lección 08 de la ruta Java</a> creaste tablas en SQLite con JDBC.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de jdbc-esquema.sql. En el centro, qué pasa en tres pasos: 1, Esquema: Una tabla, una columna por dato; 2, Datos: Tres juegos que no se repiten; 3, Arranque: Spring ejecuta los dos scripts. A la derecha, qué comprobar: Primer arranque con jdbc → Se crea data/juegos.sqlite3 con tres…; Segundo arranque → Siguen tres filas: INSERT OR IGNORE no repite. Debajo: la tabla existe antes de la primera petición." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de jdbc-esquema.sql. En el centro, qué pasa en tres pasos: 1, Esquema: Una tabla, una columna por dato; 2, Datos: Tres juegos que no se repiten; 3, Arranque: Spring ejecuta los dos scripts. A la derecha, qué comprobar: Primer arranque con jdbc → Se crea data/juegos.sqlite3 con tres…; Segundo arranque → Siguen tres filas: INSERT OR IGNORE no repite. Debajo: la tabla existe antes de la primera petición.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>CREATE TABLE IF NOT EXISTS</code>: la segunda vez no falla: la tabla ya está.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Una tabla, una columna por dato. Tres juegos que no se repiten. Spring ejecuta los dos scripts.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Primer arranque con <code>jdbc</code>: se crea <code>data/juegos.sqlite3</code> con tres filas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la tabla existe antes de la primera petición.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/resources/sql/jdbc-esquema.sql**

```sql
CREATE TABLE IF NOT EXISTS juegos_jdbc (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo         TEXT    NOT NULL,
    genero         TEXT    NOT NULL,
    precio         NUMERIC NOT NULL CHECK (precio >= 0),
    desarrolladora TEXT    NOT NULL
);
```

**src/main/resources/sql/jdbc-datos.sql**

```sql
INSERT OR IGNORE INTO juegos_jdbc (id, titulo, genero, precio, desarrolladora) VALUES
    (1, 'Rally Nebulosa', 'Carreras', 14.99, 'Estudio Píxel'),
    (2, 'Castillo de Bits', 'Aventura', 9.99, 'Lumen Games'),
    (3, 'Órbita Cero', 'Estrategia', 19.99, 'Estudio Píxel');
```

**src/main/resources/application-jdbc.properties**

```properties
# Perfil jdbc: crea la tabla juegos_jdbc y carga tres juegos de ejemplo
spring.sql.init.mode=always
spring.sql.init.schema-locations=classpath:sql/jdbc-esquema.sql
spring.sql.init.data-locations=classpath:sql/jdbc-datos.sql
```

Arranca con el perfil `jdbc` y, si tienes `sqlite3`, mira la tabla:

```sh
sqlite3 data/juegos.sqlite3 "SELECT * FROM juegos_jdbc;"
```

### Línea a línea

1. `CREATE TABLE IF NOT EXISTS`: la segunda vez no falla: la tabla ya está.
2. `INSERT OR IGNORE`: no duplica los tres juegos en cada arranque.
3. `CHECK (precio >= 0)`: la base de datos también protege la regla.
4. `spring.sql.init.mode=always`: ejecuta los scripts aunque no sea una base de datos en memoria.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>no such table: juegos_jdbc</code></pre><p>Los scripts no se han ejecutado.</p><p><strong>Solución:</strong> Revisa <code>spring.sql.init.mode=always</code> y el perfil activo.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>database is locked</code></pre><p>Otro programa tiene abierto el archivo.</p><p><strong>Solución:</strong> Cierra <code>sqlite3</code> o el visor de la base de datos.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Primer arranque con `jdbc`

<details markdown="1">
<summary>Ver respuesta</summary>

Se crea `data/juegos.sqlite3` con tres filas

</details>

**2.** Segundo arranque

<details markdown="1">
<summary>Ver respuesta</summary>

Siguen tres filas: `INSERT OR IGNORE` no repite

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué script crea la tabla?

<details markdown="1">
<summary>Ver solución</summary>

`jdbc-esquema.sql`.

</details>

**B2.** ¿Por qué `INSERT OR IGNORE`?

<details markdown="1">
<summary>Ver solución</summary>

Para no repetir los datos en cada arranque.

</details>

### Estándar

**E1.** ¿Qué hace SQLite con `INSERT … precio = -1`?

<details markdown="1">
<summary>Ver solución</summary>

Lo rechaza por el `CHECK (precio >= 0)`.

</details>

### Reto (opcional)

Añade un cuarto juego a `jdbc-datos.sql`, borra `data/juegos.sqlite3` y arranca. ¿Qué id recibe el siguiente POST?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-3-1-1" data-grupo="spring-09-3-1"><span>Sé leer el esquema.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-1-2" data-grupo="spring-09-3-1"><span>Sé cuándo se ejecutan los scripts.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-1-3" data-grupo="spring-09-3-1"><span>Sé dónde está la base de datos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-1-4" data-grupo="spring-09-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-1-5" data-grupo="spring-09-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/03-jdbc/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/03-jdbc/02-consultar-con-jdbcclient/' | relative_url }}">09.3.2 · Consultar con <code>JdbcClient</code> →</a>
</div>
