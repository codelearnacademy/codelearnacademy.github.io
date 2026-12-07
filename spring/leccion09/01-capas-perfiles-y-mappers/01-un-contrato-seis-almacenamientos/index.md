---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Un contrato, seis almacenamientos"
search_title: "Spring · Nivel 09.1.1 · Un contrato, seis almacenamientos"
search_description: "El servicio solo conoce la interfaz IJuegoRepository; el perfil activo decide qué clase la implementa."
permalink: /spring/leccion09/01-capas-perfiles-y-mappers/01-un-contrato-seis-almacenamientos/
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

# Un contrato, seis almacenamientos

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">40 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.1 · Capas, perfiles y mappers</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué hace cada capa: controlador, servicio y repositorio.
- Localizar `IJuegoRepository` y sus seis implementaciones en el proyecto.
- Arrancar con dos perfiles distintos y comprobar que la API responde igual.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el proyecto `09-juegos-inicio` descomprimido, JDK 21 y Maven. Haber construido la API de juegos de las lecciones 05 a 08.

<div class="cla-note"><strong>En una frase</strong><p>El servicio solo conoce la interfaz <code>IJuegoRepository</code>; el <strong>perfil</strong> activo decide qué clase la implementa.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>En la ruta de ficheros creaste <a href="{{ '/ficheros/leccion13/' | relative_url }}"><code>IRepository</code> e <code>IProductoRepository</code></a> y elegiste el repositorio con un <a href="{{ '/ficheros/leccion32/' | relative_url }}">archivo <code>.properties</code></a>. Aquí la idea es la misma: Spring y <code>@Profile</code> sustituyen a tu clase <code>RepositoryConfig</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-1-1.svg' | relative_url }}" alt="En la terminal se arranca con el perfil json. Spring solo crea el repositorio anotado con @Profile(&quot;json&quot;); los de memoria, csv, xml, jdbc y jpa no se crean. Ese repositorio se inyecta por constructor en JuegoServicio, que lo recibe como IJuegoRepository sin saber que guarda en JSON." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>En la terminal se arranca con el perfil json. Spring solo crea el repositorio anotado con @Profile(&quot;json&quot;); los de memoria, csv, xml, jdbc y jpa no se crean. Ese repositorio se inyecta por constructor en JuegoServicio, que lo recibe como IJuegoRepository sin saber que guarda en JSON.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Una interfaz, seis clases</strong><p><code>IJuegoRepository</code> dice qué se puede hacer con los juegos. Seis clases lo cumplen, cada una guardando en un sitio.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El perfil elige</strong><p>Cada clase lleva <code>@Profile("csv")</code>, <code>@Profile("json")</code>… Al arrancar con un perfil, Spring solo crea esa.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>El servicio no se entera</strong><p><code>JuegoServicio</code> recibe un <code>IJuegoRepository</code> por el constructor. No sabe cuál le ha tocado y no le hace falta.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> cambiar de almacenamiento es cambiar de perfil, sin tocar el controlador ni el servicio.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/IRepository.java**

```java
/**
 * El contrato CRUD de la ruta de ficheros, con un cambio: create devuelve la entidad guardada,
 * porque en una API el identificador lo asigna el almacenamiento, no el cliente.
 */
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
/**
 * Lo que el servicio necesita para guardar juegos, sin decir dónde.
 * Hay cinco implementaciones (CSV, JSON, XML, JDBC y JPA) y el perfil activo elige una.
 */
public interface IJuegoRepository extends IRepository<Juego, Long> {
}
```

**…/juegos/servicio/JuegoServicio.java**

```java
public JuegoServicio(IJuegoRepository repositorio) {
    this.repositorio = repositorio;
}
```

Comprueba primero que el proyecto de partida funciona. Después arranca con el perfil por defecto (`memoria`) y, en otra terminal, lanza las peticiones con el script:

```sh
mvn test -Dtest=ComprobarMemoria      # PRUEBAS SUPERADAS: 11 / 11
mvn spring-boot:run
./peticiones.sh 1        # Windows: .\peticiones.ps1 1
```

### Línea a línea

