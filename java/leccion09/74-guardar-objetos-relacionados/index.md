---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Objetos relacionados: @OneToMany y @ManyToOne"
search_title: "Lección 09 · Objetos relacionados: @OneToMany y @ManyToOne"
search_description: "Un piloto tiene muchas partidas y cada partida es de un piloto: es una relación uno a muchos. En el piloto se marca la lista con @OneToMany y en la partida, la referencia con @ManyToOne. Con cascade = CascadeType.ALL, guardar o borrar el piloto hace lo mismo con sus partidas."
permalink: /java/leccion09/74-guardar-objetos-relacionados/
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

# Objetos relacionados: @OneToMany y @ManyToOne

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Relacionar entidades con `@OneToMany` y `@ManyToOne`, y guardar en cascada.
- Consultar navegando por las relaciones con JPQL.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los niveles 3 a 6 y las listas de la lección 06.

<div class="cla-note"><strong>En una frase</strong><p>Un piloto tiene muchas partidas y cada partida es de un piloto: es una <a href="{{ '/java/glosario/' | relative_url }}#relacion">relación uno a muchos</a>. En el piloto se marca la lista con <code>@OneToMany</code> y en la partida, la referencia con <code>@ManyToOne</code>. Con <code>cascade = CascadeType.ALL</code>, guardar o borrar el piloto hace lo mismo con sus partidas.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/74.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/74.svg' | relative_url }}" alt="Tres paneles. A la izquierda, las clases Piloto, con su lista de partidas, y Partida, con su piloto. En el centro, Rayo con dos partidas y Nova con una, unidas por flechas en los dos sentidos; un solo persist de cada piloto guarda en cascada las tres partidas; una consulta navega desde la partida hasta el nombre del piloto. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, las clases Piloto, con su lista de partidas, y Partida, con su piloto. En el centro, Rayo con dos partidas y Nova con una, unidas por flechas en los dos sentidos; un solo persist de cada piloto guarda en cascada las tres partidas; una consulta navega desde la partida hasta el nombre del piloto. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un <code>Piloto</code> tiene una lista de <code>Partida</code> (<code>@OneToMany</code>) y cada partida apunta a su piloto (<code>@ManyToOne</code>).</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Con <code>cascade = ALL</code>, guardar el piloto guarda también sus partidas. JPQL navega por la relación con <code>pa.piloto.nombre</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>3 partidas guardadas, los pilotos de Marte, los puntos de Rayo y su primera partida.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Las relaciones entre objetos se guardan y se consultan navegando de un objeto a otro.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/odb/Piloto.java**

```java
package arcade.odb;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import java.util.ArrayList;
import java.util.List;

/**
 * Piloto con sus partidas: una relación uno a muchos.
 */
@Entity
public class Piloto {

    @Id
    @GeneratedValue
    private long id;

    private String nombre;
    private int vidas;

    @OneToMany(mappedBy = "piloto", cascade = CascadeType.ALL)
    private List<Partida> partidas = new ArrayList<>();

    protected Piloto() {
    }

    public Piloto(String nombre, int vidas) {
        this.nombre = nombre;
        this.vidas = vidas;
    }

    public void anadirPartida(int puntos, String zona) {
        partidas.add(new Partida(this, puntos, zona));
    }

    public String getNombre() {
        return nombre;
    }

    public int getVidas() {
        return vidas;
    }

    public List<Partida> getPartidas() {
        return List.copyOf(partidas);
    }

    @Override
    public String toString() {
        return nombre + " (" + partidas.size() + " partidas)";
    }
}
```

**src/main/java/arcade/odb/Partida.java**

```java
package arcade.odb;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

/**
 * Partida jugada por un piloto: el lado «muchos» de la relación.
 */
@Entity
public class Partida {

    @Id
    @GeneratedValue
    private long id;

    @ManyToOne
    private Piloto piloto;

    private int puntos;
    private String zona;

    protected Partida() {
    }

    Partida(Piloto piloto, int puntos, String zona) {
        this.piloto = piloto;
        this.puntos = puntos;
        this.zona = zona;
    }

    public Piloto getPiloto() {
        return piloto;
    }

    public int getPuntos() {
        return puntos;
    }

    public String getZona() {
        return zona;
    }
}
```

**src/main/java/arcade/odb/MisionMarte.java**

```java
package arcade.odb;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;

public class MisionMarte {
    public static void main(String[] args) {
        EntityManagerFactory emf = Odb.abrir(true);
        EntityManager em = emf.createEntityManager();
        try {
            Piloto rayo = new Piloto("Rayo", 3);
            rayo.anadirPartida(1250, "Marte");
            rayo.anadirPartida(700, "Luna");
            Piloto nova = new Piloto("Nova", 5);
            nova.anadirPartida(1430, "Marte");

            em.getTransaction().begin();
            em.persist(rayo);
            em.persist(nova);
            em.getTransaction().commit();

            System.out.println("Partidas guardadas: "
                    + em.createQuery("SELECT COUNT(pa) FROM Partida pa", Long.class).getSingleResult());
            System.out.println("Pilotos de Marte: " + em.createQuery(
                    "SELECT DISTINCT pa.piloto.nombre FROM Partida pa WHERE pa.zona = :zona ORDER BY pa.piloto.nombre", String.class)
                    .setParameter("zona", "Marte")
                    .getResultList());
            System.out.println("Puntos de Rayo: " + em.createQuery(
                    "SELECT SUM(pa.puntos) FROM Partida pa WHERE pa.piloto.nombre = :nombre", Long.class)
                    .setParameter("nombre", "Rayo")
                    .getSingleResult());
            Piloto leido = em.createQuery("SELECT p FROM Piloto p WHERE p.nombre = 'Rayo'", Piloto.class).getSingleResult();
            System.out.println("Desde el piloto: " + leido + ", la primera en " + leido.getPartidas().get(0).getZona());
        } finally {
            em.close();
            emf.close();
        }
    }
}
```

