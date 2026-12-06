---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Instalar ObjectDB y crear la base de datos"
search_title: "Lección 09 · Instalar ObjectDB y crear la base de datos"
search_description: "ObjectDB es un gestor de bases de datos orientado a objetos escrito en Java. Se instala como una dependencia de Maven. La base de datos es un fichero .odb: se crea la primera vez que la abres con Persistence.createEntityManagerFactory('objectdb:...'). Del EntityManagerFactory salen los EntityManager, que guardan y consultan objetos."
permalink: /java/leccion09/69-instalar-objectdb-y-crear-la-base/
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

# Instalar ObjectDB y crear la base de datos

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Añadir ObjectDB a un proyecto Maven con su repositorio y su dependencia.
- Crear la base de datos al abrirla con `Persistence.createEntityManagerFactory`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1 y los proyectos Maven de la lección 01.

<div class="cla-note"><strong>En una frase</strong><p><strong>ObjectDB</strong> es un <a href="{{ '/java/glosario/' | relative_url }}#base-de-datos-orientada-a-objetos">gestor de bases de datos orientado a objetos</a> escrito en Java. Se instala como una dependencia de Maven. La base de datos es un fichero <code>.odb</code>: se crea la primera vez que la abres con <code>Persistence.createEntityManagerFactory("objectdb:...")</code>. Del <a href="{{ '/java/glosario/' | relative_url }}#entitymanagerfactory">EntityManagerFactory</a> salen los <a href="{{ '/java/glosario/' | relative_url }}#entitymanager">EntityManager</a>, que guardan y consultan objetos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/69.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/69.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el pom.xml con el repositorio y la dependencia de ObjectDB y la clase Odb. En el centro, Maven descarga ObjectDB; la URL objectdb:hangar.odb abre una fábrica, EntityManagerFactory, de la que sale un EntityManager; al lado aparece el fichero hangar.odb. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el pom.xml con el repositorio y la dependencia de ObjectDB y la clase Odb. En el centro, Maven descarga ObjectDB; la URL objectdb:hangar.odb abre una fábrica, EntityManagerFactory, de la que sale un EntityManager; al lado aparece el fichero hangar.odb. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un proyecto Maven con ObjectDB. <code>Odb.abrir</code> crea la factoría con la URL <code>objectdb:</code> y <code>main</code> abre y cierra un <code>EntityManager</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Si <code>hangar.odb</code> no existe, ObjectDB lo crea. El <code>EntityManager</code> es el objeto con el que se guardan y consultan los objetos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Que la base de datos está abierta, el nombre del fichero y que se ha cerrado.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Instalar ObjectDB es añadir una dependencia; crear la base de datos es abrirla por primera vez.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**pom.xml**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>es.iespuerto.arcade</groupId>
  <artifactId>hangar-odb</artifactId>
  <version>1.0</version>

  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>

  <repositories>
    <repository>
      <id>objectdb</id>
      <name>ObjectDB Repository</name>
      <url>https://m2.objectdb.com</url>
    </repository>
  </repositories>

  <dependencies>
    <dependency>
      <groupId>com.objectdb</groupId>
      <artifactId>objectdb-jk</artifactId>
      <version>2.9.6</version>
    </dependency>
  </dependencies>

  <build>
    <plugins>
      <plugin>
        <groupId>org.codehaus.mojo</groupId>
        <artifactId>exec-maven-plugin</artifactId>
        <version>3.1.0</version>
        <configuration>
          <mainClass>arcade.odb.MisionMarte</mainClass>
        </configuration>
      </plugin>
    </plugins>
  </build>
</project>
```

**src/main/java/arcade/odb/Odb.java**

```java
package arcade.odb;

import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.Persistence;
import java.nio.file.Path;

/**
 * Abre la base de datos ObjectDB del hangar, en la carpeta desde la que se ejecuta el programa.
 */
public final class Odb {

    private static final Path FICHERO = Path.of("hangar.odb").toAbsolutePath();

    private Odb() {
    }

    /**
     * Abre (o crea) la base de datos.
     *
     * @param nueva true para borrar la base de datos anterior y empezar vacía
     * @return la factoría de EntityManager; ciérrala al terminar
     */
    public static EntityManagerFactory abrir(boolean nueva) {
        return Persistence.createEntityManagerFactory("objectdb:" + FICHERO + (nueva ? ";drop" : ""));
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
        EntityManagerFactory emf = Odb.abrir(false);
        EntityManager em = emf.createEntityManager();
        try {
            System.out.println("Base de datos abierta: " + em.isOpen());
            System.out.println("Fichero: hangar.odb");
        } finally {
            em.close();
            emf.close();
        }
        System.out.println("Base de datos cerrada");
    }
}
```

**Ejecutar**, desde la carpeta del proyecto (la primera vez, Maven descarga ObjectDB):

```text
mvn -q compile exec:java
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código de ObjectDB se ha compilado con JDK 21 contra un sustituto mínimo de la API Jakarta Persistence, pero no se ha podido ejecutar al preparar el material, porque no había conexión para descargar ObjectDB. Las salidas que se muestran son las que corresponden a la lógica del programa. Pruébalo en el aula con el proyecto Maven del nivel 2.</p></div>

