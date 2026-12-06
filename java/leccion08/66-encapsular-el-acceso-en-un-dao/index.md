---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Encapsular el acceso en un DAO"
search_title: "Lección 08 · Encapsular el acceso en un DAO"
search_description: "Un DAO (Data Access Object) reúne todo el SQL de una entidad en una clase. La interfaz PilotoDao dice qué se puede hacer (guardar, buscar, listar, borrar) y JdbcPilotoDao dice cómo, con JDBC. El resto del programa solo usa objetos Piloto."
permalink: /java/leccion08/66-encapsular-el-acceso-en-un-dao/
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

# Encapsular el acceso en un DAO

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Separar el acceso a datos en una interfaz DAO y su implementación JDBC.
- Devolver objetos y `Optional` en lugar de trabajar con `ResultSet` fuera del DAO.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 a 5, las interfaces de la lección 07 y `Optional` de la lección 06.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#dao">DAO</a> (<em>Data Access Object</em>) reúne todo el SQL de una entidad en una clase. La interfaz <code>PilotoDao</code> dice <strong>qué</strong> se puede hacer (guardar, buscar, listar, borrar) y <code>JdbcPilotoDao</code> dice <strong>cómo</strong>, con JDBC. El resto del programa solo usa objetos <code>Piloto</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/66.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/66.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la interfaz PilotoDao y la clase JdbcPilotoDao. En el centro, tres capas: el main arriba, que solo conoce la interfaz PilotoDao; en medio, JdbcPilotoDao con el SQL; abajo, la base de datos. Los objetos Piloto suben y bajan entre las capas. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la interfaz PilotoDao y la clase JdbcPilotoDao. En el centro, tres capas: el main arriba, que solo conoce la interfaz PilotoDao; en medio, JdbcPilotoDao con el SQL; abajo, la base de datos. Los objetos Piloto suben y bajan entre las capas. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un record <code>Piloto</code>, una interfaz <code>PilotoDao</code> y una clase <code>JdbcPilotoDao</code> que hace el SQL. <code>main</code> solo usa el DAO.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El resto del programa trabaja con objetos <code>Piloto</code>; el SQL queda escondido en una sola clase.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El piloto guardado, las vidas de Nova, que Astra no existe, el borrado de Rayo y el piloto que queda.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un DAO separa el acceso a datos del resto del programa.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/bd/Piloto.java**

```java
package arcade.bd;

/**
 * Un piloto guardado en la base de datos.
 *
 * @param id     clave primaria (0 si aún no está guardado)
 * @param nombre nombre único del piloto
 * @param vidas  vidas, entre 1 y 9
 */
public record Piloto(int id, String nombre, int vidas) {
}
```

**src/main/java/arcade/bd/PilotoDao.java**

```java
package arcade.bd;

import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

/**
 * Operaciones con los pilotos guardados, sin decir cómo se guardan.
 */
public interface PilotoDao {

    Piloto guardar(String nombre, int vidas) throws SQLException;

    Optional<Piloto> buscarPorNombre(String nombre) throws SQLException;

    List<Piloto> listar() throws SQLException;

    boolean borrar(int id) throws SQLException;
}
```

**src/main/java/arcade/bd/JdbcPilotoDao.java**

```java
package arcade.bd;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * PilotoDao que guarda los pilotos en SQLite con JDBC.
 */
public class JdbcPilotoDao implements PilotoDao {

    private final Connection con;

    public JdbcPilotoDao(Connection con) {
        this.con = con;
    }

    @Override
    public Piloto guardar(String nombre, int vidas) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement(
                "INSERT INTO piloto (nombre, vidas) VALUES (?, ?)", Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, nombre);
            ps.setInt(2, vidas);
            ps.executeUpdate();
            try (ResultSet claves = ps.getGeneratedKeys()) {
                claves.next();
                return new Piloto(claves.getInt(1), nombre, vidas);
            }
        }
    }

    @Override
    public Optional<Piloto> buscarPorNombre(String nombre) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("SELECT id, nombre, vidas FROM piloto WHERE nombre = ?")) {
            ps.setString(1, nombre);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(leer(rs)) : Optional.empty();
            }
        }
    }

    @Override
    public List<Piloto> listar() throws SQLException {
        List<Piloto> pilotos = new ArrayList<>();
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT id, nombre, vidas FROM piloto ORDER BY nombre")) {
            while (rs.next()) {
                pilotos.add(leer(rs));
            }
        }
        return pilotos;
    }

    @Override
    public boolean borrar(int id) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM piloto WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() == 1;
        }
    }

    private static Piloto leer(ResultSet rs) throws SQLException {
        return new Piloto(rs.getInt("id"), rs.getString("nombre"), rs.getInt("vidas"));
    }
}
```

**src/main/java/arcade/bd/MisionMarte.java**

