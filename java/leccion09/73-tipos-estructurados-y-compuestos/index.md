---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Tipos estructurados: @Embeddable y enum"
search_title: "Lección 09 · Tipos estructurados: @Embeddable y enum"
search_description: "No todo objeto necesita ser una entidad con id propio. Unas coordenadas solo tienen sentido dentro de su base: son un objeto embebido. Se marcan con @Embeddable y se guardan dentro de la entidad que las contiene. Los enum se guardan solos, como cualquier atributo."
permalink: /java/leccion09/73-tipos-estructurados-y-compuestos/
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

# Tipos estructurados: @Embeddable y enum

<div class="cla-badges"><span class="cla-badge">Nivel 6 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Guardar objetos compuestos con `@Embeddable` y `@Embedded`.
- Guardar atributos de tipo `enum` y consultarlos con JPQL.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 4 y los `enum` de la lección 06.

<div class="cla-note"><strong>En una frase</strong><p>No todo objeto necesita ser una entidad con id propio. Unas coordenadas solo tienen sentido dentro de su base: son un objeto <a href="{{ '/java/glosario/' | relative_url }}#embeddable">embebido</a>. Se marcan con <code>@Embeddable</code> y se guardan dentro de la entidad que las contiene. Los <code>enum</code> se guardan solos, como cualquier atributo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/73.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/73.svg' | relative_url }}" alt="Tres paneles. A la izquierda, las clases Coordenadas con @Embeddable y Base con un enum y @Embedded. En el centro, tres bases, cada una con su tarjeta de coordenadas metida dentro, sin id propio; una consulta b.coordenadas.x mayor que 2 selecciona Olimpo y Tycho. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, las clases Coordenadas con @Embeddable y Base con un enum y @Embedded. En el centro, tres bases, cada una con su tarjeta de coordenadas metida dentro, sin id propio; una consulta b.coordenadas.x mayor que 2 selecciona Olimpo y Tycho. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una <code>Base</code> con un tipo enumerado y unas <code>Coordenadas</code> marcadas con <code>@Embeddable</code>, que se guardan dentro de la base.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las coordenadas no tienen id propio: forman parte de la base. Se pueden consultar con <code>b.coordenadas.x</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las bases con x mayor que 2 y la única base marciana.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un <code>@Embeddable</code> es un objeto compuesto que vive dentro de otro.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/odb/Coordenadas.java**

```java
package arcade.odb;

import jakarta.persistence.Embeddable;

/**
 * Posición de una base en el mapa. No es una entidad: se guarda dentro de la base.
 */
@Embeddable
public class Coordenadas {

    private int x;
    private int y;

    protected Coordenadas() {
    }

    public Coordenadas(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
```

**src/main/java/arcade/odb/Base.java**

```java
package arcade.odb;

import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

/**
 * Base espacial con un tipo enumerado y unas coordenadas incrustadas.
 */
@Entity
public class Base {

    public enum Tipo { ORBITAL, LUNAR, MARCIANA }

    @Id
    @GeneratedValue
    private long id;

    private String nombre;
    private Tipo tipo;

    @Embedded
    private Coordenadas coordenadas;

    protected Base() {
    }

    public Base(String nombre, Tipo tipo, Coordenadas coordenadas) {
        this.nombre = nombre;
        this.tipo = tipo;
        this.coordenadas = coordenadas;
    }

    public String getNombre() {
        return nombre;
    }

    public Tipo getTipo() {
        return tipo;
    }

    public Coordenadas getCoordenadas() {
        return coordenadas;
    }

    @Override
    public String toString() {
        return nombre + " " + tipo + " " + coordenadas;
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
            em.getTransaction().begin();
            em.persist(new Base("Olimpo", Base.Tipo.MARCIANA, new Coordenadas(12, 40)));
            em.persist(new Base("Tycho", Base.Tipo.LUNAR, new Coordenadas(3, 7)));
            em.persist(new Base("Halo", Base.Tipo.ORBITAL, new Coordenadas(0, 1)));
            em.getTransaction().commit();

            System.out.println("Bases lejanas: " + em.createQuery(
                    "SELECT b FROM Base b WHERE b.coordenadas.x > :x ORDER BY b.nombre", Base.class)
                    .setParameter("x", 2)
                    .getResultList());
            System.out.println("Marcianas: " + em.createQuery(
                    "SELECT b.nombre FROM Base b WHERE b.tipo = :tipo", String.class)
                    .setParameter("tipo", Base.Tipo.MARCIANA)
                    .getResultList());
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
Bases lejanas: [Olimpo MARCIANA (12, 40), Tycho LUNAR (3, 7)]
Marcianas: [Olimpo]
```

