---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Actualizar, borrar y revertir"
search_title: "Lección 09 · Actualizar, borrar y revertir"
search_description: "Los objetos que lee un EntityManager están gestionados: si los cambias dentro de una transacción, el commit guarda el cambio, sin ningún UPDATE. Para borrar, em.remove(objeto). Si algo falla, rollback() deshace todo."
permalink: /java/leccion09/72-actualizar-revertir-y-borrar/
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

# Actualizar, borrar y revertir

<div class="cla-badges"><span class="cla-badge">Nivel 5 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Actualizar un objeto guardado cambiándolo dentro de una transacción.
- Borrar objetos con `remove` y deshacer cambios con `rollback`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 y 4, y las transacciones de la lección 08.

<div class="cla-note"><strong>En una frase</strong><p>Los objetos que lee un <code>EntityManager</code> están <a href="{{ '/java/glosario/' | relative_url }}#entidad-gestionada">gestionados</a>: si los cambias dentro de una transacción, el <code>commit</code> guarda el cambio, **sin ningún <code>UPDATE</code>**. Para borrar, <code>em.remove(objeto)</code>. Si algo falla, <code>rollback()</code> deshace todo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/72.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/72.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código con las tres transacciones. En el centro, el objeto Cometa cambia de 2 a 4 vidas y el commit lo guarda; el objeto Rayo cae a una papelera con remove; y el intento de poner 12 vidas a Nova choca con la validación y una flecha rollback lo deja como estaba. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código con las tres transacciones. En el centro, el objeto Cometa cambia de 2 a 4 vidas y el commit lo guarda; el objeto Rayo cae a una papelera con remove; y el intento de poner 12 vidas a Nova choca con la validación y una flecha rollback lo deja como estaba. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Dentro de transacciones se cambian las vidas de Cometa, se borra a Rayo y se intenta un cambio no válido.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Los objetos leídos están gestionados: basta con cambiarlos y hacer <code>commit</code>. <code>remove</code> los borra. Si algo falla, <code>rollback</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Cometa con 4 vidas, los pilotos que quedan y el cambio cancelado por las 12 vidas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Para actualizar, cambia el objeto dentro de una transacción; para borrar, <code>remove</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/odb/MisionMarte.java**

```java
package arcade.odb;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;

public class MisionMarte {

    static Piloto buscar(EntityManager em, String nombre) {
        return em.createQuery("SELECT p FROM Piloto p WHERE p.nombre = :nombre", Piloto.class)
                .setParameter("nombre", nombre)
                .getSingleResult();
    }

    public static void main(String[] args) {
        EntityManagerFactory emf = Odb.abrir(true);
        EntityManager em = emf.createEntityManager();
        try {
            Datos.cargar(em);

            em.getTransaction().begin();
            Piloto cometa = buscar(em, "Cometa");
            cometa.setVidas(4);
            em.getTransaction().commit();
            System.out.println("Cometa actualizado: " + buscar(em, "Cometa"));

            em.getTransaction().begin();
            em.remove(buscar(em, "Rayo"));
            em.getTransaction().commit();
            System.out.println("Quedan: " + em.createQuery("SELECT p FROM Piloto p ORDER BY p.nombre", Piloto.class).getResultList());

            em.getTransaction().begin();
            try {
                buscar(em, "Nova").setVidas(12);
                em.getTransaction().commit();
            } catch (IllegalArgumentException e) {
                em.getTransaction().rollback();
                System.out.println("Cambio cancelado: " + e.getMessage());
            }
        } finally {
            em.close();
            emf.close();
        }
    }
}
```

Usa también `Piloto.java` y `Datos.java` del nivel 4. Guarda los archivos en `src/main/java/arcade/odb/` del proyecto del nivel 2 (sustituye los anteriores) y ejecuta, desde la carpeta del proyecto:

