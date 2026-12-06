---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Conectar Java con SQLite"
search_title: "Lección 08 · Conectar Java con SQLite"
search_description: "JDBC es la API de Java para hablar con bases de datos relacionales. Cada gestor (SQLite, MySQL, PostgreSQL…) tiene su driver, una librería que traduce las llamadas de JDBC. Con DriverManager.getConnection(url) obtienes una Connection, y con ella ejecutas SQL."
permalink: /java/leccion08/61-conectar-java-con-sqlite/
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

# Conectar Java con SQLite

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Añadir el driver JDBC de SQLite a un proyecto Maven.
- Abrir una conexión con `DriverManager` y ejecutar SQL con un `Statement`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1, los proyectos Maven de la lección 01 y `try-with-resources` de la lección 03.

<div class="cla-note"><strong>En una frase</strong><p><a href="{{ '/java/glosario/' | relative_url }}#jdbc">JDBC</a> es la API de Java para hablar con bases de datos relacionales. Cada gestor (SQLite, MySQL, PostgreSQL…) tiene su <a href="{{ '/java/glosario/' | relative_url }}#driver">driver</a>, una librería que traduce las llamadas de JDBC. Con <code>DriverManager.getConnection(url)</code> obtienes una <code>Connection</code>, y con ella ejecutas SQL.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/61.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/61.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el pom.xml con el driver y la clase Bd. En el centro, el programa Java habla con la API JDBC, que pasa por el driver sqlite-jdbc hasta el fichero arcade.db; dentro aparecen las tablas piloto y partida. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el pom.xml con el driver y la clase Bd. En el centro, el programa Java habla con la API JDBC, que pasa por el driver sqlite-jdbc hasta el fichero arcade.db; dentro aparecen las tablas piloto y partida. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un proyecto Maven con el driver de SQLite. La clase <code>Bd</code> abre la conexión y crea las tablas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>DriverManager.getConnection("jdbc:sqlite:arcade.db")</code> abre la base de datos (la crea si no existe). JDBC es el puente entre Java y la base de datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El nombre del gestor, SQLite, y las dos tablas creadas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> JDBC conecta Java con la base de datos; el driver traduce para cada gestor.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**pom.xml**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>es.iespuerto.arcade</groupId>
  <artifactId>hangar-bd</artifactId>
  <version>1.0</version>

  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>

  <dependencies>
    <dependency>
      <groupId>org.xerial</groupId>
      <artifactId>sqlite-jdbc</artifactId>
      <version>3.45.3.0</version>
    </dependency>
  </dependencies>

  <build>
    <plugins>
      <plugin>
        <groupId>org.codehaus.mojo</groupId>
        <artifactId>exec-maven-plugin</artifactId>
        <version>3.1.0</version>
        <configuration>
          <mainClass>arcade.bd.MisionMarte</mainClass>
        </configuration>
      </plugin>
    </plugins>
  </build>
</project>
```

**src/main/java/arcade/bd/Bd.java**

```java
package arcade.bd;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;

/**
 * Conexión con la base de datos SQLite del hangar.
 */
public final class Bd {

    private static final String URL = "jdbc:sqlite:arcade.db";

    private Bd() {
    }

    /**
     * Abre una conexión con la base de datos y activa las claves ajenas.
     *
     * @return una conexión abierta; ciérrala con try-with-resources
     * @throws SQLException si no se puede conectar
     */
    public static Connection conectar() throws SQLException {
        Connection con = DriverManager.getConnection(URL);
        try (Statement st = con.createStatement()) {
            st.execute("PRAGMA foreign_keys = ON");
        }
        return con;
    }

