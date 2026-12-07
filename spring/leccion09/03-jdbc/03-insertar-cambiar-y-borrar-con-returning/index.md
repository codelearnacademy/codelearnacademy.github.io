---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Insertar, cambiar y borrar con `RETURNING`"
search_title: "Spring · Nivel 09.3.3 · Insertar, cambiar y borrar con `RETURNING`"
search_description: "Con JDBC escribes el SQL; JdbcClient lo ejecuta y un mapper static convierte cada fila en un Juego."
permalink: /spring/leccion09/03-jdbc/03-insertar-cambiar-y-borrar-con-returning/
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

# Insertar, cambiar y borrar con `RETURNING`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 4</span><span class="cla-badge">50 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.3 · JDBC</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Completar `JuegoJdbcMapper` y `JuegoJdbcRepository` (TODO 13 a 15).
- Usar parámetros `?` y `RETURNING` con `JdbcClient`.
- Comparar cómo asigna los id SQLite y cómo los asigna un fichero.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.1.3 terminado (no hace falta haber hecho los ficheros).

<div class="cla-note"><strong>En una frase</strong><p>Con JDBC <strong>escribes el SQL</strong>; <code>JdbcClient</code> lo ejecuta y un mapper static convierte cada fila en un <code>Juego</code>.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>En la <a href="{{ '/java/leccion08/' | relative_url }}">lección 08 de la ruta Java</a> usaste JDBC con SQLite y <code>PreparedStatement</code>. <code>JdbcClient</code> hace lo mismo con menos código: no abres ni cierras conexiones.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-3-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-3-3.svg' | relative_url }}" alt="La tabla juegos_jdbc del archivo data/juegos.sqlite3 tiene las columnas id, titulo, genero, precio y desarrolladora, con tres filas de ejemplo. El id lo genera SQLite y nunca se repite. La sentencia INSERT con parámetros y RETURNING devuelve la fila creada, que JuegoJdbcMapper::desdeFila convierte en un Juego. Debajo, la cadena de JdbcClient: sql, params, query y single, y el aviso de que los parámetros evitan la inyección SQL." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>La tabla juegos_jdbc del archivo data/juegos.sqlite3 tiene las columnas id, titulo, genero, precio y desarrolladora, con tres filas de ejemplo. El id lo genera SQLite y nunca se repite. La sentencia INSERT con parámetros y RETURNING devuelve la fila creada, que JuegoJdbcMapper::desdeFila convierte en un Juego. Debajo, la cadena de JdbcClient: sql, params, query y single, y el aviso de que los parámetros evitan la inyección SQL.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Una tabla, una fila por juego</strong><p><code>juegos_jdbc</code> tiene una columna por dato. La desarrolladora es un texto en cada fila, igual que en el CSV.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Tú escribes el SQL</strong><p><code>JdbcClient</code> envía tu SQL con <code>?</code> y Spring abre y cierra la conexión por ti.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>El mapper convierte filas</strong><p><code>JuegoJdbcMapper::desdeFila</code> lee cada columna por su nombre y crea un <code>Juego</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> JDBC es SQL a mano; <code>JdbcClient</code> quita el trabajo repetitivo de conexiones y <code>PreparedStatement</code>.</p>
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

**…/juegos/persistencia/jdbc/JuegoJdbcMapper.java**

```java
/** Traduce una fila de la tabla juegos_jdbc a un Juego. Se usa como RowMapper: JuegoJdbcMapper::desdeFila */
public final class JuegoJdbcMapper {

    private JuegoJdbcMapper() {
    }

    public static Juego desdeFila(ResultSet fila, int numeroFila) throws SQLException {
        return new Juego(
                fila.getLong("id"),
                fila.getString("titulo"),
                fila.getString("genero"),
                fila.getBigDecimal("precio"),
                fila.getString("desarrolladora"));
    }
}
```

**…/juegos/persistencia/jdbc/JuegoJdbcRepository.java**

```java
@Override
public Juego create(Juego juego) {
    return jdbc.sql("INSERT INTO juegos_jdbc (titulo, genero, precio, desarrolladora) "
                    + "VALUES (?, ?, ?, ?) RETURNING " + COLUMNAS)
            .params(juego.getTitulo(), juego.getGenero(), juego.getPrecio(), juego.getDesarrolladora())
            .query(JuegoJdbcMapper::desdeFila)
            .single();
}

@Override
public boolean update(Juego juego) {
    int filas = jdbc.sql("UPDATE juegos_jdbc SET titulo = ?, genero = ?, precio = ?, desarrolladora = ? WHERE id = ?")
            .params(juego.getTitulo(), juego.getGenero(), juego.getPrecio(), juego.getDesarrolladora(), juego.getId())
            .update();
    return filas > 0;
}

@Override
public boolean delete(Long id) {
    return jdbc.sql("DELETE FROM juegos_jdbc WHERE id = ?").param(id).update() > 0;
}
```

