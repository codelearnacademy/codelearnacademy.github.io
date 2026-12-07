---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "`IRepository` e `IJuegoRepository`"
search_title: "Spring · Nivel 09.1.2 · `IRepository` e `IJuegoRepository`"
search_description: "IRepository<T, ID> es el contrato CRUD de la ruta de ficheros; IJuegoRepository lo fija para Juego con id Long."
permalink: /spring/leccion09/01-capas-perfiles-y-mappers/02-irepository-e-ijuegorepository/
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

# `IRepository` e `IJuegoRepository`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.1 · Capas, perfiles y mappers</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el contrato genérico `IRepository<T, ID>`.
- Explicar el único cambio respecto a la ruta de ficheros.
- Ver por qué `findById` devuelve `Optional`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>IRepository&lt;T, ID&gt;</code></strong> es el contrato CRUD de la ruta de ficheros; <strong><code>IJuegoRepository</code></strong> lo fija para <code>Juego</code> con id <code>Long</code>.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>En la ruta de ficheros creaste <a href="{{ '/ficheros/leccion13/' | relative_url }}"><code>IRepository</code> e <code>IProductoRepository</code></a>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de IRepository.java. En el centro, qué pasa en tres pasos: 1, Contrato: Las cinco operaciones CRUD; 2, Tipos: Juego con id Long; 3, Seis clases: Cada una lo cumple guardando en un sitio. A la derecha, qué comprobar: ¿Cuántas implementaciones tiene IJuegoRepository? → Seis; ¿Qué devuelve findById(99L) si no existe? → Optional.empty(). Debajo: el servicio habla con la interfaz, nunca con la clase." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de IRepository.java. En el centro, qué pasa en tres pasos: 1, Contrato: Las cinco operaciones CRUD; 2, Tipos: Juego con id Long; 3, Seis clases: Cada una lo cumple guardando en un sitio. A la derecha, qué comprobar: ¿Cuántas implementaciones tiene IJuegoRepository? → Seis; ¿Qué devuelve findById(99L) si no existe? → Optional.empty(). Debajo: el servicio habla con la interfaz, nunca con la clase.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>&lt;T, ID&gt;</code>: tipos genéricos: qué se guarda y de qué tipo es su id.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las cinco operaciones CRUD. <code>Juego</code> con id <code>Long</code>. Cada una lo cumple guardando en un sitio.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Cuántas implementaciones tiene <code>IJuegoRepository</code>?: seis: memoria, CSV, JSON, XML, JDBC y JPA.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el servicio habla con la interfaz, nunca con la clase.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/IRepository.java**

```java
public interface IRepository<T, ID> {

    List<T> findAll();

    Optional<T> findById(ID id);

    /** Guarda una entidad nueva (sin id) y la devuelve con el id asignado. */
    T create(T entity);

    /** Sustituye la entidad con el mismo id. Devuelve false si no existía. */
    boolean update(T entity);

    /** Devuelve false si no había ninguna entidad con ese id. */
    boolean delete(ID id);
}
```

**…/juegos/persistencia/IJuegoRepository.java**

```java
public interface IJuegoRepository extends IRepository<Juego, Long> {
}
```

Busca en el proyecto todas las clases que implementan `IJuegoRepository` (en el IDE: Ctrl+Alt+B o «Go to implementations»).

### Línea a línea

1. `<T, ID>`: tipos genéricos: qué se guarda y de qué tipo es su id.
2. `Optional<T> findById(ID id)`: puede no haber nada: el servicio decide si es un 404.
3. `T create(T entity)`: devuelve la entidad con el id que le ha puesto el almacenamiento.
4. `boolean update/delete`: `false` si no existía: el servicio lanza el 404.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver <code>null</code> en <code>findById</code></strong><p>El servicio tendría que comprobar <code>null</code> y es fácil olvidarlo.</p><p><strong>Solución:</strong> Devuelve <code>Optional.empty()</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Añadir un método solo a una implementación</strong><p>El servicio no puede usarlo a través de la interfaz.</p><p><strong>Solución:</strong> Si lo necesita el servicio, va en la interfaz y en las seis clases.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Cuántas implementaciones tiene `IJuegoRepository`?

<details markdown="1">
<summary>Ver respuesta</summary>

Seis: memoria, CSV, JSON, XML, JDBC y JPA

</details>

**2.** ¿Qué devuelve `findById(99L)` si no existe?

<details markdown="1">
<summary>Ver respuesta</summary>

`Optional.empty()`, nunca `null`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la declaración de `IJuegoRepository`.

<details markdown="1">
<summary>Ver solución</summary>

```java
public interface IJuegoRepository extends IRepository<Juego, Long> {
}
```

</details>

**B2.** ¿Qué devuelve `create`?

<details markdown="1">
<summary>Ver solución</summary>

La entidad guardada, con su id.

</details>

### Estándar

**E1.** ¿Por qué en la ruta de ficheros `create` podía no devolver nada?

<details markdown="1">
<summary>Ver solución</summary>

Porque el id lo traía el propio producto; en una API lo asigna el almacenamiento.

</details>

### Reto (opcional)

Añade a `IRepository` un método `long count()` con implementación `default` que use `findAll().size()`. ¿Cuántas clases tienes que tocar?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-1-2-1" data-grupo="spring-09-1-2"><span>Sé leer un contrato genérico.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-2-2" data-grupo="spring-09-1-2"><span>Sé qué cambia <code>create</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-2-3" data-grupo="spring-09-1-2"><span>Sé por qué se usa <code>Optional</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-2-4" data-grupo="spring-09-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-2-5" data-grupo="spring-09-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/03-dto-validacion-y-mappers-static/' | relative_url }}">09.1.3 · DTO, validación y mappers static →</a>
</div>
