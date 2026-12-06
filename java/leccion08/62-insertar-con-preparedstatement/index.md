---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Guardar datos con PreparedStatement"
search_title: "Lección 08 · Guardar datos con PreparedStatement"
search_description: "Un PreparedStatement es una sentencia SQL con huecos ? que se rellenan con setString, setInt… Es más seguro y más rápido que montar el SQL concatenando textos. executeUpdate ejecuta la sentencia y, con RETURN_GENERATED_KEYS, puedes pedir el id que ha puesto la base de datos."
permalink: /java/leccion08/62-insertar-con-preparedstatement/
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

# Guardar datos con PreparedStatement

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Insertar filas con un `PreparedStatement` y sus parámetros `?`.
- Recuperar la clave generada por la base de datos.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 2.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#preparedstatement">PreparedStatement</a> es una sentencia SQL con huecos <code>?</code> que se rellenan con <code>setString</code>, <code>setInt</code>… Es más seguro y más rápido que montar el SQL concatenando textos. <code>executeUpdate</code> ejecuta la sentencia y, con <code>RETURN_GENERATED_KEYS</code>, puedes pedir el id que ha puesto la base de datos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/62.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/62.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el método insertarPiloto. En el centro, la plantilla INSERT con dos huecos; setString pone Rayo en el primero y setInt pone 3 en el segundo; la fila entra en la tabla piloto, que devuelve la etiqueta id 1. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el método insertarPiloto. En el centro, la plantilla INSERT con dos huecos; setString pone Rayo en el primero y setInt pone 3 en el segundo; la fila entra en la tabla piloto, que devuelve la etiqueta id 1. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>PreparedStatement</code> con huecos <code>?</code> inserta dos pilotos y una partida.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Cada <code>?</code> se rellena con <code>setString</code> o <code>setInt</code>. <code>getGeneratedKeys</code> devuelve el id que ha puesto la base de datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los ids 1 y 2 de los pilotos y 1 partida insertada.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Para guardar datos, <code>PreparedStatement</code> con <code>?</code>: nunca concatenes los valores.</p>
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
import java.sql.Statement;

public class MisionMarte {

    static int insertarPiloto(Connection con, String nombre, int vidas) throws SQLException {
        String sql = "INSERT INTO piloto (nombre, vidas) VALUES (?, ?)";
        try (PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, nombre);
            ps.setInt(2, vidas);
            ps.executeUpdate();
            try (ResultSet claves = ps.getGeneratedKeys()) {
                claves.next();
                return claves.getInt(1);
            }
        }
    }

    public static void main(String[] args) {
        try (Connection con = Bd.conectar()) {
            Bd.reiniciar(con, false);
            int rayo = insertarPiloto(con, "Rayo", 3);
            int nova = insertarPiloto(con, "Nova", 5);
            System.out.println("Rayo guardado con id " + rayo);
            System.out.println("Nova guardada con id " + nova);
            try (PreparedStatement ps = con.prepareStatement("INSERT INTO partida (piloto_id, puntos, zona) VALUES (?, ?, ?)")) {
                ps.setInt(1, rayo);
                ps.setInt(2, 1250);
                ps.setString(3, "Marte");
                System.out.println("Partidas insertadas: " + ps.executeUpdate());
            }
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
Rayo guardado con id 1
Nova guardada con id 2
Partidas insertadas: 1
```

### Línea a línea

1. `Bd.reiniciar(con, false)` borra y crea las tablas vacías, para que cada ejecución empiece igual.
2. `"INSERT INTO piloto (nombre, vidas) VALUES (?, ?)"` tiene dos **parámetros**. Se numeran desde 1.
3. `ps.setString(1, nombre)` y `ps.setInt(2, vidas)` rellenan los huecos con el tipo adecuado. El driver se encarga de las comillas y de los caracteres especiales.
4. `ps.executeUpdate()` ejecuta la sentencia y devuelve cuántas filas ha cambiado: 1.
5. `getGeneratedKeys()` devuelve un `ResultSet` con la clave generada; `claves.getInt(1)` la lee.
6. La partida usa el id de Rayo como `piloto_id`: así se respeta la clave ajena.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Dejar un parámetro sin valor</strong><pre><code>ps.setString(1, "Rayo");
// falta ps.setInt(2, ...)
ps.executeUpdate();</code></pre><p>Resultado:</p><pre><code>(SQLException del driver: el parámetro 2 no tiene valor y la sentencia no se puede ejecutar)</code></pre><p><strong>Solución:</strong> Cada <code>?</code> necesita su <code>set...</code> antes de ejecutar. Cuenta los huecos y los <code>set</code>. El mensaje exacto depende del driver; compruébalo en el aula.</p></div>

**Compruébalo.** ¿Qué número de parámetro tiene el segundo `?` de una sentencia?

<details markdown="1">
<summary>Ver respuesta</summary>

**El 2.** Los parámetros de JDBC empiezan en 1, no en 0.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para poner las vidas en el segundo hueco.

```java
ps.___(2, vidas);
```

<details markdown="1">
<summary>Ver solución</summary>

```java
ps.setInt(2, vidas);
```

</details>

**B2.** ¿Qué devuelve `executeUpdate()` tras un `INSERT` de una fila?

<details markdown="1">
<summary>Ver solución</summary>

**1**: el número de filas afectadas.

</details>

**B3.** Escribe el `PreparedStatement` que inserta una partida de Nova (id 2) en Luna con 900 puntos.

<details markdown="1">
<summary>Ver solución</summary>

```java
try (PreparedStatement ps = con.prepareStatement("INSERT INTO partida (piloto_id, puntos, zona) VALUES (?, ?, ?)")) {
    ps.setInt(1, 2);
    ps.setInt(2, 900);
    ps.setString(3, "Luna");
    ps.executeUpdate();
}
```

</details>

### Estándar

**E1.** Inserta con `insertarPiloto` los pilotos de un array `{"Astra", "Vega", "Orion"}`, todos con 3 vidas, y muestra sus ids.

Resultado esperado:

```text
Astra: 3
Vega: 4
Orion: 5
```

**E2.** Intenta insertar dos veces a Rayo. Captura la `SQLException` y muestra `Ese piloto ya existe`.

Resultado esperado:

```text
Rayo guardado con id 1
Ese piloto ya existe
```

> En el primer ejercicio, los ids continúan después de Rayo (1) y Nova (2).

### Reto (opcional)

Usa `addBatch()` y `executeBatch()` para insertar 100 partidas de prueba con una sola ida a la base de datos. Mide el tiempo con `System.currentTimeMillis()` y compáralo con 100 `executeUpdate`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n3-1" data-grupo="l08-n3"><span>Sé usar <code>PreparedStatement</code> con parámetros.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n3-2" data-grupo="l08-n3"><span>Sé recuperar la clave generada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n3-3" data-grupo="l08-n3"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n3-4" data-grupo="l08-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/61-conectar-java-con-sqlite/' | relative_url }}">← Conectar Java con SQLite</a>
  <a href="{{ '/java/leccion08/63-consultar-con-resultset/' | relative_url }}">Consultar y mostrar datos: ResultSet →</a>
</div>
