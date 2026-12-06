---
layout: lesson
route: java
lesson_id: leccion09
lesson_number: "09"
title: "Bases de datos orientadas a objetos"
search_title: "Lección 09 · Bases de datos orientadas a objetos"
search_description: "Un programa Java trabaja con objetos relacionados, pero una base de datos relacional guarda filas en tablas. Convertir unos en otras exige claves, JOIN y código de traducción. Una base de datos orientada a objetos guarda los objetos tal como son, con sus relaciones. ObjectDB lo hace con la API estándar de Java, JPA."
permalink: /java/leccion09/68-bases-de-datos-orientadas-a-objetos/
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

# Bases de datos orientadas a objetos

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Reconocer las características de las bases de datos orientadas a objetos.
- Comparar el almacenamiento de objetos con el de tablas relacionales.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** La lección 08: tablas, claves y DAO.

<div class="cla-note"><strong>En una frase</strong><p>Un programa Java trabaja con <strong>objetos</strong> relacionados, pero una base de datos relacional guarda <strong>filas</strong> en tablas. Convertir unos en otras exige claves, <code>JOIN</code> y código de traducción. Una <a href="{{ '/java/glosario/' | relative_url }}#base-de-datos-orientada-a-objetos">base de datos orientada a objetos</a> guarda los objetos tal como son, con sus relaciones. <strong>ObjectDB</strong> lo hace con la API estándar de Java, <a href="{{ '/java/glosario/' | relative_url }}#jpa">JPA</a>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/68.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/68.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el piloto Rayo con sus dos partidas como records. En el centro, dos caminos: el objeto se rompe en tres filas repartidas en las tablas piloto y partida, unidas por claves; o entra entero, con sus partidas, en un almacén de objetos con la etiqueta em.persist. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el piloto Rayo con sus dos partidas como records. En el centro, dos caminos: el objeto se rompe en tres filas repartidas en las tablas piloto y partida, unidas por claves; o entra entero, con sus partidas, en un almacén de objetos con la etiqueta em.persist. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Un piloto con dos partidas: primero como objeto, después repartido en filas de dos tablas, y al final guardado tal cual.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>En una base relacional hay que convertir el objeto en filas y claves. En una orientada a objetos se guarda el objeto con sus relaciones.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El objeto completo, sus tres filas en las tablas <code>piloto</code> y <code>partida</code>, y la única línea que necesita ObjectDB.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una base de datos orientada a objetos guarda los objetos como son, sin convertirlos en tablas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
import java.util.List;

public class MisionMarte {

    record Partida(int puntos, String zona) { }

    record Piloto(String nombre, int vidas, List<Partida> partidas) { }

    public static void main(String[] args) {
        Piloto rayo = new Piloto("Rayo", 3, List.of(new Partida(1250, "Marte"), new Partida(700, "Luna")));

        System.out.println("En memoria, un solo objeto con sus partidas:");
        System.out.println("  " + rayo);

        System.out.println("En una base relacional hay que repartirlo en tablas:");
        int idPiloto = 1;
        System.out.println("  piloto:  " + idPiloto + " | " + rayo.nombre() + " | " + rayo.vidas());
        int idPartida = 1;
        for (Partida p : rayo.partidas()) {
            System.out.println("  partida: " + idPartida++ + " | " + idPiloto + " | " + p.puntos() + " | " + p.zona());
        }

        System.out.println("En una base orientada a objetos se guarda el objeto tal cual:");
        System.out.println("  em.persist(rayo);");
    }
}
```

Ejecútalo con `java MisionMarte.java`: este nivel no necesita ninguna librería.

**Resultado esperado**

```text
En memoria, un solo objeto con sus partidas:
  Piloto[nombre=Rayo, vidas=3, partidas=[Partida[puntos=1250, zona=Marte], Partida[puntos=700, zona=Luna]]]
En una base relacional hay que repartirlo en tablas:
  piloto:  1 | Rayo | 3
  partida: 1 | 1 | 1250 | Marte
  partida: 2 | 1 | 700 | Luna
En una base orientada a objetos se guarda el objeto tal cual:
  em.persist(rayo);