Guarda los archivos en `src/main/java/arcade/odb/` del proyecto del nivel 2 (sustituye los anteriores) y ejecuta, desde la carpeta del proyecto:

```text
mvn -q compile exec:java
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código de ObjectDB se ha compilado con JDK 21 contra un sustituto mínimo de la API Jakarta Persistence, pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar ObjectDB. Las salidas que se muestran son las que corresponden a la lógica del programa. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
Partidas guardadas: 3
Pilotos de Marte: [Nova, Rayo]
Puntos de Rayo: 1950
Desde el piloto: Rayo (2 partidas), la primera en Marte
```

### Línea a línea

1. `@OneToMany(mappedBy = "piloto", cascade = CascadeType.ALL)` declara la lista de partidas. `mappedBy` indica que la relación la guarda el atributo `piloto` de `Partida`.
2. `@ManyToOne private Piloto piloto;` es el otro lado: cada partida sabe de quién es.
3. `anadirPartida` crea la partida con `this` como piloto y la añade a la lista: así los dos lados quedan coherentes.
4. Gracias a la **cascada**, `em.persist(rayo)` guarda también sus dos partidas.
5. `pa.piloto.nombre` navega por la relación: es el equivalente al `JOIN` de la lección 08, sin claves ni `ON`.
6. `getPartidas()` devuelve una copia inmutable (`List.copyOf`): desde fuera nadie puede cambiar la lista sin pasar por `anadirPartida`.

### Tipos de relación

| Relación | Anotación | Ejemplo |
|---|---|---|
| Uno a uno | `@OneToOne` | Un piloto tiene una licencia |
| Uno a muchos | `@OneToMany` | Un piloto tiene muchas partidas |
| Muchos a uno | `@ManyToOne` | Muchas partidas son de un piloto |
| Muchos a muchos | `@ManyToMany` | Un piloto vuela muchas naves y una nave la vuelan muchos pilotos |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar la cascada</strong><pre><code>@OneToMany(mappedBy = "piloto")   // sin cascade
private List&lt;Partida&gt; partidas;</code></pre><p>Resultado:</p><pre><code>(al guardar el piloto, ObjectDB avisa de que hay objetos de Partida sin guardar, o no los guarda)</code></pre><p><strong>Solución:</strong> Sin cascada, cada partida tendría que guardarse con su propio <code>persist</code>. Con <code>cascade = CascadeType.ALL</code>, se guardan y borran junto con su piloto. El mensaje exacto depende de ObjectDB: compruébalo en el aula.</p></div>

**Compruébalo.** Si borras a Rayo con `em.remove`, ¿qué pasa con sus partidas?

<details markdown="1">
<summary>Ver respuesta</summary>

**Se borran también**, por `CascadeType.ALL`. En la lección 08 había que borrarlas antes a mano.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la anotación del lado «muchos».

```java
___
private Piloto piloto;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
@ManyToOne
private Piloto piloto;
```

</details>

**B2.** ¿Qué hace `cascade = CascadeType.ALL`?

<details markdown="1">
<summary>Ver solución</summary>

Aplica a las partidas las mismas operaciones que al piloto: guardarlas, borrarlas…

</details>

**B3.** Escribe la consulta JPQL que devuelve las partidas de Nova.

<details markdown="1">
<summary>Ver solución</summary>

```sql
SELECT pa FROM Partida pa WHERE pa.piloto.nombre = 'Nova'
```

</details>

### Estándar

**E1.** Añade a Nova una partida en la Luna con 900 puntos (en una transacción, sobre el objeto leído) y muestra los pilotos de la Luna.

Resultado esperado:

```text
[Nova, Rayo]
```

**E2.** Escribe una consulta que devuelva, para cada piloto, su nombre y su número de partidas: `SELECT pa.piloto.nombre, COUNT(pa) FROM Partida pa GROUP BY pa.piloto.nombre ORDER BY pa.piloto.nombre`.

Resultado esperado:

```text
Nova: 1
Rayo: 2
```

> En el primer ejercicio, añade la partida con `anadirPartida` sobre la Nova leída: la cascada la guarda al hacer `commit`.

### Reto (opcional)

Añade una relación `@ManyToMany` entre `Piloto` y una nueva entidad `Nave`, y consulta qué naves ha volado Rayo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n7-1" data-grupo="l09-n7"><span>Sé declarar relaciones <code>@OneToMany</code> y <code>@ManyToOne</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n7-2" data-grupo="l09-n7"><span>Sé para qué sirve la cascada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n7-3" data-grupo="l09-n7"><span>Sé navegar por relaciones en JPQL.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n7-4" data-grupo="l09-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/73-tipos-estructurados-y-compuestos/' | relative_url }}">← Tipos estructurados: @Embeddable y enum</a>
  <a href="{{ '/java/leccion09/75-cerrar-y-reabrir-para-verificar/' | relative_url }}">Cerrar, reabrir y verificar →</a>
</div>
