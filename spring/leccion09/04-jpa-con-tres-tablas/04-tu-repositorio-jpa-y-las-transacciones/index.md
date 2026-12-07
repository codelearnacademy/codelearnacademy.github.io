---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Tu repositorio JPA y las transacciones"
search_title: "Spring · Nivel 09.4.4 · Tu repositorio JPA y las transacciones"
search_description: "Tu JuegoJpaRepository cumple IJuegoRepository usando los repositorios de Spring Data dentro de una transacción."
permalink: /spring/leccion09/04-jpa-con-tres-tablas/04-tu-repositorio-jpa-y-las-transacciones/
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

# Tu repositorio JPA y las transacciones

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 4</span><span class="cla-badge">50 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.4 · JPA con tres tablas</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir `*EntityRepository` (Spring Data) de `JuegoJpaRepository` (tuya).
- Completar `create` y `update` (TODO 18 y 19).
- Comprobar que la desarrolladora no se repite y que borrar un juego borra sus reseñas.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.4.2 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Tu <code>JuegoJpaRepository</code> cumple <code>IJuegoRepository</code> usando los repositorios de <strong>Spring Data</strong> dentro de una transacción.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>Es el mismo papel que tus repositorios de la ruta de ficheros: cumplir el contrato. La diferencia es que aquí no lees ni escribes un fichero, sino que delegas en Spring Data (recuerda la <a href="{{ '/ficheros/leccion30/' | relative_url }}">interfaz genérica <code>IRepository&lt;T, ID&gt;</code></a>).</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-4-4.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-4-4.svg' | relative_url }}" alt="JuegoServicio llama a create a través de IJuegoRepository. JuegoJpaRepository, marcada con @Transactional, busca o crea la desarrolladora con DesarrolladoraEntityRepository, convierte el Juego en JuegoEntity con el mapper, la guarda con JuegoEntityRepository y la convierte de vuelta en Juego. Debajo: JuegoEntityRepository de Spring Data habla con las tablas y JuegoJpaRepository cumple la interfaz y traduce con el mapper." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>JuegoServicio llama a create a través de IJuegoRepository. JuegoJpaRepository, marcada con @Transactional, busca o crea la desarrolladora con DesarrolladoraEntityRepository, convierte el Juego en JuegoEntity con el mapper, la guarda con JuegoEntityRepository y la convierte de vuelta en Juego. Debajo: JuegoEntityRepository de Spring Data habla con las tablas y JuegoJpaRepository cumple la interfaz y traduce con el mapper.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Spring Data escribe el SQL</strong><p><code>JuegoEntityRepository extends JpaRepository</code> ya trae <code>save</code>, <code>findById</code>, <code>deleteById</code>… y deduce consultas del nombre del método.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Tu clase cumple la interfaz</strong><p><code>JuegoJpaRepository implements IJuegoRepository</code> usa los repositorios de Spring Data y traduce con el mapper.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Todo en una transacción</strong><p><code>@Transactional</code> hace que los cambios en una entidad se guarden solos al terminar el método.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Spring Data habla con las tablas y tu repositorio habla con el servicio.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/jpa/JuegoJpaRepository.java**

```java
@Override
public Juego create(Juego juego) {
    DesarrolladoraEntity desarrolladora = buscarOCrear(juego.getDesarrolladora());
    JuegoEntity creada = juegos.save(JuegoEntityMapper.aEntidadNueva(juego, desarrolladora));
    return JuegoEntityMapper.aDominio(creada);
}

@Override
public boolean update(Juego juego) {
    Optional<JuegoEntity> existente = juegos.findById(juego.getId());
    if (existente.isEmpty()) {
        return false;
    }
    JuegoEntityMapper.copiarEnEntidad(juego, buscarOCrear(juego.getDesarrolladora()), existente.get());
    return true;
}

@Override
public boolean delete(Long id) {
    if (!juegos.existsById(id)) {
        return false;
    }
    juegos.deleteById(id);   // también borra sus reseñas (cascade)
    return true;
}

private DesarrolladoraEntity buscarOCrear(String nombre) {
    return desarrolladoras.findByNombre(nombre)
            .orElseGet(() -> desarrolladoras.save(new DesarrolladoraEntity(nombre)));
}
```

