---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "`AbstractFileRepository` dentro de Spring"
search_title: "Spring · Nivel 09.2.1 · `AbstractFileRepository` dentro de Spring"
search_description: "La clase abstracta trae el CRUD sobre una lista en memoria; las subclases solo dicen cómo leer, escribir y poner el id."
permalink: /spring/leccion09/02-ficheros/01-abstractfilerepository-dentro-de-spring/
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

# `AbstractFileRepository` dentro de Spring

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 4</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.2 · Ficheros</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer los cuatro momentos de `AbstractFileRepository`.
- Reconocer sus dos cambios: `assignId` y `synchronized`.
- Explicar por qué primero se escribe y después se cambia la memoria.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 09.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>La clase abstracta trae el CRUD sobre una lista en memoria; las subclases solo dicen cómo <strong>leer</strong>, <strong>escribir</strong> y <strong>poner el id</strong>.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>Es tu <a href="{{ '/ficheros/leccion14/' | relative_url }}"><code>AbstractFileRepository</code></a> de la ruta de ficheros con dos cambios.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de AbstractFileRepository.java. En el centro, qué pasa en tres pasos: 1, Arrancar: readAll llena la lista; 2, Consultar: Se lee de la lista; 3, Cambiar: writeAll y después la lista. A la derecha, qué comprobar: ¿Cuántas veces se lee el fichero si haces diez GET? → Ninguna; ¿Qué pasa con entities si writeAll lanza RepositoryException? →…. Debajo: el fichero manda; la lista es su copia rápida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de AbstractFileRepository.java. En el centro, qué pasa en tres pasos: 1, Arrancar: readAll llena la lista; 2, Consultar: Se lee de la lista; 3, Cambiar: writeAll y después la lista. A la derecha, qué comprobar: ¿Cuántas veces se lee el fichero si haces diez GET? → Ninguna; ¿Qué pasa con entities si writeAll lanza RepositoryException? →…. Debajo: el fichero manda; la lista es su copia rápida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>readAll()</code>, <code>writeAll()</code>, <code>assignId()</code>: los tres métodos que escribe cada formato.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>readAll</code> llena la lista. Se lee de la lista. <code>writeAll</code> y después la lista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Cuántas veces se lee el fichero si haces diez GET?: ninguna: se leyó una vez al arrancar.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el fichero manda; la lista es su copia rápida.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/fichero/AbstractFileRepository.java**

```java
public abstract class AbstractFileRepository<T, ID> implements IRepository<T, ID> {
protected final Path path;
protected List<T> entities;
private final Function<T, ID> idExtractor;

protected AbstractFileRepository(Path path, Function<T, ID> idExtractor) {
    this.path = path;
    this.idExtractor = idExtractor;
    this.entities = new ArrayList<>();
}

/** Lee todas las entidades del fichero. */
protected abstract List<T> readAll();

/** Escribe todas las entidades en el fichero, sustituyendo lo que hubiera. */
protected abstract void writeAll(List<T> entities);

/** NUEVO: devuelve una copia de la entidad con el siguiente id libre. */
protected abstract T assignId(T entity, List<T> current);

@Override
public synchronized List<T> findAll() {
    return List.copyOf(entities);
}

@Override
public synchronized Optional<T> findById(ID id) {
    return entities.stream()
            .filter(entity -> Objects.equals(idExtractor.apply(entity), id))
            .findFirst();
}

@Override
public synchronized T create(T entity) {
    T withId = assignId(entity, entities);   // NUEVO
    List<T> updated = new ArrayList<>(entities);
    updated.add(withId);
    persist(updated);
    return withId;
}
```

Abre `AbstractFileRepository` y la versión de la ruta de ficheros y marca las líneas `// NUEVO`.

### Línea a línea

1. `readAll()`, `writeAll()`, `assignId()`: los tres métodos que escribe cada formato.
2. `synchronized`: dos peticiones a la vez no escriben el fichero al mismo tiempo.
3. `persist(updated)`: primero el fichero; si falla, la lista `entities` no cambia.
4. `List.copyOf(entities)`: el servicio recibe una copia: no puede tocar la caché.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Cambiar <code>entities</code> antes de escribir</strong><p>Si falla el disco, la memoria dice una cosa y el fichero otra.</p><p><strong>Solución:</strong> Escribe primero, como <code>persist</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Quitar <code>synchronized</code></strong><p>Dos POST a la vez pueden perder uno de los dos juegos.</p><p><strong>Solución:</strong> Déjalo: en una API llegan peticiones en paralelo.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Cuántas veces se lee el fichero si haces diez GET?

<details markdown="1">
<summary>Ver respuesta</summary>

Ninguna: se leyó una vez al arrancar

</details>

**2.** ¿Qué pasa con `entities` si `writeAll` lanza `RepositoryException`?

<details markdown="1">
<summary>Ver respuesta</summary>

No cambia: el POST responde 500 y la caché sigue igual

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué tres métodos escribe cada formato?

<details markdown="1">
<summary>Ver solución</summary>

`readAll`, `writeAll` y `assignId`.

</details>

**B2.** ¿Qué devuelve `findAll`?

<details markdown="1">
<summary>Ver solución</summary>

Una copia de la lista en memoria.

</details>

### Estándar

**E1.** ¿Por qué `create` llama a `assignId` antes de `persist`?

<details markdown="1">
<summary>Ver solución</summary>

Porque el juego tiene que guardarse ya con su id.

</details>

### Reto (opcional)

Añade un contador de lecturas del fichero y comprueba con diez GET que sigue valiendo 1.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-2-1-1" data-grupo="spring-09-2-1"><span>Sé los cuatro momentos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-1-2" data-grupo="spring-09-2-1"><span>Sé qué es nuevo respecto a la ruta de ficheros.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-1-3" data-grupo="spring-09-2-1"><span>Sé por qué se escribe antes de cambiar la memoria.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-1-4" data-grupo="spring-09-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-1-5" data-grupo="spring-09-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/02-ficheros/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/02-ficheros/02-csv-con-commons-csv/' | relative_url }}">09.2.2 · CSV con Apache Commons CSV →</a>
</div>
