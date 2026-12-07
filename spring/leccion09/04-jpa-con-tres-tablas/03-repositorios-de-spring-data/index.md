---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Repositorios de Spring Data y consultas derivadas"
search_title: "Spring · Nivel 09.4.3 · Repositorios de Spring Data y consultas derivadas"
search_description: "Una interfaz que extiende JpaRepository ya sabe guardar, buscar y borrar; los métodos findBy… generan la consulta a partir de su nombre."
permalink: /spring/leccion09/04-jpa-con-tres-tablas/03-repositorios-de-spring-data/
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

# Repositorios de Spring Data y consultas derivadas

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 4</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.4 · JPA con tres tablas</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Declarar un repositorio con `JpaRepository`.
- Escribir consultas derivadas del nombre del método.
- Distinguir los repositorios de Spring Data del tuyo.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.4.2 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Una interfaz que <strong>extiende <code>JpaRepository</code></strong> ya sabe guardar, buscar y borrar; los métodos <code>findBy…</code> generan la consulta a partir de su <strong>nombre</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-4-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-4-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de DesarrolladoraEntityRepository.java. En el centro, qué pasa en tres pasos: 1, Heredar: JpaRepository trae el CRUD; 2, Nombrar: findBy… se convierte en consulta; 3, Envolver: Tu JuegoJpaRepository los usa y cumple IJuegoRepository. A la derecha, qué comprobar: SQL de ./peticiones.sh 8 1 → Un select … from resenas … where…; ¿Quién implementa JuegoEntityRepository? → Spring Data. Debajo: Spring Data habla con las tablas; tú decides cómo se usan." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de DesarrolladoraEntityRepository.java. En el centro, qué pasa en tres pasos: 1, Heredar: JpaRepository trae el CRUD; 2, Nombrar: findBy… se convierte en consulta; 3, Envolver: Tu JuegoJpaRepository los usa y cumple IJuegoRepository. A la derecha, qué comprobar: SQL de ./peticiones.sh 8 1 → Un select … from resenas … where…; ¿Quién implementa JuegoEntityRepository? → Spring Data. Debajo: Spring Data habla con las tablas; tú decides cómo se usan.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>JpaRepository&lt;JuegoEntity, Long&gt;</code>: <code>save</code>, <code>findById</code>, <code>findAll</code>, <code>deleteById</code>… sin escribir nada.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>JpaRepository</code> trae el CRUD. <code>findBy…</code> se convierte en consulta. Tu <code>JuegoJpaRepository</code> los usa y cumple <code>IJuegoRepository</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>SQL de <code>./peticiones.sh 8 1</code>: un <code>select … from resenas … where juego_id=? order by id</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Spring Data habla con las tablas; tú decides cómo se usan.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/jpa/DesarrolladoraEntityRepository.java**

```java
/** Spring Data genera la implementación. findByNombre se deduce del nombre del método. */
public interface DesarrolladoraEntityRepository extends JpaRepository<DesarrolladoraEntity, Long> {

    Optional<DesarrolladoraEntity> findByNombre(String nombre);
}
```

**…/juegos/persistencia/jpa/JuegoEntityRepository.java**

```java
/** Spring Data: acceso a la tabla juegos. */
public interface JuegoEntityRepository extends JpaRepository<JuegoEntity, Long> {

    List<JuegoEntity> findAllByOrderByIdAsc();
}
```

**…/juegos/persistencia/jpa/ResenaEntityRepository.java**

```java
/** Spring Data: acceso a la tabla resenas. */
public interface ResenaEntityRepository extends JpaRepository<ResenaEntity, Long> {

    List<ResenaEntity> findByJuegoIdOrderByIdAsc(Long juegoId);

    Optional<ResenaEntity> findByIdAndJuegoId(Long id, Long juegoId);
}
```

Arranca con el perfil `jpa` y mira en la consola el SQL de `./peticiones.sh 8 1` (`show-sql=true`).

### Línea a línea

1. `JpaRepository<JuegoEntity, Long>`: `save`, `findById`, `findAll`, `deleteById`… sin escribir nada.
2. `findByNombre`: `WHERE nombre = ?`.
3. `findAllByOrderByIdAsc`: `ORDER BY id ASC`.
4. `findByJuegoIdOrderByIdAsc`: navega la relación: `WHERE juego_id = ? ORDER BY id`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>No property &#x27;nombres&#x27; found</code></pre><p>El nombre del método no coincide con un campo.</p><p><strong>Solución:</strong> <code>findByNombre</code>, como el campo <code>nombre</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Inyectar <code>JuegoEntityRepository</code> en el servicio</strong><p>El servicio quedaría atado a JPA.</p><p><strong>Solución:</strong> El servicio usa <code>IJuegoRepository</code>; Spring Data se usa dentro de <code>JuegoJpaRepository</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** SQL de `./peticiones.sh 8 1`

<details markdown="1">
<summary>Ver respuesta</summary>

Un `select … from resenas … where juego_id=? order by id`

</details>

**2.** ¿Quién implementa `JuegoEntityRepository`?

<details markdown="1">
<summary>Ver respuesta</summary>

Spring Data, al arrancar

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué consulta genera `findByNombre(String nombre)`?

<details markdown="1">
<summary>Ver solución</summary>

SELECT … FROM desarrolladoras WHERE nombre = ?

</details>

**B2.** ¿Hay que escribir la clase que implementa `JuegoEntityRepository`?

<details markdown="1">
<summary>Ver solución</summary>

No: la crea Spring Data.

</details>

### Estándar

**E1.** Escribe el método que busca las reseñas de un autor.

<details markdown="1">
<summary>Ver solución</summary>

List<ResenaEntity> findByAutor(String autor);

</details>

### Reto (opcional)

Añade a `JuegoEntityRepository` un método derivado que devuelva los juegos de una desarrolladora por su nombre. Pista: la propiedad es `desarrolladora.nombre`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-4-3-1" data-grupo="spring-09-4-3"><span>Sé declarar un repositorio de Spring Data.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-3-2" data-grupo="spring-09-4-3"><span>Sé escribir una consulta derivada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-3-3" data-grupo="spring-09-4-3"><span>Sé por qué el servicio no los usa directamente.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-3-4" data-grupo="spring-09-4-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-3-5" data-grupo="spring-09-4-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-4-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/04-tu-repositorio-jpa-y-las-transacciones/' | relative_url }}">09.4.4 · Tu repositorio JPA y las transacciones →</a>
</div>