```

### Línea a línea

1. `rayo` es un único objeto que contiene una lista de partidas: así trabaja Java.
2. Para una base relacional, el objeto se reparte en una fila de `piloto` y dos de `partida`, unidas por la clave ajena (el `1` de `piloto_id`). Es lo que hiciste a mano en la lección 08.
3. A esa diferencia entre objetos y tablas se le llama **desajuste objeto-relacional** (*impedance mismatch*).
4. Con ObjectDB, `em.persist(rayo)` guarda el objeto y sus partidas, sin tablas, sin `INSERT` y sin convertir nada.
5. Este programa no guarda nada: solo muestra la diferencia. Desde el nivel 2 usarás ObjectDB de verdad.

### Relacional y orientada a objetos

| | Relacional (SQLite, lección 08) | Orientada a objetos (ObjectDB) |
|---|---|---|
| Guarda | Filas en tablas | Objetos con sus relaciones |
| Se consulta con | SQL, sobre tablas y columnas | JPQL, sobre clases y atributos |
| Relaciones | Claves ajenas y `JOIN` | Referencias entre objetos |
| Código de traducción | Hay que escribirlo (`ResultSet` → objeto) | No hace falta |
| En Java | JDBC | JPA (Jakarta Persistence) |
| Uso típico | La mayoría de aplicaciones de empresa | Aplicaciones con modelos de objetos complejos |

JPA también se usa con bases relacionales a través de herramientas como Hibernate, que traducen los objetos a tablas. ObjectDB implementa JPA directamente sobre objetos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que un objeto cabe en una fila</strong><pre><code>piloto: 1 | Rayo | 3 | [1250 Marte, 700 Luna]   // una lista en una columna</code></pre><p>Resultado:</p><pre><code>(en una tabla relacional, una columna guarda un solo valor: la lista no cabe)</code></pre><p><strong>Solución:</strong> En una base relacional, las listas van en otra tabla con una clave ajena. En una orientada a objetos, la lista se guarda dentro del objeto.</p></div>

**Compruébalo.** ¿Cuántas filas hacen falta en una base relacional para guardar un piloto con 5 partidas?

<details markdown="1">
<summary>Ver respuesta</summary>

**6**: una en `piloto` y cinco en `partida`. En ObjectDB es un solo `persist`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa: en una base orientada a objetos, se guarda el ___ con sus ___.

<details markdown="1">
<summary>Ver solución</summary>

Se guarda el **objeto** con sus **relaciones** (los objetos a los que apunta).

</details>

**B2.** ¿Qué API estándar de Java usa ObjectDB?

<details markdown="1">
<summary>Ver solución</summary>

**JPA**, también llamada Jakarta Persistence.

</details>

**B3.** Añade al ejemplo una tercera partida (900, Europa) y ejecuta. ¿Cuántas filas de `partida` salen?

<details markdown="1">
<summary>Ver solución</summary>

**3**, numeradas del 1 al 3, todas con `piloto_id` 1.

</details>

### Estándar

**E1.** Añade un segundo piloto, Nova con 5 vidas y una partida (1430, Marte), y muestra sus filas. Los ids continúan.

Resultado esperado:

```text
  piloto:  2 | Nova | 5
  partida: 3 | 2 | 1430 | Marte
```

**E2.** Escribe en un comentario dos ventajas y un inconveniente de guardar objetos directamente en lugar de tablas.

Resultado esperado:

```text
(respuesta libre: sin traducción, relaciones naturales; menos herramientas y menos extendidas que SQL)
```

> Para el primer ejercicio, haz que `idPiloto` e `idPartida` sigan contando después de Rayo.

### Reto (opcional)

Busca otras bases de datos orientadas a objetos o de documentos (db4o, MongoDB…) y explica en qué se parecen y en qué se diferencian de ObjectDB.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l09-n1-1" data-grupo="l09-n1"><span>Sé qué es una base de datos orientada a objetos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n1-2" data-grupo="l09-n1"><span>Sé explicar el desajuste objeto-relacional.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n1-3" data-grupo="l09-n1"><span>Sé qué es JPA.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l09-n1-4" data-grupo="l09-n1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l09-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion09/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion09/69-instalar-objectdb-y-crear-la-base/' | relative_url }}">Instalar ObjectDB y crear la base de datos →</a>
</div>
