---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Recuperar objetos: find y JPQL"
search_title: "Lección 09 · Recuperar objetos: find y JPQL"
search_description: "Hay dos formas de recuperar objetos: em.find(Piloto.class, id) busca uno por su identidad, y una consulta JPQL busca por cualquier condición. JPQL se parece a SQL, pero trabaja con clases y atributos: SELECT p FROM Piloto p WHERE p.vidas >= :minimo. Los parámetros con nombre (:minimo) se rellenan con setParameter."
permalink: /java/leccion09/71-buscar-por-identidad-y-consulta/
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

# Recuperar objetos: find y JPQL

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Recuperar un objeto por su identificador con `find`.
- Escribir consultas JPQL con parámetros, `ORDER BY` y funciones como `COUNT` y `SUM`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 3 y el SQL de la lección 08.

<div class="cla-note"><strong>En una frase</strong><p>Hay dos formas de recuperar objetos: <code>em.find(Piloto.class, id)</code> busca uno por su identidad, y una consulta <a href="{{ '/java/glosario/' | relative_url }}#jpql">JPQL</a> busca por cualquier condición. JPQL se parece a SQL, pero trabaja con <strong>clases y atributos</strong>: <code>SELECT p FROM Piloto p WHERE p.vidas &gt;= :minimo</code>. Los parámetros con nombre (<code>:minimo</code>) se rellenan con <code>setParameter</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/71.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/71.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la consulta JPQL, la búsqueda con find y la suma. En el centro, dos caminos: una lupa JPQL filtra los pilotos con 3 vidas o más y devuelve Nova y Rayo; una llave con el id de Nova abre directamente su objeto, que es el mismo que ya estaba en memoria. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la consulta JPQL, la búsqueda con find y la suma. En el centro, dos caminos: una lupa JPQL filtra los pilotos con 3 vidas o más y devuelve Nova y Rayo; una llave con el id de Nova abre directamente su objeto, que es el mismo que ya estaba en memoria. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una consulta JPQL con un parámetro, una búsqueda por id con <code>find</code> y una suma con <code>SUM</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>JPQL se parece a SQL, pero habla de clases y atributos (<code>Piloto p</code>, <code>p.vidas</code>), no de tablas y columnas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Los pilotos con 3 vidas o más, el piloto encontrado por id, que es el mismo objeto, y el total de vidas: 10.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Se recuperan objetos por su id con <code>find</code> o con consultas JPQL que hablan de clases.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/odb/Datos.java**

```java
package arcade.odb;

import jakarta.persistence.EntityManager;

/**
 * Carga los pilotos de ejemplo en una base de datos vacía.
 */
public final class Datos {

    private Datos() {
    }

    public static void cargar(EntityManager em) {
        em.getTransaction().begin();
        em.persist(new Piloto("Rayo", 3));
        em.persist(new Piloto("Nova", 5));
        em.persist(new Piloto("Cometa", 2));
        em.getTransaction().commit();
    }
}
```

**src/main/java/arcade/odb/MisionMarte.java**

```java
package arcade.odb;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.TypedQuery;
import java.util.List;

public class MisionMarte {
    public static void main(String[] args) {
        EntityManagerFactory emf = Odb.abrir(true);
        EntityManager em = emf.createEntityManager();
        try {
            Datos.cargar(em);

            TypedQuery<Piloto> consulta = em.createQuery(
                    "SELECT p FROM Piloto p WHERE p.vidas >= :minimo ORDER BY p.nombre", Piloto.class);
            consulta.setParameter("minimo", 3);
            List<Piloto> veteranos = consulta.getResultList();
            System.out.println("Con 3 vidas o mas: " + veteranos);

            Piloto nova = em.createQuery("SELECT p FROM Piloto p WHERE p.nombre = :nombre", Piloto.class)
                    .setParameter("nombre", "Nova")
                    .getSingleResult();
            Piloto mismo = em.find(Piloto.class, nova.getId());
            System.out.println("find por id: " + mismo);
            System.out.println("Es el mismo objeto: " + (mismo == nova));

            Long total = em.createQuery("SELECT SUM(p.vidas) FROM Piloto p", Long.class).getSingleResult();
            System.out.println("Vidas en el hangar: " + total);
        } finally {
            em.close();
            emf.close();
        }
    }
}
```

Usa también el `Piloto.java` del nivel 3. Guarda los archivos en `src/main/java/arcade/odb/` del proyecto del nivel 2 (sustituye los anteriores) y ejecuta, desde la carpeta del proyecto:

```text
mvn -q compile exec:java
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código de ObjectDB se ha compilado con JDK 21 contra un sustituto mínimo de la API Jakarta Persistence, pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar ObjectDB. Las salidas que se muestran son las que corresponden a la lógica del programa. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
Con 3 vidas o mas: [Nova (5 vidas), Rayo (3 vidas)]
find por id: Nova (5 vidas)
Es el mismo objeto: true
Vidas en el hangar: 10
```