Completa los TODO 18 y 19 y ejecuta el comprobador de JPA:

```sh
mvn test -Dtest=ComprobarJpa
```

### Línea a línea

1. `findByNombre(String nombre)`: Spring Data lee el nombre del método y genera `SELECT … WHERE nombre = ?`.
2. `buscarOCrear(nombre)`: si la desarrolladora existe se reutiliza; si no, se guarda. Así no se repite.
3. `juegos.save(...)`: hace el `INSERT` y devuelve la entidad con el id que ha generado SQLite.
4. `copiarEnEntidad(...)` sin `save`: dentro de `@Transactional`, JPA detecta el cambio y hace el `UPDATE` al terminar.
5. `juegos.deleteById(id)`: gracias a `cascade` y `orphanRemoval`, también desaparecen sus reseñas.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: El <code>PUT</code> responde <code>200</code> pero el cambio no se guarda</strong><p>Falta <code>@Transactional</code> en la clase: la entidad se modifica fuera de una transacción.</p><p><strong>Solución:</strong> Pon <code>@Transactional</code> en <code>JuegoJpaRepository</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Aparecen dos filas «Nube Roja» en <code>desarrolladoras</code></strong><p>Se crea una desarrolladora nueva cada vez en lugar de buscarla.</p><p><strong>Solución:</strong> Usa <code>buscarOCrear</code>, con <code>findByNombre</code> primero.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: No arranca: «No property 'nombres' found for type 'DesarrolladoraEntity'»</strong><p>El nombre del método derivado no coincide con un campo.</p><p><strong>Solución:</strong> El método tiene que llamarse como el campo: <code>findByNombre</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `ComprobarJpa`

<details markdown="1">
<summary>Ver respuesta</summary>

`PRUEBAS SUPERADAS: 16 / 16` (las 11 del contrato y 5 de JPA)

</details>

**2.** Perfil `jpa`: `./peticiones.sh 4 1` (cambia a «Nube Roja») dos veces

<details markdown="1">
<summary>Ver respuesta</summary>

`200` las dos veces, y una sola fila «Nube Roja» en `desarrolladoras`

</details>

**3.** Perfil `jpa`: `./peticiones.sh 9 1` y luego `./peticiones.sh 6 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`201` (reseña creada) y `204`: el juego y sus reseñas desaparecen

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el TODO 18: `create`.

<details markdown="1">
<summary>Ver solución</summary>

```java
DesarrolladoraEntity desarrolladora = buscarOCrear(juego.getDesarrolladora());
JuegoEntity creada = juegos.save(JuegoEntityMapper.aEntidadNueva(juego, desarrolladora));
return JuegoEntityMapper.aDominio(creada);
```

</details>

**B2.** Completa el TODO 19: `update`.

<details markdown="1">
<summary>Ver solución</summary>

```java
JuegoEntityMapper.copiarEnEntidad(juego, buscarOCrear(juego.getDesarrolladora()), existente.get());
return true;
```

</details>

**B3.** ¿Qué consulta SQL deduce Spring Data de `findAllByOrderByIdAsc()`?

<details markdown="1">
<summary>Ver solución</summary>

`SELECT … FROM juegos ORDER BY id ASC`.

</details>

### Estándar

**E1.** Ejecuta `mvn test -Dtest=ComprobarJpa` y copia la última línea.

<details markdown="1">
<summary>Ver solución</summary>

PRUEBAS SUPERADAS: 16 / 16

</details>

### Reto (opcional)

Añade a `JuegoEntityRepository` un método derivado que devuelva los juegos de una desarrolladora por su nombre. Pista: la propiedad es `desarrolladora.nombre`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-4-4-1" data-grupo="spring-09-4-4"><span>Sé la diferencia entre <code>JuegoEntityRepository</code> y <code>JuegoJpaRepository</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-4-2" data-grupo="spring-09-4-4"><span>He completado los TODO 18 y 19.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-4-3" data-grupo="spring-09-4-4"><span><code>ComprobarJpa</code> me da 16 / 16.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-4-4" data-grupo="spring-09-4-4"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-4-5" data-grupo="spring-09-4-4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-4-4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/05-comparar-y-elegir/' | relative_url }}">09.5 · Comparar y elegir →</a>
</div>
