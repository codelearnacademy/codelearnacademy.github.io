---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Consultar y mostrar datos: ResultSet"
search_title: "Lección 08 · Consultar y mostrar datos: ResultSet"
search_description: "Una consulta devuelve un ResultSet: un cursor que apunta a las filas del resultado de una en una. next() avanza a la siguiente (y devuelve false al acabar) y getString('columna') o getInt(...) leen sus valores. Lo habitual es convertir cada fila en un objeto."
permalink: /java/leccion08/63-consultar-con-resultset/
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

# Consultar y mostrar datos: ResultSet

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Ejecutar consultas con `executeQuery` y recorrer el `ResultSet`.
- Convertir cada fila en un objeto y mostrar los datos en una tabla.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 3 y los records de la lección 06.

<div class="cla-note"><strong>En una frase</strong><p>Una consulta devuelve un <a href="{{ '/java/glosario/' | relative_url }}#resultset">ResultSet</a>: un cursor que apunta a las filas del resultado de una en una. <code>next()</code> avanza a la siguiente (y devuelve <code>false</code> al acabar) y <code>getString("columna")</code> o <code>getInt(...)</code> leen sus valores. Lo habitual es convertir cada fila en un objeto.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/63.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/63.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el método partidasDesde con la consulta y el bucle. En el centro, un cursor recorre tres filas del resultado; de cada fila sale un record Fila con piloto, puntos y zona, que se van apilando en una lista. A la derecha, la tabla mostrada." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el método partidasDesde con la consulta y el bucle. En el centro, un cursor recorre tres filas del resultado; de cada fila sale un record Fila con piloto, puntos y zona, que se van apilando en una lista. A la derecha, la tabla mostrada.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una consulta con <code>JOIN</code>, <code>WHERE</code> y <code>ORDER BY</code> devuelve un <code>ResultSet</code>, que se recorre fila a fila.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>rs.next()</code> avanza a la siguiente fila y <code>getString</code> o <code>getInt</code> leen sus columnas. Cada fila se convierte en un record.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Una tabla con las tres partidas de 900 puntos o más.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una consulta devuelve filas: se recorren con <code>next()</code> y se convierten en objetos.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/bd/MisionMarte.java**

```java
package arcade.bd;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class MisionMarte {

    record Fila(String piloto, int puntos, String zona) { }

    static List<Fila> partidasDesde(Connection con, int minimo) throws SQLException {
        String sql = """
                SELECT p.nombre, pa.puntos, pa.zona
                FROM partida pa
                JOIN piloto p ON p.id = pa.piloto_id
                WHERE pa.puntos >= ?
                ORDER BY pa.puntos DESC""";
        List<Fila> filas = new ArrayList<>();
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setInt(1, minimo);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    filas.add(new Fila(rs.getString("nombre"), rs.getInt("puntos"), rs.getString("zona")));
                }
            }
        }
        return filas;
    }

    public static void main(String[] args) {
        try (Connection con = Bd.conectar()) {
            Bd.reiniciar(con, true);
            List<Fila> filas = partidasDesde(con, 900);
            System.out.printf("%-8s %6s  %s%n", "PILOTO", "PUNTOS", "ZONA");
            for (Fila f : filas) {
                System.out.printf("%-8s %6d  %s%n", f.piloto(), f.puntos(), f.zona());
            }
            System.out.println("Partidas mostradas: " + filas.size());
        } catch (SQLException e) {
            System.out.println("Error de base de datos: " + e.getMessage());
        }
    }
}
```

Guarda el código en `src/main/java/arcade/bd/MisionMarte.java` del proyecto del nivel 2 (sustituye el anterior) y ejecuta, desde la carpeta del proyecto:

```text
mvn -q compile exec:java
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código Java de esta lección se ha compilado con JDK 21 (las clases de JDBC están en el JDK), pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar el driver de SQLite. Las sentencias SQL y los resultados que se muestran se han comprobado ejecutando el mismo SQL en SQLite. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
PILOTO   PUNTOS  ZONA
Nova       1430  Marte
Rayo       1250  Marte
Cometa      980  Luna
Partidas mostradas: 3
```

### Línea a línea

1. `Bd.reiniciar(con, true)` crea las tablas con los datos de ejemplo del nivel 1.
2. La consulta es la del nivel 1, con el mínimo como parámetro `?`. Va en un bloque de texto para leerla bien.
3. `ps.executeQuery()` se usa para `SELECT` y devuelve un `ResultSet`. `executeUpdate`, para `INSERT`, `UPDATE` y `DELETE`.
4. `while (rs.next())` recorre las filas. Al principio el cursor está **antes** de la primera fila.
5. `rs.getString("nombre")` y `rs.getInt("puntos")` leen las columnas por su nombre. También se puede por posición, desde 1: `rs.getInt(2)`.
6. Cada fila se convierte en un `record Fila` y se guarda en una lista: el resto del programa trabaja con objetos, no con el `ResultSet`.
7. La tabla se muestra con `printf` (lección 05).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Leer antes de llamar a next()</strong><pre><code>ResultSet rs = ps.executeQuery();
String nombre = rs.getString("nombre");</code></pre><p>Resultado:</p><pre><code>(SQLException del driver: el cursor todavía no está en ninguna fila)</code></pre><p><strong>Solución:</strong> El cursor empieza antes de la primera fila. Llama a <code>rs.next()</code> primero y comprueba que devuelve <code>true</code>.</p></div>

**Compruébalo.** ¿Qué devuelve `rs.next()` cuando ya no quedan filas?

<details markdown="1">
<summary>Ver respuesta</summary>

**`false`**, y el bucle `while` termina.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el bucle que recorre el resultado.

```java
while (rs.___()) {
    ...
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
while (rs.next()) {
    ...
}
```

</details>

**B2.** ¿Qué método ejecuta un `SELECT`?

<details markdown="1">
<summary>Ver solución</summary>

**`executeQuery()`**, que devuelve un `ResultSet`.

</details>

**B3.** Lee la columna `zona` de la fila actual.

<details markdown="1">
<summary>Ver solución</summary>

```java
String zona = rs.getString("zona");
```

</details>

### Estándar

**E1.** Llama a `partidasDesde(con, 1000)` y muestra solo los nombres.

Resultado esperado:

```text
Nova
Rayo
```

**E2.** Escribe `static int totalDe(Connection con, String zona)` con `SELECT SUM(puntos) FROM partida WHERE zona = ?` y muestra el total de Marte y el de Luna.

Resultado esperado:

```text
Marte: 2680
Luna: 1680
```

> Los resultados corresponden a los datos de ejemplo de `Bd.reiniciar(con, true)`, comprobados en SQLite.

### Reto (opcional)

Muestra la tabla de pilotos en una ventana JavaFX (lección 05) con una `ListView<String>` rellenada desde la base de datos.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n4-1" data-grupo="l08-n4"><span>Sé ejecutar una consulta y recorrer el <code>ResultSet</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n4-2" data-grupo="l08-n4"><span>Sé leer columnas por nombre.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n4-3" data-grupo="l08-n4"><span>Sé convertir cada fila en un objeto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n4-4" data-grupo="l08-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/62-insertar-con-preparedstatement/' | relative_url }}">← Guardar datos con PreparedStatement</a>
  <a href="{{ '/java/leccion08/64-modificar-y-borrar/' | relative_url }}">Modificar y borrar datos →</a>
</div>