### Línea a línea

1. `Datos.cargar(em)` guarda los tres pilotos de ejemplo en la base de datos vacía.
2. `SELECT p FROM Piloto p` habla de la **clase** `Piloto`, no de una tabla. `p` es una variable que recorre los objetos y `p.vidas`, su atributo.
3. `:minimo` es un **parámetro con nombre**; `setParameter("minimo", 3)` le da valor. Como `PreparedStatement`, evita la inyección.
4. `createQuery(..., Piloto.class)` devuelve una `TypedQuery<Piloto>`: `getResultList()` da una lista y `getSingleResult()`, un solo objeto.
5. `em.find(Piloto.class, nova.getId())` busca por identidad. Como Nova ya estaba cargada en este `EntityManager`, devuelve **el mismo objeto**.
6. `SELECT SUM(p.vidas) FROM Piloto p` devuelve un `Long`: 3 + 5 + 2 = 10.

### SQL y JPQL, frente a frente

| SQL (lección 08) | JPQL |
|---|---|
| `SELECT * FROM piloto WHERE vidas >= ?` | `SELECT p FROM Piloto p WHERE p.vidas >= :minimo` |
| `SELECT COUNT(*) FROM piloto` | `SELECT COUNT(p) FROM Piloto p` |
| `... JOIN piloto p ON p.id = pa.piloto_id` | `pa.piloto.nombre` (se navega por la relación, nivel 7) |
| Devuelve filas (`ResultSet`) | Devuelve objetos (`List<Piloto>`) |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Esperar un resultado que no existe</strong><pre><code>em.createQuery("SELECT p FROM Piloto p WHERE p.nombre = :nombre", Piloto.class)
    .setParameter("nombre", "Fantasma").getSingleResult();</code></pre><p>Resultado:</p><pre><code>jakarta.persistence.NoResultException: ...</code></pre><p><strong>Solución:</strong> <code>getSingleResult()</code> exige exactamente un resultado. Si puede no haberlo, usa <code>getResultList()</code> y comprueba si está vacía, o conviértelo en un <code>Optional</code> (nivel 8).</p></div>

**Compruébalo.** ¿Qué devuelve `em.find(Piloto.class, 999L)` si no existe ningún objeto con ese id?

<details markdown="1">
<summary>Ver respuesta</summary>

**`null`.** `find` no lanza excepción: devuelve `null` si no lo encuentra.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el parámetro con nombre.

```java
consulta.setParameter("___", 3);  // para WHERE p.vidas >= :minimo
```

<details markdown="1">
<summary>Ver solución</summary>

```java
consulta.setParameter("minimo", 3);
```

</details>

**B2.** ¿En qué se diferencia `p.vidas` en JPQL de `vidas` en SQL?

<details markdown="1">
<summary>Ver solución</summary>

En JPQL es el **atributo** de la clase; en SQL es una **columna** de la tabla.

</details>

**B3.** Escribe la consulta JPQL que devuelve los pilotos ordenados por vidas, de más a menos.

<details markdown="1">
<summary>Ver solución</summary>

```sql
SELECT p FROM Piloto p ORDER BY p.vidas DESC
```

</details>

### Estándar

**E1.** Muestra los nombres de los pilotos con menos de 4 vidas con `SELECT p.nombre FROM Piloto p WHERE ...` y `String.class`.

Resultado esperado:

```text
[Rayo, Cometa]
```

**E2.** Calcula la media de vidas con `AVG(p.vidas)` (devuelve un `Double`) y muestra el piloto con más vidas con `ORDER BY` y `setMaxResults(1)`.

Resultado esperado:

```text
Media: 3.3333333333333335
Mas vidas: Nova (5 vidas)
```

> En el primer ejercicio, sin `ORDER BY` el orden lo decide la base de datos; añade `ORDER BY p.nombre` si quieres uno fijo (saldría `[Cometa, Rayo]`).

### Reto (opcional)

Escribe una consulta que devuelva, en una sola fila, el número de pilotos y la suma de sus vidas: `SELECT COUNT(p), SUM(p.vidas) FROM Piloto p` con `Object[].class`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n4-1" data-grupo="l09-n4"><span>Sé recuperar un objeto con <code>find</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n4-2" data-grupo="l09-n4"><span>Sé escribir consultas JPQL con parámetros.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n4-3" data-grupo="l09-n4"><span>Sé usar <code>COUNT</code> y <code>SUM</code> en JPQL.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n4-4" data-grupo="l09-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/70-guardar-objetos-con-persist/' | relative_url }}">← Guardar objetos: @Entity y persist</a>
  <a href="{{ '/java/leccion09/72-actualizar-revertir-y-borrar/' | relative_url }}">Actualizar, borrar y revertir →</a>
</div>
