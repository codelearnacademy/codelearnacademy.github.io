---
layout: lesson
route: java
lesson_id: leccion08
lesson_number: "08"
title: "Transacciones: commit y rollback"
search_title: "Lección 08 · Transacciones: commit y rollback"
search_description: "Una transacción agrupa varios cambios que deben hacerse todos o ninguno. Por defecto, JDBC confirma cada sentencia sola (autocommit). Con setAutoCommit(false) empiezas una transacción; commit() guarda los cambios juntos y rollback() los deshace si algo falla."
permalink: /java/leccion08/67-confirmar-y-revertir-transacciones/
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

# Transacciones: commit y rollback

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Agrupar varias sentencias en una transacción con `setAutoCommit(false)`.
- Confirmar con `commit` o deshacer con `rollback` para mantener la consistencia.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 5 y 6.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#transaccion">transacción</a> agrupa varios cambios que deben hacerse <strong>todos o ninguno</strong>. Por defecto, JDBC confirma cada sentencia sola (<em>autocommit</em>). Con <code>setAutoCommit(false)</code> empiezas una transacción; <code>commit()</code> guarda los cambios juntos y <code>rollback()</code> los deshace si algo falla.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/67.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/67.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el método transferirVidas. En el centro, dos intentos: en el primero, Rayo pierde una vida, pero el destino Fantasma no existe, y una flecha de rollback devuelve la vida a Rayo; en el segundo, Rayo pasa 2 vidas a Nova y un sello commit guarda los dos cambios. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el método transferirVidas. En el centro, dos intentos: en el primero, Rayo pierde una vida, pero el destino Fantasma no existe, y una flecha de rollback devuelve la vida a Rayo; en el segundo, Rayo pasa 2 vidas a Nova y un sello commit guarda los dos cambios. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>transferirVidas</code> hace dos <code>UPDATE</code> dentro de una transacción, con <code>setAutoCommit(false)</code>, <code>commit</code> y <code>rollback</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Si el segundo cambio falla, <code>rollback</code> deshace también el primero. Si los dos van bien, <code>commit</code> los guarda juntos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La primera transferencia se cancela y las vidas no cambian; la segunda se confirma: Rayo 1 y Nova 7.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una transacción es todo o nada: o se guardan todos los cambios o ninguno.</p>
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

public class MisionMarte {

