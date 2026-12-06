---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Modificar y borrar datos"
search_title: "Lección 08 · Modificar y borrar datos"
search_description: "UPDATE cambia columnas de las filas que cumplen el WHERE, y DELETE las borra. Desde Java se ejecutan con executeUpdate, que devuelve cuántas filas han cambiado. Si el WHERE no encuentra ninguna, no hay error: devuelve 0. Sin WHERE, cambiarías todas las filas."
permalink: /java/leccion08/64-modificar-y-borrar/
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

# Modificar y borrar datos

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Modificar filas con `UPDATE` y borrarlas con `DELETE` desde Java.
- Comprobar cuántas filas han cambiado con el resultado de `executeUpdate`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 4.

<div class="cla-note"><strong>En una frase</strong><p><code>UPDATE</code> cambia columnas de las filas que cumplen el <code>WHERE</code>, y <code>DELETE</code> las borra. Desde Java se ejecutan con <code>executeUpdate</code>, que devuelve cuántas filas han cambiado. Si el <code>WHERE</code> no encuentra ninguna, <strong>no hay error</strong>: devuelve 0. Sin <code>WHERE</code>, cambiarías <strong>todas</strong> las filas.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/64.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/64.svg' | relative_url }}" alt="Tres paneles. A la izquierda, los métodos cambiarVidas y borrarPartidasBajas. En el centro, la fila de Cometa cambia sus vidas de 2 a 4 con UPDATE y aparece el contador 1; un UPDATE de Fantasma no encuentra nada y da 0; un DELETE tacha la partida de 700 puntos. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, los métodos cambiarVidas y borrarPartidasBajas. En el centro, la fila de Cometa cambia sus vidas de 2 a 4 con UPDATE y aparece el contador 1; un UPDATE de Fantasma no encuentra nada y da 0; un DELETE tacha la partida de 700 puntos. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>UPDATE</code> cambia las vidas de un piloto y <code>DELETE</code> borra las partidas bajas. <code>executeUpdate</code> dice cuántas filas han cambiado.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Si el <code>WHERE</code> no encuentra ninguna fila, no da error: devuelve 0. Por eso conviene comprobar el resultado.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>1 piloto actualizado, 0 para uno que no existe, 1 partida borrada y 3 que quedan.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>executeUpdate</code> devuelve el número de filas afectadas: compruébalo siempre.</p>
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

    static int cambiarVidas(Connection con, String nombre, int vidas) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("UPDATE piloto SET vidas = ? WHERE nombre = ?")) {
            ps.setInt(1, vidas);
            ps.setString(2, nombre);
            return ps.executeUpdate();
        }
    }

    static int borrarPartidasBajas(Connection con, int minimo) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM partida WHERE puntos < ?")) {
            ps.setInt(1, minimo);
            return ps.executeUpdate();
        }
    }

    public static void main(String[] args) {
        try (Connection con = Bd.conectar()) {
            Bd.reiniciar(con, true);
            System.out.println("Pilotos actualizados: " + cambiarVidas(con, "Cometa", 4));
            System.out.println("Pilotos actualizados: " + cambiarVidas(con, "Fantasma", 4));
            System.out.println("Partidas borradas: " + borrarPartidasBajas(con, 800));
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT COUNT(*) AS total FROM partida")) {
                rs.next();
                System.out.println("Partidas que quedan: " + rs.getInt("total"));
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
Pilotos actualizados: 1
Pilotos actualizados: 0
Partidas borradas: 1
Partidas que quedan: 3
```

### Línea a línea

1. `UPDATE piloto SET vidas = ? WHERE nombre = ?` cambia las vidas solo del piloto indicado.
2. `executeUpdate()` devuelve 1 para Cometa y 0 para Fantasma, que no existe. Comprueba siempre ese número.
3. `DELETE FROM partida WHERE puntos < ?` borra las partidas de menos de 800 puntos: solo la de 700.
4. `SELECT COUNT(*) AS total FROM partida` cuenta las filas que quedan. `AS total` le da nombre a la columna para leerla con `getInt("total")`.
5. Si borraras un piloto que tiene partidas, la clave ajena lo impediría: primero hay que borrar sus partidas (o usar `ON DELETE CASCADE`).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar el WHERE</strong><pre><code>UPDATE piloto SET vidas = 4;</code></pre><p>Resultado:</p><pre><code>Pilotos actualizados: 3</code></pre><p><strong>Solución:</strong> No da error, pero ha cambiado <strong>todos</strong> los pilotos. Antes de ejecutar un <code>UPDATE</code> o un <code>DELETE</code>, prueba el mismo <code>WHERE</code> en un <code>SELECT</code> para ver qué filas afecta.</p></div>

**Compruébalo.** ¿Qué devuelve `executeUpdate` con `DELETE FROM partida WHERE zona = 'Europa'` si no hay partidas en Europa?

<details markdown="1">
<summary>Ver respuesta</summary>

**0.** No es un error: simplemente no había filas que borrar.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el SQL que borra un piloto por su id.

```sql
___ FROM piloto WHERE id = ?
```

<details markdown="1">
<summary>Ver solución</summary>

```sql
DELETE FROM piloto WHERE id = ?
```

</details>

**B2.** ¿Por qué es peligroso un `UPDATE` sin `WHERE`?

<details markdown="1">
<summary>Ver solución</summary>

Porque cambia **todas** las filas de la tabla.

</details>

**B3.** Escribe el `UPDATE` que suma 100 puntos a todas las partidas de Marte.

<details markdown="1">
<summary>Ver solución</summary>

```sql
UPDATE partida SET puntos = puntos + 100 WHERE zona = 'Marte'
```

</details>

### Estándar

**E1.** Escribe `static boolean renombrar(Connection con, String viejo, String nuevo)` y úsalo para cambiar Cometa por Astra y Fantasma por Vega.

Resultado esperado:

```text
true
false
```

**E2.** Intenta borrar el piloto Rayo, que tiene partidas. Captura la `SQLException` y muestra un mensaje; después borra antes sus partidas y vuelve a intentarlo.

Resultado esperado:

```text
No se puede borrar: tiene partidas
Partidas de Rayo borradas: 2
Piloto borrado: 1
```

> El segundo ejercicio funciona porque `Bd.conectar()` activa las claves ajenas con `PRAGMA foreign_keys = ON`; comprobado en SQLite: `FOREIGN KEY constraint failed`.

### Reto (opcional)

Añade `ON DELETE CASCADE` a la clave ajena de `partida` y comprueba que al borrar un piloto se borran solas sus partidas.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n5-1" data-grupo="l08-n5"><span>Sé modificar y borrar con <code>PreparedStatement</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n5-2" data-grupo="l08-n5"><span>Sé comprobar las filas afectadas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n5-3" data-grupo="l08-n5"><span>Sé por qué el <code>WHERE</code> es tan importante.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n5-4" data-grupo="l08-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/63-consultar-con-resultset/' | relative_url }}">← Consultar y mostrar datos: ResultSet</a>
  <a href="{{ '/java/leccion08/65-inyeccion-sql-y-restricciones/' | relative_url }}">Inyección SQL e integridad →</a>
</div>