**Resultado esperado**

```text
Base de datos abierta: true
Fichero: hangar.odb
Base de datos cerrada
```

### Línea a línea

1. ObjectDB no está en el repositorio central de Maven: por eso el `pom.xml` añade el repositorio `https://m2.objectdb.com`.
2. `com.objectdb:objectdb-jk` es la variante para **Jakarta Persistence** (paquete `jakarta.persistence`). Incluye la API de JPA y el gestor.
3. `Odb.abrir` construye la URL `objectdb:` con la ruta absoluta de `hangar.odb`, para que el fichero se cree siempre en la carpeta del proyecto.
4. Con `;drop` al final de la URL, ObjectDB borra la base de datos anterior: lo usaremos en los ejemplos para empezar siempre igual.
5. `createEntityManager()` da un `EntityManager`. Hay que cerrar los dos, el `EntityManager` y la factoría, con `close()`; aquí se hace en un `finally`.
6. Para ver lo que hay dentro de `hangar.odb`, ObjectDB trae una herramienta gráfica, el **Explorer**, en el paquete que se descarga de su web.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Olvidar el repositorio de ObjectDB</strong><pre><code>&lt;!-- pom.xml sin la sección &lt;repositories&gt; --&gt;</code></pre><p>Resultado:</p><pre><code>Could not find artifact com.objectdb:objectdb-jk:jar:2.9.6 in central (https://repo.maven.apache.org/maven2)</code></pre><p><strong>Solución:</strong> Maven busca solo en el repositorio central y ObjectDB no está allí. Añade la sección <code>&lt;repositories&gt;</code> con <code>https://m2.objectdb.com</code>.</p></div>

**Compruébalo.** ¿Qué pasa si ejecutas el programa y `hangar.odb` no existe?

<details markdown="1">
<summary>Ver respuesta</summary>

**ObjectDB lo crea.** Crear la base de datos es, simplemente, abrirla por primera vez.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el grupo de la dependencia.

```xml
<groupId>___</groupId>
<artifactId>objectdb-jk</artifactId>
```

<details markdown="1">
<summary>Ver solución</summary>

```xml
<groupId>com.objectdb</groupId>
<artifactId>objectdb-jk</artifactId>
```

</details>

**B2.** ¿Qué objeto se usa para guardar y consultar objetos?

<details markdown="1">
<summary>Ver solución</summary>

El **`EntityManager`**, que se crea con `emf.createEntityManager()`.

</details>

**B3.** ¿Qué hace `;drop` al final de la URL?

<details markdown="1">
<summary>Ver solución</summary>

Borra la base de datos anterior al abrirla, para empezar vacía.

</details>

### Estándar

**E1.** Cambia el nombre del fichero a `pruebas.odb`, ejecuta y comprueba en la carpeta del proyecto que se ha creado.

Resultado esperado:

```text
Base de datos abierta: true
Fichero: pruebas.odb
Base de datos cerrada
```

**E2.** Descarga el paquete de ObjectDB de su web, abre `hangar.odb` con el Explorer y describe qué ves (todavía está vacía).

Resultado esperado:

```text
(la base de datos aparece sin clases guardadas)
```

> En el primer ejercicio, cambia también el texto que muestra `main`.

### Reto (opcional)

Investiga el modo **cliente-servidor** de ObjectDB (URL `objectdb://localhost:6136/...`) y explica cuándo convendría usarlo en lugar del modo embebido.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n2-1" data-grupo="l09-n2"><span>Sé añadir ObjectDB a un proyecto Maven.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n2-2" data-grupo="l09-n2"><span>Sé crear y abrir una base de datos ObjectDB.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n2-3" data-grupo="l09-n2"><span>Sé cerrar el <code>EntityManager</code> y la factoría.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n2-4" data-grupo="l09-n2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/68-bases-de-datos-orientadas-a-objetos/' | relative_url }}">← Bases de datos orientadas a objetos</a>
  <a href="{{ '/java/leccion09/70-guardar-objetos-con-persist/' | relative_url }}">Guardar objetos: @Entity y persist →</a>
</div>