Completa los TODO 13 a 15 y arranca con el perfil `jdbc` (crea la tabla y carga tres juegos):

```sh
mvn test -Dtest=ComprobarJdbc
mvn spring-boot:run -Dspring-boot.run.profiles=jdbc
```

### Línea a línea

1. `INTEGER PRIMARY KEY AUTOINCREMENT`: SQLite genera el id y **no reutiliza** los de filas borradas.
2. `desdeFila(ResultSet fila, int numeroFila)`: tiene la forma de un `RowMapper`, así que se puede pasar como `JuegoJdbcMapper::desdeFila`.
3. `.params(...)`: cada `?` recibe un valor en orden. Nunca concatenes datos del usuario en el texto SQL.
4. `RETURNING id, titulo, …`: el `INSERT` devuelve la fila creada, con su id, en la misma sentencia.
5. `.update()`: devuelve cuántas filas ha cambiado: si es 0, no existía ese id.

<details markdown="1">
<summary>Más detalle</summary>

**Sobre el precio.** SQLite no tiene un tipo decimal exacto: guarda `14.99` como número decimal aproximado (`REAL`). Para euros y céntimos exactos, en una aplicación real se guarda el precio en céntimos (`1499`) con `INTEGER`.

</details>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>500</code> y en la consola un mensaje parecido a «no such column: titlo»</strong><p>Hay un nombre de columna mal escrito en el SQL o en <code>getString(...)</code>.</p><p><strong>Solución:</strong> Compara cada nombre con <code>jdbc-esquema.sql</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Incorrect result size: expected 1, actual 0</code></pre><p><code>.single()</code> espera exactamente una fila y no ha llegado ninguna.</p><p><strong>Solución:</strong> Para buscar por id usa <code>.optional()</code>, como en <code>findById</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Concatenas el título en el SQL y un título con comilla (<code>'</code>) rompe la sentencia</strong><p>Es la puerta de la inyección SQL.</p><p><strong>Solución:</strong> Usa siempre <code>?</code> y <code>.params(...)</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con los tres juegos de `jdbc-datos.sql`

</details>

**2.** `./peticiones.sh 3`

<details markdown="1">
<summary>Ver respuesta</summary>

`201` y `Location: /api/juegos/4`

</details>

**3.** `./peticiones.sh 6 4` y después `./peticiones.sh 3`

<details markdown="1">
<summary>Ver respuesta</summary>

`204` y luego `201` con `Location: /api/juegos/5`: SQLite no reutiliza el 4

</details>

**4.** Reinicia y lanza `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con los juegos 1, 2, 3 y 5: siguen en la tabla

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el TODO 13: `desdeFila`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new Juego(
        fila.getLong("id"), fila.getString("titulo"), fila.getString("genero"),
        fila.getBigDecimal("precio"), fila.getString("desarrolladora"));
```

</details>

**B2.** Completa el TODO 14: `create` con `RETURNING`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return jdbc.sql("INSERT INTO juegos_jdbc (titulo, genero, precio, desarrolladora) "
                + "VALUES (?, ?, ?, ?) RETURNING " + COLUMNAS)
        .params(juego.getTitulo(), juego.getGenero(), juego.getPrecio(), juego.getDesarrolladora())
        .query(JuegoJdbcMapper::desdeFila)
        .single();
```

</details>

**B3.** Completa el TODO 15: `update`.

<details markdown="1">
<summary>Ver solución</summary>

```java
int filas = jdbc.sql("UPDATE juegos_jdbc SET titulo = ?, genero = ?, precio = ?, desarrolladora = ? WHERE id = ?")
        .params(juego.getTitulo(), juego.getGenero(), juego.getPrecio(), juego.getDesarrolladora(), juego.getId())
        .update();
return filas > 0;
```

</details>

### Estándar

**E1.** Ejecuta `mvn test -Dtest=ComprobarJdbc` y copia la última línea.

<details markdown="1">
<summary>Ver solución</summary>

PRUEBAS SUPERADAS: 11 / 11

</details>

### Reto (opcional)

Añade a `IJuegoRepository` un método `List<Juego> findByGenero(String genero)` e impleméntalo solo en JDBC con `WHERE genero = ?`. ¿Qué pasa con las otras cinco clases? (Pista: el compilador te lo dirá.)

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-3-3-1" data-grupo="spring-09-3-3"><span>He completado los TODO 13 a 15.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-3-2" data-grupo="spring-09-3-3"><span>Sé por qué se usan <code>?</code> en lugar de concatenar.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-3-3" data-grupo="spring-09-3-3"><span>Sé por qué SQLite no reutiliza el id 4 y el CSV sí.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-3-4" data-grupo="spring-09-3-3"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-3-5" data-grupo="spring-09-3-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-3-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/03-jdbc/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/03-jdbc/04-ids-y-precios-en-sqlite/' | relative_url }}">09.3.4 · Ids y precios en SQLite →</a>
</div>
