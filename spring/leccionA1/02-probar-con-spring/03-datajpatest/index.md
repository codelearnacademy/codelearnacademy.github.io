---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "`@DataJpaTest`"
search_title: "Spring · Nivel A1.2.3 · `@DataJpaTest`"
search_description: "@DataJpaTest crea JPA y los repositorios, y deshace cada prueba al terminar; con replace = NONE usa SQLite en un archivo de target/."
permalink: /spring/leccionA1/02-probar-con-spring/03-datajpatest/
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

# `@DataJpaTest`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A1.2 · Probar con Spring</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Probar `JuegoJpaRepository` con la base de datos.
- Usar SQLite en lugar de una base de datos en memoria.
- Completar el TODO 5.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@DataJpaTest</code></strong> crea JPA y los repositorios, y deshace cada prueba al terminar; con <code>replace = NONE</code> usa SQLite en un archivo de <code>target/</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/A1-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/A1-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoJpaRepositoryTest.java. En el centro, qué pasa en tres pasos: 1, JPA: Entidades, Spring Data y transacciones; 2, Base de datos: SQLite, con los scripts del perfil; 3, Limpio: Cada prueba se deshace. A la derecha, qué comprobar: Con el TODO 5 hecho → Tests run: 2, Failures: 0, Errors: 0; En la consola → El SQL de Hibernate: insert into juegos …. Debajo: pruebas el SQL de verdad sin arrancar la web." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoJpaRepositoryTest.java. En el centro, qué pasa en tres pasos: 1, JPA: Entidades, Spring Data y transacciones; 2, Base de datos: SQLite, con los scripts del perfil; 3, Limpio: Cada prueba se deshace. A la derecha, qué comprobar: Con el TODO 5 hecho → Tests run: 2, Failures: 0, Errors: 0; En la consola → El SQL de Hibernate: insert into juegos …. Debajo: pruebas el SQL de verdad sin arrancar la web.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@AutoConfigureTestDatabase(replace = NONE)</code>: no cambia la base de datos por una en memoria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Entidades, Spring Data y transacciones. SQLite, con los scripts del perfil. Cada prueba se deshace.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Con el TODO 5 hecho: <code>Tests run: 2, Failures: 0, Errors: 0</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> pruebas el SQL de verdad sin arrancar la web.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/test/java/aula/juegos/pruebas/JuegoJpaRepositoryTest.java**

```java
@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@ActiveProfiles("jpa")
@Import(JuegoJpaRepository.class)
@TestPropertySource(properties = "spring.datasource.url=jdbc:sqlite:target/prueba-jpa.sqlite3")
class JuegoJpaRepositoryTest {

    @Autowired
    private JuegoJpaRepository repositorio;

    @Autowired
    private DesarrolladoraEntityRepository desarrolladoras;

    @Test
    void createAsignaIdYReutilizaLaDesarrolladora() {
        long antes = desarrolladoras.count();
        Juego creado = repositorio.create(new Juego(null, "Torre de Cristal", "Puzle", new BigDecimal("4.99"), "Lumen Games"));
        assertTrue(creado.getId() > 0);
        // «Lumen Games» ya estaba en jpa-datos.sql: no se crea otra fila
        assertEquals(antes, desarrolladoras.count());
    }

    @Test
    void deleteBorraElJuego() {
        Juego creado = repositorio.create(new Juego(null, "Nave Efímera", "Arcade", new BigDecimal("2.99"), "Nube Roja"));
        assertTrue(repositorio.delete(creado.getId()));
        assertTrue(repositorio.findById(creado.getId()).isEmpty());
    }
}
```

Completa el TODO 5 y ejecuta:

```sh
mvn test -Dtest=JuegoJpaRepositoryTest
```

### Línea a línea

1. `@AutoConfigureTestDatabase(replace = NONE)`: no cambia la base de datos por una en memoria.
2. `@ActiveProfiles("jpa")`: carga los scripts de las tres tablas.
3. `@Import(JuegoJpaRepository.class)`: tu repositorio no es de Spring Data: hay que pedirlo.
4. Transacción por prueba: lo que crea una prueba no lo ve la siguiente.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>NoSuchBeanDefinitionException: … JuegoJpaRepository</code></pre><p>Falta <code>@Import</code>.</p><p><strong>Solución:</strong> Los slices no escanean tus <code>@Repository</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>no such table: juegos</code></pre><p>No se ha activado el perfil <code>jpa</code> y no se han ejecutado los scripts.</p><p><strong>Solución:</strong> Añade <code>@ActiveProfiles("jpa")</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Con el TODO 5 hecho

<details markdown="1">
<summary>Ver respuesta</summary>

`Tests run: 2, Failures: 0, Errors: 0`

</details>

**2.** En la consola

<details markdown="1">
<summary>Ver respuesta</summary>

El SQL de Hibernate: `insert into juegos …`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué hace `@Import(JuegoJpaRepository.class)`?

<details markdown="1">
<summary>Ver solución</summary>

Añade tu repositorio al contexto de la prueba.

</details>

**B2.** ¿Se guarda lo que crea la prueba?

<details markdown="1">
<summary>Ver solución</summary>

No: la transacción se deshace al terminar.

</details>

### Estándar

**E1.** ¿Por qué el número de desarrolladoras no cambia al crear un juego de «Lumen Games»?

<details markdown="1">
<summary>Ver solución</summary>

Porque `buscarOCrear` reutiliza la que ya existe.

</details>

### Reto (opcional)

Prueba que borrar un juego borra también sus reseñas (cuenta las filas de `resenas` con `ResenaEntityRepository`).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-2-3-1" data-grupo="spring-A1-2-3"><span>Sé qué crea <code>@DataJpaTest</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-3-2" data-grupo="spring-A1-2-3"><span>Sé usar SQLite en la prueba.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-3-3" data-grupo="spring-A1-2-3"><span>He completado el TODO 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-3-4" data-grupo="spring-A1-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-3-5" data-grupo="spring-A1-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA1/03-integracion/' | relative_url }}">A1.3 · Integración →</a>
</div>
