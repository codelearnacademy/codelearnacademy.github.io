---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Inyección SQL e integridad"
search_title: "Lección 08 · Inyección SQL e integridad"
search_description: "Si montas el SQL concatenando lo que escribe el usuario, un texto malicioso puede cambiar la consulta: es la inyección SQL. Con PreparedStatement, lo escrito es siempre un valor, nunca SQL. Además, las restricciones (NOT NULL, UNIQUE, CHECK, REFERENCES) mantienen la integridad: la base de datos rechaza los datos que no las cumplen."
permalink: /java/leccion08/65-inyeccion-sql-y-restricciones/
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

# Inyección SQL e integridad

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué es la inyección SQL y evitarla con `PreparedStatement`.
- Usar las restricciones de la base de datos para mantener la integridad y tratar la `SQLException`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 5.

<div class="cla-note"><strong>En una frase</strong><p>Si montas el SQL concatenando lo que escribe el usuario, un texto malicioso puede cambiar la consulta: es la <a href="{{ '/java/glosario/' | relative_url }}#inyeccion-sql">inyección SQL</a>. Con <code>PreparedStatement</code>, lo escrito es siempre un valor, nunca SQL. Además, las <a href="{{ '/java/glosario/' | relative_url }}#restriccion">restricciones</a> (<code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, <code>REFERENCES</code>) mantienen la <strong>integridad</strong>: la base de datos rechaza los datos que no las cumplen.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/65.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/65.svg' | relative_url }}" alt="Tres paneles. A la izquierda, los métodos contarInseguro y contarSeguro. En el centro, el texto x&#x27; OR &#x27;1&#x27;=&#x27;1 entra en una consulta concatenada y la convierte en una condición siempre verdadera que devuelve 3 pilotos; el mismo texto entra en un PreparedStatement como un valor entre comillas y devuelve 0; debajo, el CHECK rechaza 12 vidas. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, los métodos contarInseguro y contarSeguro. En el centro, el texto x&#x27; OR &#x27;1&#x27;=&#x27;1 entra en una consulta concatenada y la convierte en una condición siempre verdadera que devuelve 3 pilotos; el mismo texto entra en un PreparedStatement como un valor entre comillas y devuelve 0; debajo, el CHECK rechaza 12 vidas. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se cuenta un piloto con un texto malicioso, primero concatenando y después con <code>PreparedStatement</code>. Luego se intenta guardar un piloto con 12 vidas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Al concatenar, el texto cambia la consulta y devuelve todos los pilotos. Con <code>?</code> es solo un valor. La restricción <code>CHECK</code> rechaza las 12 vidas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>3 pilotos concatenando, 0 con <code>PreparedStatement</code>, el aviso de vidas fuera de rango y 0 pilotos guardados.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>PreparedStatement</code> evita la inyección SQL, y las restricciones protegen la integridad de los datos.</p>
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

    static int contarInseguro(Connection con, String nombre) throws SQLException {
        String sql = "SELECT COUNT(*) FROM piloto WHERE nombre = '" + nombre + "'";
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            rs.next();
            return rs.getInt(1);
        }
    }

    static int contarSeguro(Connection con, String nombre) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("SELECT COUNT(*) FROM piloto WHERE nombre = ?")) {
            ps.setString(1, nombre);
            try (ResultSet rs = ps.executeQuery()) {
                rs.next();
                return rs.getInt(1);
            }
        }
    }

    public static void main(String[] args) {
        try (Connection con = Bd.conectar()) {
            Bd.reiniciar(con, true);
            String escrito = "x' OR '1'='1";
            System.out.println("Concatenando: " + contarInseguro(con, escrito) + " pilotos");
            System.out.println("Con PreparedStatement: " + contarSeguro(con, escrito) + " pilotos");
            try (PreparedStatement ps = con.prepareStatement("INSERT INTO piloto (nombre, vidas) VALUES (?, ?)")) {
                ps.setString(1, "Astra");
                ps.setInt(2, 12);
                ps.executeUpdate();
            } catch (SQLException e) {
                System.out.println("Rechazado por la base de datos: vidas fuera de rango");
            }
            System.out.println("Pilotos guardados: " + contarSeguro(con, "Astra"));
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
Concatenando: 3 pilotos
Con PreparedStatement: 0 pilotos
Rechazado por la base de datos: vidas fuera de rango
Pilotos guardados: 0
```

### Línea a línea

1. Al concatenar, la consulta queda así: `SELECT COUNT(*) FROM piloto WHERE nombre = 'x' OR '1'='1'`. La condición `'1'='1'` siempre es verdadera: cuenta **todos** los pilotos.
2. Con un login, el mismo truco permitiría entrar sin contraseña; con `'; DROP TABLE piloto; --`, en algunos gestores, borrar una tabla.
3. Con `PreparedStatement`, el texto entero se compara como un nombre: no hay ningún piloto llamado así y devuelve 0.
4. El `INSERT` de Astra con 12 vidas incumple el `CHECK` de la tabla: la base de datos lo rechaza con una `SQLException`, y no se guarda nada.
5. Valida en Java para dar buenos mensajes, pero deja también las restricciones en la base de datos: son la última barrera, y protegen los datos aunque otro programa los toque.

### Restricciones y lo que protegen

| Restricción | Protege de | Mensaje de SQLite |
|---|---|---|
| `CHECK (vidas BETWEEN 1 AND 9)` | Valores fuera de rango | `CHECK constraint failed: vidas BETWEEN 1 AND 9` |
| `UNIQUE` en `nombre` | Pilotos repetidos | `UNIQUE constraint failed: piloto.nombre` |
| `REFERENCES piloto(id)` | Partidas de pilotos que no existen | `FOREIGN KEY constraint failed` |
| `NOT NULL` | Datos que faltan | `NOT NULL constraint failed: piloto.nombre` |

Son los mensajes de SQLite, comprobados al preparar el material. El driver los incluye en el mensaje de la `SQLException`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Concatenar lo que escribe el usuario</strong><pre><code>String sql = "SELECT ... WHERE nombre = '" + nombre + "'";</code></pre><p>Resultado:</p><pre><code>Concatenando: 3 pilotos</code></pre><p><strong>Solución:</strong> No da error y por eso es tan peligroso: la consulta hace algo distinto de lo que querías. Usa siempre <code>PreparedStatement</code> con <code>?</code> para los datos.</p></div>

**Compruébalo.** ¿Protege `PreparedStatement` también si el nombre de la **tabla** viene del usuario?

<details markdown="1">
<summary>Ver respuesta</summary>

**No.** Los `?` solo sirven para valores. Los nombres de tablas o columnas deben salir de una lista fija del programa, nunca del usuario.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la consulta segura.

```java
con.prepareStatement("SELECT COUNT(*) FROM piloto WHERE nombre = ___")
```

<details markdown="1">
<summary>Ver solución</summary>

con.prepareStatement("SELECT COUNT(*) FROM piloto WHERE nombre = ?")

</details>

**B2.** ¿Qué restricción impide guardar dos pilotos con el mismo nombre?

<details markdown="1">
<summary>Ver solución</summary>

**`UNIQUE`** en la columna `nombre`.

</details>

**B3.** Escribe cómo queda la consulta concatenada si el usuario escribe `Rayo' --`.

<details markdown="1">
<summary>Ver solución</summary>

```sql
SELECT COUNT(*) FROM piloto WHERE nombre = 'Rayo' --'
```

</details>

### Estándar

**E1.** Escribe `static boolean login(Connection con, String nombre, int vidas)` que devuelva `true` si existe un piloto con ese nombre y esas vidas. Pruébalo con (Rayo, 3), (Rayo, 9) y con el nombre `x' OR '1'='1`.

Resultado esperado:

```text
true
false
false
```

**E2.** Valida en Java las vidas antes de insertar (lanza `IllegalArgumentException` si no están entre 1 y 9) y muestra el mensaje con 12 vidas. ¿Llega a ejecutarse el SQL?

Resultado esperado:

```text
vidas fuera de rango: 12
```

### Reto (opcional)

Busca qué es el **principio de mínimo privilegio** aplicado a las bases de datos y explica por qué el usuario de una aplicación no debería poder borrar tablas.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n6-1" data-grupo="l08-n6"><span>Sé explicar la inyección SQL con un ejemplo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n6-2" data-grupo="l08-n6"><span>Sé evitarla con <code>PreparedStatement</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n6-3" data-grupo="l08-n6"><span>Sé qué restricciones protegen la integridad.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n6-4" data-grupo="l08-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/64-modificar-y-borrar/' | relative_url }}">← Modificar y borrar datos</a>
  <a href="{{ '/java/leccion08/66-encapsular-el-acceso-en-un-dao/' | relative_url }}">Encapsular el acceso en un DAO →</a>
</div>