    static void transferirVidas(Connection con, String origen, String destino, int cantidad) throws SQLException {
        String sql = "UPDATE piloto SET vidas = vidas + ? WHERE nombre = ?";
        con.setAutoCommit(false);
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setInt(1, -cantidad);
            ps.setString(2, origen);
            ps.executeUpdate();
            ps.setInt(1, cantidad);
            ps.setString(2, destino);
            if (ps.executeUpdate() == 0) {
                throw new SQLException("piloto no encontrado: " + destino);
            }
            con.commit();
            System.out.println("Transferencia de " + cantidad + ": confirmada");
        } catch (SQLException e) {
            con.rollback();
            System.out.println("Transferencia de " + cantidad + ": cancelada (" + e.getMessage() + ")");
        } finally {
            con.setAutoCommit(true);
        }
    }

    static void mostrar(Connection con) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("SELECT nombre, vidas FROM piloto WHERE nombre IN ('Rayo', 'Nova') ORDER BY nombre DESC");
             ResultSet rs = ps.executeQuery()) {
            StringBuilder linea = new StringBuilder();
            while (rs.next()) {
                linea.append(rs.getString("nombre")).append(": ").append(rs.getInt("vidas")).append("  ");
            }
            System.out.println(linea.toString().strip());
        }
    }

    public static void main(String[] args) {
        try (Connection con = Bd.conectar()) {
            Bd.reiniciar(con, true);
            mostrar(con);
            transferirVidas(con, "Rayo", "Fantasma", 1);
            mostrar(con);
            transferirVidas(con, "Rayo", "Nova", 2);
            mostrar(con);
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
Rayo: 3  Nova: 5
Transferencia de 1: cancelada (piloto no encontrado: Fantasma)
Rayo: 3  Nova: 5
Transferencia de 2: confirmada
Rayo: 1  Nova: 7
```

### Línea a línea

1. `con.setAutoCommit(false)` empieza una transacción: los cambios no son definitivos hasta el `commit`.
2. El primer `UPDATE` quita vidas al origen y el segundo se las da al destino. Los dos forman una sola operación.
3. Si el destino no existe, el segundo `UPDATE` cambia 0 filas y lanzamos una `SQLException`. El `catch` llama a `rollback()`: Rayo recupera la vida que había perdido.
4. Si todo va bien, `commit()` guarda los dos cambios a la vez. Nadie verá nunca a Rayo con una vida menos sin que Nova la tenga.
5. En el `finally` se vuelve a `setAutoCommit(true)`, para que la conexión quede como estaba.
6. Si un `UPDATE` incumple una restricción (por ejemplo, dejar a Rayo con 0 vidas), la `SQLException` llega al mismo `catch` y también se deshace todo.

### Las propiedades ACID

| Propiedad | Significa | En el ejemplo |
|---|---|---|
| **A**tomicidad | Todo o nada | O se mueven las vidas o no se mueve ninguna |
| **C**onsistencia | Los datos siempre cumplen las reglas | Nunca hay vidas fuera de 1 a 9 |
| A**i**slamiento | Las transacciones no se pisan | Otro programa no ve el estado intermedio |
| **D**urabilidad | Lo confirmado no se pierde | Tras el `commit`, sigue ahí al cerrar y volver a abrir |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar el commit</strong><pre><code>con.setAutoCommit(false);
ps.executeUpdate();
// sin con.commit()
con.close();</code></pre><p>Resultado:</p><pre><code>(los cambios no se guardan: al cerrar la conexión sin commit, se descartan)</code></pre><p><strong>Solución:</strong> Con <code>autoCommit</code> desactivado, nada es definitivo hasta llamar a <code>commit()</code>. Llama a <code>commit</code> cuando todo haya ido bien y a <code>rollback</code> en el <code>catch</code>.</p></div>

**Compruébalo.** Si quitas el `rollback()` del `catch`, ¿con cuántas vidas queda Rayo tras la primera transferencia?

<details markdown="1">
<summary>Ver respuesta</summary>

**Depende de lo que pase después**, y ese es el problema: el primer `UPDATE` queda pendiente y el siguiente `commit` lo guardaría. Rayo perdería una vida sin que nadie la recibiera.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para empezar una transacción.

```java
con.___(false);
```

<details markdown="1">
<summary>Ver solución</summary>

```java
con.setAutoCommit(false);
```

</details>

**B2.** ¿Qué método deshace los cambios de la transacción?

<details markdown="1">
<summary>Ver solución</summary>

**`rollback()`**.

</details>

**B3.** ¿Qué significa la A de ACID?

<details markdown="1">
<summary>Ver solución</summary>

**Atomicidad**: todos los cambios de la transacción o ninguno.

</details>

### Estándar

**E1.** Transfiere 3 vidas de Rayo a Nova. Rayo se quedaría con 0, lo que incumple el `CHECK`. ¿Qué muestra el programa? ¿Cambia algo?

Resultado esperado:

```text
Transferencia de 3: cancelada (...CHECK constraint failed: vidas BETWEEN 1 AND 9...)
Rayo: 3  Nova: 5
```

**E2.** Escribe `static void registrarPartida(Connection con, String piloto, int puntos)` que, en una transacción, inserte la partida y sume 1 vida al piloto. Pruébalo con Cometa y 500 puntos.

Resultado esperado:

```text
Partida registrada
Cometa: 3 vidas
```

> En el primer ejercicio, el texto exacto del mensaje depende del driver; la parte `CHECK constraint failed: vidas BETWEEN 1 AND 9` es la de SQLite, comprobada al preparar el material.

### Reto (opcional)

Cierra el programa, vuelve a abrirlo sin `Bd.reiniciar` y comprueba que las vidas confirmadas siguen ahí (durabilidad) y que las de la transferencia cancelada no cambiaron.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l08-n8-1" data-grupo="l08-n8"><span>Sé agrupar cambios en una transacción.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n8-2" data-grupo="l08-n8"><span>Sé usar <code>commit</code> y <code>rollback</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n8-3" data-grupo="l08-n8"><span>Sé explicar qué es la atomicidad.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l08-n8-4" data-grupo="l08-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l08-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion08/66-encapsular-el-acceso-en-un-dao/' | relative_url }}">← Encapsular el acceso en un DAO</a>
  <a href="{{ '/java/leccion08/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
