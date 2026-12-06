---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Guardar objetos: @Entity y persist"
search_title: "Lección 09 · Guardar objetos: @Entity y persist"
search_description: "Para que ObjectDB guarde objetos de una clase, la marcas como entidad con @Entity y le das un identificador con @Id. Con @GeneratedValue, el id lo pone la base de datos. Después, em.persist(objeto) lo guarda, siempre dentro de una transacción."
permalink: /java/leccion09/70-guardar-objetos-con-persist/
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

# Guardar objetos: @Entity y persist

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Convertir una clase en entidad con `@Entity`, `@Id` y `@GeneratedValue`.
- Guardar objetos con `persist` dentro de una transacción.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 2 y las clases con getters y setters de la lección 04.

<div class="cla-note"><strong>En una frase</strong><p>Para que ObjectDB guarde objetos de una clase, la marcas como <a href="{{ '/java/glosario/' | relative_url }}#entidad">entidad</a> con <code>@Entity</code> y le das un identificador con <code>@Id</code>. Con <code>@GeneratedValue</code>, el id lo pone la base de datos. Después, <code>em.persist(objeto)</code> lo guarda, siempre dentro de una transacción.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/70.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/70.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase Piloto con @Entity, @Id y @GeneratedValue, y el main que guarda tres pilotos. En el centro, tres objetos piloto con id 0 entran por la puerta begin, pasan por persist y, al cruzar commit, reciben su id y quedan guardados en hangar.odb. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase Piloto con @Entity, @Id y @GeneratedValue, y el main que guarda tres pilotos. En el centro, tres objetos piloto con id 0 entran por la puerta begin, pasan por persist y, al cruzar commit, reciben su id y quedan guardados en hangar.odb. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>La clase <code>Piloto</code> lleva <code>@Entity</code> y un <code>@Id</code> generado. <code>persist</code> guarda tres pilotos dentro de una transacción.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Al hacer <code>commit</code>, ObjectDB guarda los objetos y les asigna un id. No hay que escribir ninguna tabla ni ningún <code>INSERT</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El id 0 antes de guardar, que después Rayo ya tiene id y que hay 3 pilotos.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Para guardar un objeto basta con <code>@Entity</code> y <code>persist</code> dentro de una transacción.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/odb/Piloto.java**

```java
package arcade.odb;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

/**
 * Piloto de ASTRO PIXEL que se guarda en ObjectDB.
 */
@Entity
public class Piloto {

    @Id
    @GeneratedValue
    private long id;

    private String nombre;
    private int vidas;

    /** Constructor vacío que necesita JPA para crear los objetos al leerlos. */
    protected Piloto() {
    }

    public Piloto(String nombre, int vidas) {
        this.nombre = nombre;
        this.vidas = validarVidas(vidas);
    }

    private static int validarVidas(int vidas) {
        if (vidas < 1 || vidas > 9) {
            throw new IllegalArgumentException("vidas fuera de rango: " + vidas);
        }
        return vidas;
    }

    public long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public int getVidas() {
        return vidas;
    }

    public void setVidas(int vidas) {
        this.vidas = validarVidas(vidas);
    }

    @Override
    public String toString() {
        return nombre + " (" + vidas + " vidas)";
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
            System.out.println("Antes de guardar, id = " + rayo.getId());

            em.getTransaction().begin();
            em.persist(rayo);
            em.persist(new Piloto("Nova", 5));
            em.persist(new Piloto("Cometa", 2));
            em.getTransaction().commit();

            System.out.println("Despues de guardar, Rayo tiene id: " + (rayo.getId() > 0));
            System.out.println("Pilotos guardados: "
                    + em.createQuery("SELECT COUNT(p) FROM Piloto p", Long.class).getSingleResult());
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
Antes de guardar, id = 0
Despues de guardar, Rayo tiene id: true
Pilotos guardados: 3
```

El número exacto de id lo decide ObjectDB; por eso el ejemplo solo comprueba que ya tiene uno.

### Línea a línea

1. `@Entity` indica que los objetos de `Piloto` se pueden guardar. Los atributos (`nombre`, `vidas`) se guardan solos; no hace falta declarar ninguna tabla.
2. `@Id @GeneratedValue private long id;` es el identificador del objeto en la base de datos. Antes de guardar vale 0.
3. JPA necesita un **constructor sin parámetros** para crear los objetos al leerlos. Puede ser `protected`, así nadie más lo usa.
4. Los atributos son privados y las vidas se validan, como en la lección 04: una entidad sigue siendo una clase bien encapsulada.
5. `em.getTransaction().begin()` empieza la transacción, `persist` marca los objetos para guardar y `commit` los guarda de verdad.
6. `SELECT COUNT(p) FROM Piloto p` es una consulta **JPQL**: cuenta objetos de la clase `Piloto`. La verás a fondo en el nivel 4.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Guardar fuera de una transacción</strong><pre><code>em.persist(new Piloto("Rayo", 3));   // sin begin()</code></pre><p>Resultado:</p><pre><code>jakarta.persistence.TransactionRequiredException: ...</code></pre><p><strong>Solución:</strong> Los cambios en la base de datos necesitan una transacción activa. Llama a <code>em.getTransaction().begin()</code> antes y a <code>commit()</code> después.</p></div>

**Compruébalo.** ¿Qué valor tiene `rayo.getId()` justo después de `new Piloto("Rayo", 3)`?

<details markdown="1">
<summary>Ver respuesta</summary>

**0**: el id lo asigna la base de datos al guardar el objeto.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la anotación que convierte la clase en entidad.

```java
___
public class Piloto {
```

<details markdown="1">
<summary>Ver solución</summary>

```java
@Entity
public class Piloto {
```

</details>

**B2.** ¿Por qué necesita la entidad un constructor sin parámetros?

<details markdown="1">
<summary>Ver solución</summary>

Porque JPA lo usa para **crear los objetos** al leerlos de la base de datos.

</details>

**B3.** Escribe las tres líneas que guardan un piloto Astra con 4 vidas.

<details markdown="1">
<summary>Ver solución</summary>

```java
em.getTransaction().begin();
em.persist(new Piloto("Astra", 4));
em.getTransaction().commit();
```

</details>

### Estándar

**E1.** Guarda los pilotos de un array `{"Astra", "Vega", "Orion"}` con 3 vidas en una sola transacción y muestra cuántos pilotos hay.

Resultado esperado:

```text
Pilotos guardados: 6
```

**E2.** Intenta crear `new Piloto("Error", 0)`. ¿Llega a la base de datos? Captura la excepción y muestra su mensaje.

Resultado esperado:

```text
vidas fuera de rango: 0
```

> En el primer ejercicio, el total incluye los 3 pilotos del ejemplo. En el segundo, el constructor lanza la excepción antes de llegar a `persist`.

### Reto (opcional)

Crea la entidad `Nave` (modelo y potencia) y guarda tres naves. Abre `hangar.odb` con el Explorer de ObjectDB y comprueba que aparecen las dos clases.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n3-1" data-grupo="l09-n3"><span>Sé crear una entidad con <code>@Entity</code> e <code>@Id</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n3-2" data-grupo="l09-n3"><span>Sé guardar objetos con <code>persist</code> en una transacción.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n3-3" data-grupo="l09-n3"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n3-4" data-grupo="l09-n3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/69-instalar-objectdb-y-crear-la-base/' | relative_url }}">← Instalar ObjectDB y crear la base de datos</a>
  <a href="{{ '/java/leccion09/71-buscar-por-identidad-y-consulta/' | relative_url }}">Recuperar objetos: find y JPQL →</a>
</div>
