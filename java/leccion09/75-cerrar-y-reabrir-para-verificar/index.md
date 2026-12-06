---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Cerrar, reabrir y verificar"
search_title: "Lección 09 · Cerrar, reabrir y verificar"
search_description: "La persistencia significa que los datos sobreviven al programa. Para comprobarlo hay que cerrar la base de datos y volver a abrirla. Un DAO que abre un EntityManager corto para cada operación es la forma habitual de organizar el acceso: cada método es una unidad de trabajo completa."
permalink: /java/leccion09/75-cerrar-y-reabrir-para-verificar/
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

# Cerrar, reabrir y verificar

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Organizar el acceso a ObjectDB en un DAO que abre y cierra un `EntityManager` por operación.
- Comprobar la persistencia cerrando y volviendo a abrir la base de datos.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 2 a 7 y el DAO de la lección 08.

<div class="cla-note"><strong>En una frase</strong><p>La <a href="{{ '/java/glosario/' | relative_url }}#persistencia">persistencia</a> significa que los datos sobreviven al programa. Para comprobarlo hay que <strong>cerrar</strong> la base de datos y <strong>volver a abrirla</strong>. Un DAO que abre un <code>EntityManager</code> corto para cada operación es la forma habitual de organizar el acceso: cada método es una unidad de trabajo completa.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/75.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/75.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase HangarDao y el main. En el centro, una línea de tiempo: primera ejecución, Rayo se guarda y la base se cierra con un candado; después se reabre y Rayo sigue allí con su partida; en una segunda ejecución el DAO lo encuentra y no lo repite. A la derecha, la salida de las dos ejecuciones." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase HangarDao y el main. En el centro, una línea de tiempo: primera ejecución, Rayo se guarda y la base se cierra con un candado; después se reabre y Rayo sigue allí con su partida; en una segunda ejecución el DAO lo encuentra y no lo repite. A la derecha, la salida de las dos ejecuciones.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un DAO abre y cierra un <code>EntityManager</code> en cada operación. <code>main</code> guarda a Rayo la primera vez y después reabre la base de datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Al cerrar y volver a abrir, los objetos siguen ahí: es la persistencia. En la segunda ejecución, Rayo ya existe y no se repite.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Rayo guardado (o ya guardado), Rayo con 3 vidas tras reabrir y 1 partida en total.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Lo guardado sobrevive al programa: ciérralo, ábrelo de nuevo y compruébalo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/odb/HangarDao.java**

```java
package arcade.odb;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import java.util.List;
import java.util.Optional;

/**
 * Acceso a los pilotos guardados en ObjectDB. Cada operación abre y cierra su EntityManager.
 */
public class HangarDao {

    private final EntityManagerFactory emf;

    public HangarDao(EntityManagerFactory emf) {
        this.emf = emf;
    }

    public void guardar(Piloto piloto) {
        EntityManager em = emf.createEntityManager();
        try {
            em.getTransaction().begin();
            em.persist(piloto);
            em.getTransaction().commit();
        } finally {
            if (em.getTransaction().isActive()) {
                em.getTransaction().rollback();
            }
            em.close();
        }
    }

    public Optional<Piloto> buscar(String nombre) {
        EntityManager em = emf.createEntityManager();
        try {
            List<Piloto> encontrados = em.createQuery("SELECT p FROM Piloto p WHERE p.nombre = :nombre", Piloto.class)
                    .setParameter("nombre", nombre)
                    .getResultList();
            return encontrados.stream().findFirst();
        } finally {
            em.close();
        }
    }

    public long contarPartidas() {
        EntityManager em = emf.createEntityManager();
        try {
            return em.createQuery("SELECT COUNT(pa) FROM Partida pa", Long.class).getSingleResult();
        } finally {
            em.close();
        }
    }
}
```

**src/main/java/arcade/odb/MisionMarte.java**

```java
package arcade.odb;

import jakarta.persistence.EntityManagerFactory;

public class MisionMarte {
    public static void main(String[] args) {
        EntityManagerFactory emf = Odb.abrir(false);
        try {
            HangarDao dao = new HangarDao(emf);
            if (dao.buscar("Rayo").isEmpty()) {
                Piloto rayo = new Piloto("Rayo", 3);
                rayo.anadirPartida(1250, "Marte");
                dao.guardar(rayo);
                System.out.println("Primera ejecucion: Rayo guardado");
            } else {
                System.out.println("Rayo ya estaba guardado de antes");
            }
        } finally {
            emf.close();
        }

        emf = Odb.abrir(false);
        try {
            HangarDao dao = new HangarDao(emf);
            System.out.println("Tras reabrir: " + dao.buscar("Rayo").map(p -> p.getNombre() + " con " + p.getVidas() + " vidas").orElse("no esta"));
            System.out.println("Partidas en total: " + dao.contarPartidas());
        } finally {
            emf.close();
        }
    }
}
```