1. `interface IRepository<T, ID>`: el mismo contrato CRUD de la ruta de ficheros. `T` es el tipo guardado y `ID` el tipo de su identificador.
2. `T create(T entity)`: **El único cambio:** devuelve la entidad guardada, porque en una API el id lo pone el almacenamiento.
3. `IJuegoRepository extends IRepository<Juego, Long>`: fija los tipos: guarda `Juego` con id `Long`. No añade métodos.
4. `JuegoServicio(IJuegoRepository repositorio)`: Spring inyecta aquí la única implementación que ha creado el perfil.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Arrancas con <code>-Dspring-boot.run.profiles=cvs</code> y la aplicación no arranca: «required a bean of type 'IJuegoRepository' that could not be found»</strong><p>Ningún repositorio tiene <code>@Profile("cvs")</code>: el perfil está mal escrito.</p><p><strong>Solución:</strong> Escribe uno de los seis perfiles: <code>memoria</code>, <code>csv</code>, <code>json</code>, <code>xml</code>, <code>jdbc</code> o <code>jpa</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Con el perfil <code>csv</code> sale <code>TODO 5 sin hacer</code></strong><p>En el proyecto de inicio, <code>readAll()</code> del CSV todavía es un hueco.</p><p><strong>Solución:</strong> Es normal hasta el nivel 09.2.2. Mientras tanto, trabaja con <code>memoria</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` y una lista con los tres juegos de ejemplo

</details>

**2.** `./peticiones.sh 3`

<details markdown="1">
<summary>Ver respuesta</summary>

`201` y la cabecera `Location: /api/juegos/4`

</details>

**3.** Para la aplicación (Ctrl+C), arráncala otra vez y repite `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` y otra vez solo tres juegos: en memoria, «Torre de Cristal» se ha perdido

</details>

**4.** `mvn spring-boot:run -Dspring-boot.run.profiles=csv`

<details markdown="1">
<summary>Ver respuesta</summary>

No arranca: `UnsupportedOperationException: TODO 5 sin hacer`. Es el hueco del nivel 09.2.2

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué clase crea Spring si arrancas con el perfil `jdbc`?

<details markdown="1">
<summary>Ver solución</summary>

`JuegoJdbcRepository`, porque es la única que lleva `@Profile("jdbc")`.

</details>

**B2.** Escribe en orden las clases por las que pasa un `POST /api/juegos`.

<details markdown="1">
<summary>Ver solución</summary>

`JuegoController` → `JuegoMapper.aDominio` → `JuegoServicio.crear` → `IJuegoRepository.create` (la implementación del perfil) → `JuegoMapper.aRespuesta`.

</details>

**B3.** ¿Por qué `JuegoServicio` no tiene ningún `import` de `fichero`, `jdbc` ni `jpa`?

<details markdown="1">
<summary>Ver solución</summary>

Porque solo usa la interfaz `IJuegoRepository`. Así no cambia aunque cambie el almacenamiento.

</details>

### Estándar

**E1.** Arranca con un perfil que no existe (`-Dspring-boot.run.profiles=papel`) y copia la línea del error que nombra la interfaz que falta.

<details markdown="1">
<summary>Ver solución</summary>

```text
Parameter 0 of constructor in aula.juegos.servicio.JuegoServicio required a bean of type
'aula.juegos.persistencia.IJuegoRepository' that could not be found.
```

</details>

### Reto (opcional)

Dibuja en papel el recorrido de un `GET /api/juegos/2` con el perfil `xml`, desde `curl` hasta el fichero. Marca dónde aparece cada forma del juego (JSON, `JuegoResponse`, `Juego`, `JuegoArchivo`).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-1-1-1" data-grupo="spring-09-1-1"><span>Sé decir qué hace el controlador, el servicio y el repositorio.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-1-2" data-grupo="spring-09-1-1"><span>Sé arrancar la aplicación con un perfil concreto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-1-3" data-grupo="spring-09-1-1"><span>Entiendo por qué el servicio no cambia al cambiar de almacenamiento.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-1-4" data-grupo="spring-09-1-1"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-1-5" data-grupo="spring-09-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/02-irepository-e-ijuegorepository/' | relative_url }}">09.1.2 · <code>IRepository</code> e <code>IJuegoRepository</code> →</a>
</div>