### Línea a línea

1. `@Embeddable` en `Coordenadas` indica que sus objetos se guardan **dentro** de otra entidad. No tienen `@Id`.
2. `@Embedded private Coordenadas coordenadas;` en `Base` incrusta las coordenadas en cada base.
3. `private Tipo tipo;` guarda un valor del `enum` `Tipo`. No hace falta ninguna anotación.
4. `b.coordenadas.x` navega desde la base hasta el atributo de sus coordenadas dentro de la consulta.
5. `setParameter("tipo", Base.Tipo.MARCIANA)` compara con un valor del `enum`, sin textos ni números mágicos.
6. En una base relacional, las coordenadas serían dos columnas más de la tabla `base`; en ObjectDB siguen siendo un objeto.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Guardar sola una clase embebida</strong><pre><code>em.persist(new Coordenadas(1, 2));   // Coordenadas no es una entidad</code></pre><p>Resultado:</p><pre><code>java.lang.IllegalArgumentException: ...</code></pre><p><strong>Solución:</strong> Un objeto <code>@Embeddable</code> no se guarda solo: se guarda dentro de una entidad, como <code>Base</code>.</p></div>

**Compruébalo.** ¿Tienen las coordenadas un id en la base de datos?

<details markdown="1">
<summary>Ver respuesta</summary>

**No.** Son parte de la base que las contiene; si se borra la base, desaparecen con ella.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la anotación del atributo incrustado.

```java
___
private Coordenadas coordenadas;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
@Embedded
private Coordenadas coordenadas;
```

</details>

**B2.** ¿Qué anotación lleva la clase `Coordenadas`?

<details markdown="1">
<summary>Ver solución</summary>

**`@Embeddable`**.

</details>

**B3.** Escribe la consulta JPQL que devuelve las bases con `y` menor que 10.

<details markdown="1">
<summary>Ver solución</summary>

```sql
SELECT b FROM Base b WHERE b.coordenadas.y < 10
```

</details>

### Estándar

**E1.** Añade al `enum` el tipo `JOVIANA` y guarda una base Europa en (50, 50). Muestra las bases ordenadas por la coordenada x, de mayor a menor.

Resultado esperado:

```text
[Europa JOVIANA (50, 50), Olimpo MARCIANA (12, 40), Tycho LUNAR (3, 7), Halo ORBITAL (0, 1)]
```

**E2.** Crea `@Embeddable Motor` (potencia y combustible) y guarda una `Nave` con su motor. Consulta las naves con potencia mayor que 50.

Resultado esperado:

```text
[Caza (motor 80)]
```

> En el segundo ejercicio, el nombre y el formato del `toString` de la nave son libres; muestra al menos el modelo y la potencia.

### Reto (opcional)

Haz que `Coordenadas` sea un `record` con `@Embeddable`. Investiga si ObjectDB lo admite y qué necesita JPA para crear un objeto al leerlo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n6-1" data-grupo="l09-n6"><span>Sé guardar objetos compuestos con <code>@Embeddable</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n6-2" data-grupo="l09-n6"><span>Sé guardar y consultar atributos <code>enum</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n6-3" data-grupo="l09-n6"><span>Sé navegar por un objeto embebido en JPQL.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n6-4" data-grupo="l09-n6"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n6" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/72-actualizar-revertir-y-borrar/' | relative_url }}">← Actualizar, borrar y revertir</a>
  <a href="{{ '/java/leccion09/74-guardar-objetos-relacionados/' | relative_url }}">Objetos relacionados: @OneToMany y @ManyToOne →</a>
</div>