    /**
     * Crea las tablas si no existen.
     *
     * @param con conexión abierta
     * @throws SQLException si falla el SQL
     */
    public static void crearTablas(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("""
                    CREATE TABLE IF NOT EXISTS piloto (
                        id     INTEGER PRIMARY KEY AUTOINCREMENT,
                        nombre TEXT    NOT NULL UNIQUE,
                        vidas  INTEGER NOT NULL CHECK (vidas BETWEEN 1 AND 9)
                    )""");
            st.execute("""
                    CREATE TABLE IF NOT EXISTS partida (
                        id        INTEGER PRIMARY KEY AUTOINCREMENT,
                        piloto_id INTEGER NOT NULL REFERENCES piloto(id),
                        puntos    INTEGER NOT NULL CHECK (puntos >= 0),
                        zona      TEXT    NOT NULL
                    )""");
        }
    }

    /**
     * Borra las tablas y las vuelve a crear. Con datos, añade los pilotos y las partidas de ejemplo.
     *
     * @param con   conexión abierta
     * @param datos true para cargar los datos de ejemplo
     * @throws SQLException si falla el SQL
     */
    public static void reiniciar(Connection con, boolean datos) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("DROP TABLE IF EXISTS partida");
            st.execute("DROP TABLE IF EXISTS piloto");
            st.execute("DELETE FROM sqlite_sequence");
        } catch (SQLException e) {
            // sqlite_sequence aún no existe la primera vez: no pasa nada
        }
        crearTablas(con);
        if (datos) {
            try (Statement st = con.createStatement()) {
                st.executeUpdate("INSERT INTO piloto (nombre, vidas) VALUES ('Rayo', 3), ('Nova', 5), ('Cometa', 2)");
                st.executeUpdate("INSERT INTO partida (piloto_id, puntos, zona) VALUES "
                        + "(1, 1250, 'Marte'), (2, 1430, 'Marte'), (3, 980, 'Luna'), (1, 700, 'Luna')");
            }
        }
    }
}
```

**src/main/java/arcade/bd/MisionMarte.java**

```java
package arcade.bd;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class MisionMarte {
    public static void main(String[] args) {
        try (Connection con = Bd.conectar()) {
            System.out.println("Conectado a " + con.getMetaData().getDatabaseProductName());
            Bd.crearTablas(con);
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery(
                         "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")) {
                while (rs.next()) {
                    System.out.println("Tabla: " + rs.getString("name"));
                }
            }
        } catch (SQLException e) {
            System.out.println("Error de base de datos: " + e.getMessage());
        }
    }
}
```

**Ejecutar**, desde la carpeta del proyecto (la primera vez, Maven descarga el driver):

```text
mvn -q compile exec:java
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código Java de esta lección se ha compilado con JDK 21 (las clases de JDBC están en el JDK), pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar el driver de SQLite. Las sentencias SQL y los resultados que se muestran se han comprobado ejecutando el mismo SQL en SQLite. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
Conectado a SQLite
Tabla: partida
Tabla: piloto
```

### Línea a línea

1. La dependencia `org.xerial:sqlite-jdbc` es el **driver** de SQLite. El plugin `exec-maven-plugin` permite ejecutar el programa con `mvn exec:java`.
2. `jdbc:sqlite:arcade.db` es la **URL de conexión**: el gestor (`sqlite`) y el fichero. Si `arcade.db` no existe, SQLite lo crea en la carpeta del proyecto.
3. `PRAGMA foreign_keys = ON` activa en SQLite la comprobación de las claves ajenas, que viene desactivada por defecto.
4. `try (Connection con = Bd.conectar())` cierra la conexión al terminar, como un fichero. Una conexión abierta gasta recursos.
5. `createStatement()` crea un `Statement` para ejecutar SQL fijo; `execute` sirve para `CREATE` y otras sentencias que no devuelven filas.
6. Todos los métodos de JDBC pueden lanzar `SQLException`, que es comprobada (lección 03).
7. Los `CREATE TABLE` van en bloques de texto (lección 02) para que el SQL se lea como en el nivel 1.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Ejecutar sin el driver</strong><pre><code>java MisionMarte.java   # fuera del proyecto Maven</code></pre><p>Resultado:</p><pre><code>Error de base de datos: No suitable driver found for jdbc:sqlite:arcade.db</code></pre><p><strong>Solución:</strong> JDBC no encuentra ningún driver para esa URL. Ejecuta desde el proyecto Maven, que añade <code>sqlite-jdbc</code> al classpath, y revisa que la URL empiece por <code>jdbc:sqlite:</code>.</p></div>

**Compruébalo.** ¿Dónde se crea el fichero `arcade.db`?

<details markdown="1">
<summary>Ver respuesta</summary>

**En la carpeta desde la que ejecutas** (la del proyecto con `mvn exec:java`), porque la ruta de la URL es relativa.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la URL de conexión con el fichero `records.db`.

```java
DriverManager.getConnection("___");
```

<details markdown="1">
<summary>Ver solución</summary>

```java
DriverManager.getConnection("jdbc:sqlite:records.db");
```

</details>

**B2.** ¿Qué excepción comprobada pueden lanzar los métodos de JDBC?

<details markdown="1">
<summary>Ver solución</summary>

**`SQLException`**.

</details>

**B3.** ¿Por qué se abre la conexión dentro de un `try-with-resources`?

<details markdown="1">
<summary>Ver solución</summary>

Para que se **cierre siempre**, aunque haya un error, y no queden conexiones abiertas.

</details>

### Estándar

**E1.** Añade a `MisionMarte` una línea que muestre la versión del driver con `con.getMetaData().getDriverVersion()`.

Resultado esperado:

```text
Driver: 3.45.3.0
```

**E2.** Cambia la URL a `jdbc:sqlite::memory:` (base de datos en memoria) y ejecuta dos veces. ¿Se crea algún fichero? ¿Qué pasa con las tablas al terminar?

Resultado esperado:

```text
Conectado a SQLite
Tabla: partida
Tabla: piloto
```

> En el primer ejercicio, el texto exacto depende de la versión del driver. Con `:memory:` no se crea ningún fichero y la base de datos desaparece al cerrar la conexión: útil para pruebas.

### Reto (opcional)

Abre `arcade.db` con DB Browser for SQLite y comprueba que las tablas tienen las columnas y restricciones del nivel 1.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n2-1" data-grupo="l08-n2"><span>Sé añadir el driver de SQLite con Maven.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n2-2" data-grupo="l08-n2"><span>Sé abrir y cerrar una conexión.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n2-3" data-grupo="l08-n2"><span>Sé ejecutar SQL con un <code>Statement</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n2-4" data-grupo="l08-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/60-tablas-claves-y-sql/' | relative_url }}">← Tablas, claves y SQL</a>
  <a href="{{ '/java/leccion08/62-insertar-con-preparedstatement/' | relative_url }}">Guardar datos con PreparedStatement →</a>
</div>