Usa también `Odb.java`, `Piloto.java` y `Partida.java` del nivel 7. Ejecuta **dos veces** `mvn -q compile exec:java`.

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código de ObjectDB se ha compilado con JDK 21 contra un sustituto mínimo de la API Jakarta Persistence, pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar ObjectDB. Las salidas que se muestran son las que corresponden a la lógica del programa. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
Primera ejecucion: Rayo guardado
Tras reabrir: Rayo con 3 vidas
Partidas en total: 1
```

La segunda vez que lo ejecutas, la primera línea es `Rayo ya estaba guardado de antes`: los datos siguen en `hangar.odb`. Este nivel abre la base de datos sin `;drop`; si vienes del nivel 7, ejecuta una vez para que se cree a Rayo de nuevo.

### Línea a línea

1. `HangarDao` recibe la `EntityManagerFactory` y crea un `EntityManager` nuevo en cada método, que cierra en el `finally`.
2. `guardar` hace la transacción completa; si algo falla antes del `commit`, el `finally` hace `rollback`.
3. `buscar` usa `getResultList()` y lo convierte en un `Optional`: no lanza excepción si el piloto no existe.
4. `main` abre la base de datos **sin** `;drop`, así que conserva lo guardado en ejecuciones anteriores.
5. Entre los dos bloques se cierra la factoría y se crea otra: es como cerrar el programa y volver a abrirlo.
6. Al mostrar el piloto se usan solo `getNombre()` y `getVidas()`: con el `EntityManager` cerrado, es más seguro no recorrer listas que quizá no se cargaron.

### JDBC (lección 08) y JPA con ObjectDB

| Tarea | JDBC | JPA |
|---|---|---|
| Guardar | `INSERT` con `PreparedStatement` | `em.persist(objeto)` |
| Buscar por clave | `SELECT ... WHERE id = ?` | `em.find(Clase.class, id)` |
| Consultar | SQL y `ResultSet` | JPQL y `List<Clase>` |
| Actualizar | `UPDATE` | Cambiar el objeto gestionado y `commit` |
| Borrar | `DELETE` | `em.remove(objeto)` |
| Relaciones | Claves ajenas y `JOIN` | `@OneToMany`, `@ManyToOne` y navegación |
| Transacciones | `setAutoCommit(false)`, `commit`, `rollback` | `getTransaction().begin()`, `commit`, `rollback` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar un objeto después de cerrar su EntityManager</strong><pre><code>Piloto rayo = dao.buscar("Rayo").orElseThrow();
rayo.getPartidas().size();   // EntityManager ya cerrado</code></pre><p>Resultado:</p><pre><code>(según la configuración, la lista puede llegar vacía o dar un error al cargarla)</code></pre><p><strong>Solución:</strong> Las listas de las relaciones <code>@OneToMany</code> se cargan cuando se usan (carga perezosa). Úsalas mientras el <code>EntityManager</code> está abierto, o haz la consulta que necesitas dentro del DAO.</p></div>

**Compruébalo.** ¿Por qué el ejemplo no usa `;drop` en la URL?

<details markdown="1">
<summary>Ver respuesta</summary>

**Porque quiere comprobar la persistencia:** con `;drop` borraría lo guardado en la ejecución anterior.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para cerrar el `EntityManager` pase lo que pase.

```java
EntityManager em = emf.createEntityManager();
try {
    ...
} ___ {
    em.close();
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
EntityManager em = emf.createEntityManager();
try {
    ...
} finally {
    em.close();
}
```

</details>

**B2.** ¿Qué devuelve `dao.buscar("Fantasma")`?

<details markdown="1">
<summary>Ver solución</summary>

Un **`Optional` vacío**.

</details>

**B3.** Escribe la llamada que muestra el número de partidas guardadas.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println(dao.contarPartidas());
```

</details>

### Estándar

**E1.** Añade al DAO `List<String> nombres()` y muestra los pilotos guardados tras reabrir. Ejecuta tres veces: ¿cuántos Rayo aparecen?

Resultado esperado:

```text
[Rayo]
```

**E2.** Añade al DAO `boolean borrar(String nombre)` (con cascada). Borra a Rayo, cierra, reabre y comprueba que ya no está y que no quedan partidas.

Resultado esperado:

```text
Tras reabrir: no esta
Partidas en total: 0
```

> En el primer ejercicio sale un solo Rayo porque `main` comprueba si ya existe antes de guardarlo.

### Reto (opcional)

Compara la práctica de la lección 08 con la de esta lección: cuenta las líneas de cada DAO y explica qué ventajas e inconvenientes ves en cada enfoque.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n8-1" data-grupo="l09-n8"><span>Sé organizar el acceso a ObjectDB en un DAO.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n8-2" data-grupo="l09-n8"><span>Sé comprobar la persistencia cerrando y reabriendo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n8-3" data-grupo="l09-n8"><span>Sé comparar JDBC y JPA.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n8-4" data-grupo="l09-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/74-guardar-objetos-relacionados/' | relative_url }}">← Objetos relacionados: @OneToMany y @ManyToOne</a>
  <a href="{{ '/java/leccion09/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
