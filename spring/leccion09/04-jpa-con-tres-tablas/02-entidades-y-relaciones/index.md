---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Entidades y relaciones"
search_title: "Spring · Nivel 09.4.2 · Entidades y relaciones"
search_description: "En JPA cada tabla es una entidad y cada clave ajena una relación; el mapper convierte la entidad en el Juego de siempre."
permalink: /spring/leccion09/04-jpa-con-tres-tablas/02-entidades-y-relaciones/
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

# Entidades y relaciones

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 4</span><span class="cla-badge">45 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.4 · JPA con tres tablas</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el esquema de las tres tablas y sus dos relaciones 1 a N.
- Explicar `@ManyToOne`, `@JoinColumn` y `@OneToMany(mappedBy, cascade)`.
- Completar `JuegoEntityMapper` (TODO 16 y 17).

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.4.1 terminado.

<div class="cla-note"><strong>En una frase</strong><p>En JPA cada tabla es una <strong>entidad</strong> y cada clave ajena una <strong>relación</strong>; el mapper convierte la entidad en el <code>Juego</code> de siempre.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>En la <a href="{{ '/java/leccion09/' | relative_url }}">lección 09 de la ruta Java</a> guardaste objetos con JPA y ObjectDB. Aquí la base de datos es relacional (SQLite) y Spring Data escribe por ti las consultas habituales.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-4-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-4-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoEntity.java. En el centro, qué pasa en tres pasos: 1, Una clase por tabla: @Entity y @Table unen JuegoEntity con juegos; 2, Una relación por clave ajena: @ManyToOne lleva a la desarrolladora; @OneToMany, a las reseñas; 3, Un mapper hacia el dominio: JuegoEntityMapper deja en Juego solo el nombre de la desarrolladora. A la derecha, qué comprobar: ./peticiones.sh 1 → 200 con tres juegos; Mira la consola después del paso anterior → Un select sobre…; Si tienes sqlite3: sqlite3 data/juegos.sqlite3 &quot;SELECT COUNT(*)…. Debajo: la entidad es la tabla en Java; el Juego sigue siendo el de siempre." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoEntity.java. En el centro, qué pasa en tres pasos: 1, Una clase por tabla: @Entity y @Table unen JuegoEntity con juegos; 2, Una relación por clave ajena: @ManyToOne lleva a la desarrolladora; @OneToMany, a las reseñas; 3, Un mapper hacia el dominio: JuegoEntityMapper deja en Juego solo el nombre de la desarrolladora. A la derecha, qué comprobar: ./peticiones.sh 1 → 200 con tres juegos; Mira la consola después del paso anterior → Un select sobre…; Si tienes sqlite3: sqlite3 data/juegos.sqlite3 &quot;SELECT COUNT(*)…. Debajo: la entidad es la tabla en Java; el Juego sigue siendo el de siempre.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@ManyToOne</code> + <code>@JoinColumn(name = "desarrolladora_id")</code>: muchos juegos → una desarrolladora. La columna que los une es <code>desarrolladora_id</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Entity</code> y <code>@Table</code> unen <code>JuegoEntity</code> con <code>juegos</code>. <code>@ManyToOne</code> lleva a la desarrolladora; <code>@OneToMany</code>, a las reseñas. <code>JuegoEntityMapper</code> deja en <code>Juego</code> solo el nombre de la desarrolladora.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>./peticiones.sh 1</code>: <code>200</code> con tres juegos; la desarrolladora llega como texto, igual que en los demás perfiles.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la entidad es la tabla en Java; el <code>Juego</code> sigue siendo el de siempre.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/jpa/JuegoEntity.java**

```java
@Entity
@Table(name = "juegos")
public class JuegoEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 80)
    private String titulo;

    @Column(nullable = false, length = 30)
    private String genero;

    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal precio;

    /** Muchos juegos → una desarrolladora (columna desarrolladora_id). */
    @ManyToOne(optional = false)
    @JoinColumn(name = "desarrolladora_id", nullable = false)
    private DesarrolladoraEntity desarrolladora;

    /** Un juego → muchas reseñas. Al borrar el juego se borran sus reseñas. */
    @OneToMany(mappedBy = "juego", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ResenaEntity> resenas = new ArrayList<>();

    protected JuegoEntity() {
    }

    public JuegoEntity(String titulo, String genero, BigDecimal precio, DesarrolladoraEntity desarrolladora) {
        this.titulo = titulo;
        this.genero = genero;
        this.precio = precio;
        this.desarrolladora = desarrolladora;
    }

    /** Cambia los datos de un juego que ya existe. JPA guarda el cambio al terminar la transacción. */
    public void actualizar(String titulo, String genero, BigDecimal precio, DesarrolladoraEntity desarrolladora) {
        this.titulo = titulo;
        this.genero = genero;
        this.precio = precio;
        this.desarrolladora = desarrolladora;
    }

    public Long getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getGenero() {
        return genero;
    }

    public BigDecimal getPrecio() {
        return precio;
    }

    public DesarrolladoraEntity getDesarrolladora() {
        return desarrolladora;
    }
```

**…/juegos/persistencia/jpa/JuegoEntityMapper.java**

