---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Consultar con `JdbcClient`"
search_title: "Spring · Nivel 09.3.2 · Consultar con `JdbcClient`"
search_description: "JdbcClient encadena el SQL, los parámetros y el mapper de filas; termina con list(), optional() o single() según cuántas filas esperas."
permalink: /spring/leccion09/03-jdbc/02-consultar-con-jdbcclient/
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

# Consultar con `JdbcClient`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 4</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.3 · JDBC</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer `findAll` y `findById`.
- Usar `query(...)` con un mapper de filas.
- Distinguir `list()`, `optional()` y `single()`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.3.1 terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>JdbcClient</code></strong> encadena el SQL, los parámetros y el mapper de filas; termina con <code>list()</code>, <code>optional()</code> o <code>single()</code> según cuántas filas esperas.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoJdbcRepository.java. En el centro, qué pasa en tres pasos: 1, SQL: Con ? para los datos; 2, Mapper: Una fila → un Juego; 3, Final: list, optional o single. A la derecha, qué comprobar: ./peticiones.sh 1 → 200 con los tres juegos de la tabla; ./peticiones.sh 7 → 404. Debajo: JdbcClient: SQL tuyo, conexiones de Spring." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoJdbcRepository.java. En el centro, qué pasa en tres pasos: 1, SQL: Con ? para los datos; 2, Mapper: Una fila → un Juego; 3, Final: list, optional o single. A la derecha, qué comprobar: ./peticiones.sh 1 → 200 con los tres juegos de la tabla; ./peticiones.sh 7 → 404. Debajo: JdbcClient: SQL tuyo, conexiones de Spring.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>jdbc.sql("SELECT …")</code>: el SQL, con <code>?</code> donde van los datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Con <code>?</code> para los datos. Una fila → un <code>Juego</code>. <code>list</code>, <code>optional</code> o <code>single</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>./peticiones.sh 1</code>: <code>200</code> con los tres juegos de la tabla.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>JdbcClient</code>: SQL tuyo, conexiones de Spring.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/jdbc/JuegoJdbcRepository.java**

```java
@Override
public List<Juego> findAll() {
    return jdbc.sql("SELECT " + COLUMNAS + " FROM juegos_jdbc ORDER BY id")
            .query(JuegoJdbcMapper::desdeFila)
            .list();
}

@Override
public Optional<Juego> findById(Long id) {
    return jdbc.sql("SELECT " + COLUMNAS + " FROM juegos_jdbc WHERE id = ?")
            .param(id)
            .query(JuegoJdbcMapper::desdeFila)
            .optional();
}
```

Arranca con el perfil `jdbc` y pide la colección y un juego (`./peticiones.sh 1` y `./peticiones.sh 2 1`).

### Línea a línea

1. `jdbc.sql("SELECT …")`: el SQL, con `?` donde van los datos.
2. `.param(id)`: el valor del primer `?`.
3. `.query(JuegoJdbcMapper::desdeFila)`: cada fila se convierte en un `Juego`.
4. `.list()` / `.optional()`: todas las filas, o una que puede no existir.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>.single()</code> en <code>findById</code></strong><p>Lanza una excepción si no hay fila.</p><p><strong>Solución:</strong> Usa <code>.optional()</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>SELECT *</code></pre><p>Depende del orden de las columnas.</p><p><strong>Solución:</strong> Nombra las columnas: <code>COLUMNAS</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con los tres juegos de la tabla

</details>

**2.** `./peticiones.sh 7`

<details markdown="1">
<summary>Ver respuesta</summary>

`404`: `optional()` devuelve vacío y el servicio lanza la excepción

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué método termina una consulta que puede no tener filas?

<details markdown="1">
<summary>Ver solución</summary>

`.optional()`.

</details>

**B2.** ¿Qué hace `.param(id)`?

<details markdown="1">
<summary>Ver solución</summary>

Da valor al `?`.

</details>

### Estándar

**E1.** ¿Qué SQL lanza `findAll`?

<details markdown="1">
<summary>Ver solución</summary>

SELECT id, titulo, genero, precio, desarrolladora FROM juegos_jdbc ORDER BY id

</details>

### Reto (opcional)

Escribe `findByGenero` con `WHERE genero = ?` y pruébalo desde una prueba propia.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-3-2-1" data-grupo="spring-09-3-2"><span>Sé leer una consulta con <code>JdbcClient</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-2-2" data-grupo="spring-09-3-2"><span>Sé usar el mapper de filas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-2-3" data-grupo="spring-09-3-2"><span>Sé elegir <code>list</code>, <code>optional</code> o <code>single</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-2-4" data-grupo="spring-09-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-2-5" data-grupo="spring-09-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/03-jdbc/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/03-jdbc/03-insertar-cambiar-y-borrar-con-returning/' | relative_url }}">09.3.3 · Insertar, cambiar y borrar con <code>RETURNING</code> →</a>
</div>