```java
package arcade.bd;

import java.sql.Connection;
import java.sql.SQLException;

public class MisionMarte {
    public static void main(String[] args) {
        try (Connection con = Bd.conectar()) {
            Bd.reiniciar(con, false);
            PilotoDao dao = new JdbcPilotoDao(con);
            Piloto rayo = dao.guardar("Rayo", 3);
            dao.guardar("Nova", 5);
            System.out.println("Guardado: " + rayo);
            System.out.println("Buscar Nova: " + dao.buscarPorNombre("Nova").map(Piloto::vidas).orElse(0) + " vidas");
            System.out.println("Buscar Astra: " + dao.buscarPorNombre("Astra").isPresent());
            System.out.println("Borrado Rayo: " + dao.borrar(rayo.id()));
            System.out.println("Quedan: " + dao.listar());
        } catch (SQLException e) {
            System.out.println("Error de base de datos: " + e.getMessage());
        }
    }
}
```

Guarda los cuatro archivos en `src/main/java/arcade/bd/` del proyecto y ejecuta `mvn -q compile exec:java`.

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código Java de esta lección se ha compilado con JDK 21 (las clases de JDBC están en el JDK), pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar el driver de SQLite. Las sentencias SQL y los resultados que se muestran se han comprobado ejecutando el mismo SQL en SQLite. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
Guardado: Piloto[id=1, nombre=Rayo, vidas=3]
Buscar Nova: 5 vidas
Buscar Astra: false
Borrado Rayo: true
Quedan: [Piloto[id=2, nombre=Nova, vidas=5]]
```

### Línea a línea

1. `record Piloto(int id, String nombre, int vidas)` representa una fila de la tabla como un objeto. Su `toString` lo genera Java.
2. `PilotoDao` es una **interfaz**: el programa depende de ella, no de JDBC. Podrías cambiar SQLite por otro gestor escribiendo otra implementación.
3. `JdbcPilotoDao` recibe la `Connection` en el constructor (composición, lección 07) y tiene todo el SQL.
4. `buscarPorNombre` devuelve un `Optional<Piloto>`: vacío si no existe. Quien lo usa no tiene que comprobar `null`.
5. El método privado `leer(rs)` convierte una fila en un `Piloto` y evita repetir código.
6. En `main` no aparece ni una línea de SQL: solo llamadas al DAO.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Mezclar SQL por todo el programa</strong><pre><code>// en main, en la ventana, en el menú…
con.prepareStatement("SELECT ... FROM piloto ...");</code></pre><p>Resultado:</p><pre><code>(compila, pero cada cambio en la tabla obliga a buscar y cambiar SQL por todo el programa)</code></pre><p><strong>Solución:</strong> No da error, pero es difícil de mantener y de probar. Reúne el SQL de cada tabla en su DAO.</p></div>

**Compruébalo.** ¿Qué devuelve `dao.buscarPorNombre("Astra")` si no existe?

<details markdown="1">
<summary>Ver respuesta</summary>

**`Optional.empty()`**: un `Optional` vacío. Con `.isPresent()` sale `false`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la cabecera de la clase.

```java
public class JdbcPilotoDao ___ PilotoDao {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
public class JdbcPilotoDao implements PilotoDao {
```

</details>

**B2.** ¿Por qué `main` declara la variable como `PilotoDao` y no como `JdbcPilotoDao`?

<details markdown="1">
<summary>Ver solución</summary>

Para depender del **contrato** y no de la implementación: así se puede cambiar por otra sin tocar `main`.

</details>

**B3.** Usa el DAO para mostrar las vidas de Rayo o `0` si no existe.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(dao.buscarPorNombre("Rayo").map(Piloto::vidas).orElse(0));
```

</details>

### Estándar

**E1.** Añade a `PilotoDao` y a `JdbcPilotoDao` el método `boolean cambiarVidas(String nombre, int vidas)` y úsalo para dar 4 vidas a Nova. Muestra la lista.

Resultado esperado:

```text
true
[Piloto[id=2, nombre=Nova, vidas=4], Piloto[id=1, nombre=Rayo, vidas=3]]
```

**E2.** Escribe `EnMemoriaPilotoDao implements PilotoDao`, que guarde los pilotos en una `List<Piloto>` en lugar de en la base de datos, y ejecuta el mismo `main` con ella.

Resultado esperado:

```text
Guardado: Piloto[id=1, nombre=Rayo, vidas=3]
Buscar Nova: 5 vidas
Buscar Astra: false
Borrado Rayo: true
Quedan: [Piloto[id=2, nombre=Nova, vidas=5]]
```

> En el primer ejercicio, ejecuta sin borrar a Rayo: los pilotos salen por nombre. El segundo demuestra la ventaja del DAO: el `main` es el mismo y funciona sin base de datos, lo que facilita las pruebas.

### Reto (opcional)

Escribe `PartidaDao` con el método `List<Partida> mejoresDe(String piloto, int cuantas)`, usando `LIMIT ?` en el SQL. Lo usarás en la práctica guiada.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n7-1" data-grupo="l08-n7"><span>Sé separar el acceso a datos en un DAO.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n7-2" data-grupo="l08-n7"><span>Sé por qué el DAO es una interfaz.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n7-3" data-grupo="l08-n7"><span>Sé devolver <code>Optional</code> en las búsquedas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n7-4" data-grupo="l08-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/65-inyeccion-sql-y-restricciones/' | relative_url }}">← Inyección SQL e integridad</a>
  <a href="{{ '/java/leccion08/67-confirmar-y-revertir-transacciones/' | relative_url }}">Transacciones: commit y rollback →</a>
</div>