```java
/** Traduce entre JuegoEntity (tablas) y Juego (dominio). La desarrolladora pasa de texto a entidad y al revés. */
public final class JuegoEntityMapper {

    private JuegoEntityMapper() {
    }

    public static Juego aDominio(JuegoEntity entidad) {
        return new Juego(
                entidad.getId(),
                entidad.getTitulo(),
                entidad.getGenero(),
                entidad.getPrecio(),
                entidad.getDesarrolladora().getNombre());
    }

    public static JuegoEntity aEntidadNueva(Juego juego, DesarrolladoraEntity desarrolladora) {
        return new JuegoEntity(juego.getTitulo(), juego.getGenero(), juego.getPrecio(), desarrolladora);
    }

    public static void copiarEnEntidad(Juego juego, DesarrolladoraEntity desarrolladora, JuegoEntity destino) {
        destino.actualizar(juego.getTitulo(), juego.getGenero(), juego.getPrecio(), desarrolladora);
    }
}
```

Completa los TODO 16 y 17, arranca con el perfil `jpa` y mira en la consola el SQL que genera Hibernate (`show-sql=true`):

```sh
mvn spring-boot:run -Dspring-boot.run.profiles=jpa
./peticiones.sh 1
```

### Línea a línea

1. `@ManyToOne` + `@JoinColumn(name = "desarrolladora_id")`: muchos juegos → una desarrolladora. La columna que los une es `desarrolladora_id`.
2. `@OneToMany(mappedBy = "juego", cascade = CascadeType.ALL, orphanRemoval = true)`: un juego → muchas reseñas. `mappedBy` dice que la columna está en `ResenaEntity.juego`.
3. Constructor `protected` sin parámetros: JPA lo necesita para crear objetos al leer de la tabla.
4. `actualizar(...)` en lugar de setters: los campos se cambian con un método, nunca desde fuera.
5. `entidad.getDesarrolladora().getNombre()`: en la entidad la desarrolladora es un objeto; en `Juego`, solo su nombre.

<details markdown="1">
<summary>Más detalle</summary>

**¿Por qué las tablas las crea un script y no Hibernate?** Con SQLite, que Hibernate cree las tablas y sus claves ajenas no es fiable. Por eso `spring.jpa.hibernate.ddl-auto=none` y las tablas salen de `jpa-esquema.sql`, igual que en JDBC.

</details>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: No arranca: «Could not determine recommended JdbcType for … DesarrolladoraEntity»</strong><p>Falta <code>@ManyToOne</code> en el campo <code>desarrolladora</code>.</p><p><strong>Solución:</strong> JPA no sabe guardar un objeto en una columna sin la relación.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>LazyInitializationException</code> al convertir una reseña</strong><p>Se ha leído <code>getJuego()</code> fuera de una transacción.</p><p><strong>Solución:</strong> Convierte dentro del repositorio, que es <code>@Transactional</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>FOREIGN KEY constraint failed</code></pre><p>Se ha intentado guardar un juego con una desarrolladora que no existe en su tabla.</p><p><strong>Solución:</strong> Guarda antes la desarrolladora (lo hace <code>buscarOCrear</code>, en el nivel 09.4.4).</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con tres juegos; la desarrolladora llega como texto, igual que en los demás perfiles

</details>

**2.** Mira la consola después del paso anterior

<details markdown="1">
<summary>Ver respuesta</summary>

Un `select` sobre `juegos` y otro sobre `desarrolladoras` (o un `join`)

</details>

**3.** Si tienes `sqlite3`: `sqlite3 data/juegos.sqlite3 "SELECT COUNT(*) FROM desarrolladoras;"`

<details markdown="1">
<summary>Ver respuesta</summary>

`2`: «Estudio Píxel» aparece en dos juegos, pero está una sola vez

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el TODO 16: `aDominio`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new Juego(
        entidad.getId(), entidad.getTitulo(), entidad.getGenero(),
        entidad.getPrecio(), entidad.getDesarrolladora().getNombre());
```

</details>

**B2.** Completa el TODO 17: `aEntidadNueva`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new JuegoEntity(juego.getTitulo(), juego.getGenero(), juego.getPrecio(), desarrolladora);
```

</details>

**B3.** En `ResenaEntity`, ¿qué anotación une la reseña con su juego y qué columna usa?

<details markdown="1">
<summary>Ver solución</summary>

`@ManyToOne` con `@JoinColumn(name = "juego_id")`.

</details>

### Estándar

**E1.** Dibuja las tres tablas y escribe junto a cada relación «1» y «N». ¿Cuántas desarrolladoras, juegos y reseñas carga `jpa-datos.sql`?

<details markdown="1">
<summary>Ver solución</summary>

2 desarrolladoras, 3 juegos y 2 reseñas

</details>

### Reto (opcional)

Si una desarrolladora tuviera que mostrar la lista de sus juegos, ¿qué relación añadirías en `DesarrolladoraEntity` y con qué `mappedBy`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-4-2-1" data-grupo="spring-09-4-2"><span>Sé leer el esquema de las tres tablas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-2-2" data-grupo="spring-09-4-2"><span>Sé qué hace <code>@ManyToOne</code> y <code>@OneToMany(mappedBy)</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-2-3" data-grupo="spring-09-4-2"><span>He completado los TODO 16 y 17.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-2-4" data-grupo="spring-09-4-2"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-4-2-5" data-grupo="spring-09-4-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-4-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/03-repositorios-de-spring-data/' | relative_url }}">09.4.3 · Repositorios de Spring Data y consultas derivadas →</a>
</div>