```text
mvn -q compile exec:java
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código de ObjectDB se ha compilado con JDK 21 contra un sustituto mínimo de la API Jakarta Persistence, pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar ObjectDB. Las salidas que se muestran son las que corresponden a la lógica del programa. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
Cometa actualizado: Cometa (4 vidas)
Quedan: [Cometa (4 vidas), Nova (5 vidas)]
Cambio cancelado: vidas fuera de rango: 12
```

### Línea a línea

1. `buscar(em, "Cometa")` devuelve un objeto **gestionado** por el `EntityManager`.
2. `cometa.setVidas(4)` cambia el objeto en memoria. Como está gestionado y hay una transacción activa, el `commit` guarda el cambio en la base de datos.
3. `em.remove(...)` borra el objeto de la base de datos al hacer `commit`.
4. `setVidas(12)` lanza `IllegalArgumentException` por la validación de la entidad. El `catch` llama a `rollback()` y no se guarda nada.
5. Validar en la entidad protege los datos, igual que las restricciones `CHECK` de la lección 08.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Cambiar un objeto fuera de una transacción</strong><pre><code>Piloto nova = buscar(em, "Nova");
nova.setVidas(6);   // sin begin() ni commit()</code></pre><p>Resultado:</p><pre><code>(el objeto cambia en memoria, pero el cambio no se guarda en la base de datos)</code></pre><p><strong>Solución:</strong> No da error. Para que un cambio sea permanente, hazlo entre <code>begin()</code> y <code>commit()</code>.</p></div>

**Compruébalo.** Tras el `rollback`, ¿cuántas vidas tiene Nova?

<details markdown="1">
<summary>Ver respuesta</summary>

**5.** La excepción salta antes de cambiar el atributo y, además, el `rollback` deshace la transacción.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para borrar el objeto.

```java
em.___(buscar(em, "Rayo"));
```

<details markdown="1">
<summary>Ver solución</summary>

```java
em.remove(buscar(em, "Rayo"));
```

</details>

**B2.** ¿Hace falta escribir un `UPDATE` para guardar el cambio de vidas?

<details markdown="1">
<summary>Ver solución</summary>

**No.** Basta con cambiar el objeto gestionado dentro de una transacción y hacer `commit`.

</details>

**B3.** Escribe la transacción que da 6 vidas a Nova.

<details markdown="1">
<summary>Ver solución</summary>

```java
em.getTransaction().begin();
buscar(em, "Nova").setVidas(6);
em.getTransaction().commit();
```

</details>

### Estándar

**E1.** Da una vida más a todos los pilotos en una sola transacción, recorriendo la lista de una consulta. Muestra la lista ordenada por nombre.

Resultado esperado:

```text
[Cometa (3 vidas), Nova (6 vidas), Rayo (4 vidas)]
```

**E2.** Borra todos los pilotos con menos de 3 vidas con una consulta y `remove` en un bucle, dentro de una transacción, y muestra cuántos quedan.

Resultado esperado:

```text
Quedan: 2
```

> Los dos ejercicios empiezan desde los datos de `Datos.cargar`: Rayo 3, Nova 5 y Cometa 2.

### Reto (opcional)

Investiga la diferencia entre `persist` y `merge`: crea un `EntityManager`, lee un piloto, ciérralo, cambia el objeto y guárdalo con `merge` en otro `EntityManager`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n5-1" data-grupo="l09-n5"><span>Sé actualizar un objeto gestionado.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n5-2" data-grupo="l09-n5"><span>Sé borrar con <code>remove</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n5-3" data-grupo="l09-n5"><span>Sé deshacer con <code>rollback</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n5-4" data-grupo="l09-n5"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n5" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/71-buscar-por-identidad-y-consulta/' | relative_url }}">← Recuperar objetos: find y JPQL</a>
  <a href="{{ '/java/leccion09/73-tipos-estructurados-y-compuestos/' | relative_url }}">Tipos estructurados: @Embeddable y enum →</a>
</div>
