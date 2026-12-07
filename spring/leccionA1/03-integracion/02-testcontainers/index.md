---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "Testcontainers (si tienes Docker)"
search_title: "Spring · Nivel A1.3.2 · Testcontainers (si tienes Docker)"
search_description: "Testcontainers arranca un PostgreSQL de verdad en Docker durante la prueba y @ServiceConnection le pasa a Spring sus datos de conexión."
permalink: /spring/leccionA1/03-integracion/02-testcontainers/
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

# Testcontainers (si tienes Docker)

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A1.3 · Integración</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué resuelve Testcontainers.
- Leer una prueba con `@Container` y `@ServiceConnection`.
- Saber qué pasa sin Docker.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel A1.3.1 terminado; Docker es opcional.

<div class="cla-note"><strong>En una frase</strong><p><strong>Testcontainers</strong> arranca un PostgreSQL de verdad en Docker durante la prueba y <strong><code>@ServiceConnection</code></strong> le pasa a Spring sus datos de conexión.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/A1-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/A1-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de PostgresContenedorTest (en el…. En el centro, qué pasa en tres pasos: 1, Arrancar: PostgreSQL en Docker; 2, Conectar: @ServiceConnection; 3, Apagar: Al terminar, el contenedor desaparece. A la derecha, qué comprobar: Con Docker → Descarga postgres:17 la primera vez; Sin Docker → Tests run: 1, Skipped: 1. Debajo: la base de datos de producción, solo durante la prueba." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de PostgresContenedorTest (en el…. En el centro, qué pasa en tres pasos: 1, Arrancar: PostgreSQL en Docker; 2, Conectar: @ServiceConnection; 3, Apagar: Al terminar, el contenedor desaparece. A la derecha, qué comprobar: Con Docker → Descarga postgres:17 la primera vez; Sin Docker → Tests run: 1, Skipped: 1. Debajo: la base de datos de producción, solo durante la prueba.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Container</code>: el contenedor arranca antes de las pruebas y se apaga después.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>PostgreSQL en Docker. <code>@ServiceConnection</code>. Al terminar, el contenedor desaparece.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Con Docker: descarga <code>postgres:17</code> la primera vez y la prueba pasa.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la base de datos de producción, solo durante la prueba.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**PostgresContenedorTest (en el proyecto de la lección A3)**

```java
@Testcontainers(disabledWithoutDocker = true)
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("postgres")
class PostgresContenedorTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17");

    @Autowired
    private MockMvc mvc;

    @Test
    void losDatosDeEjemploEstanEnPostgres() throws Exception {
        mvc.perform(get("/api/juegos/1"))
                .andExpect(status().isOk());
    }
}
```

Si tienes Docker, ejecuta en el proyecto de la lección A3:

```sh
mvn test -Dtest=PostgresContenedorTest
```

### Línea a línea

1. `@Container`: el contenedor arranca antes de las pruebas y se apaga después.
2. `@ServiceConnection`: URL, usuario y clave del contenedor, sin escribirlos.
3. `disabledWithoutDocker = true`: sin Docker, la prueba se salta: no falla.
4. SQLite frente a PostgreSQL: lo que funciona en uno puede fallar en el otro.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Could not find a valid Docker environment</code></pre><p>Docker no está arrancado.</p><p><strong>Solución:</strong> Arráncalo o acepta que la prueba se salte.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: La primera ejecución tarda minutos</strong><p>Descarga la imagen.</p><p><strong>Solución:</strong> Las siguientes son rápidas.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Con Docker

<details markdown="1">
<summary>Ver respuesta</summary>

Descarga `postgres:17` la primera vez y la prueba pasa

</details>

**2.** Sin Docker

<details markdown="1">
<summary>Ver respuesta</summary>

`Tests run: 1, Skipped: 1`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué hace `@ServiceConnection`?

<details markdown="1">
<summary>Ver solución</summary>

Pasa a Spring los datos de conexión del contenedor.

</details>

**B2.** ¿Qué pasa sin Docker?

<details markdown="1">
<summary>Ver solución</summary>

La prueba se salta.

</details>

### Estándar

**E1.** ¿Por qué no basta con probar en SQLite?

<details markdown="1">
<summary>Ver solución</summary>

Porque producción usa PostgreSQL y el SQL o los tipos pueden comportarse distinto.

</details>

### Reto (opcional)

Busca en la documentación de Testcontainers qué otros servicios ofrece y elige uno útil para PIXEL PLAY.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-3-2-1" data-grupo="spring-A1-3-2"><span>Sé qué resuelve Testcontainers.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-2-2" data-grupo="spring-A1-3-2"><span>Sé leer la prueba.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-2-3" data-grupo="spring-A1-3-2"><span>Sé qué pasa sin Docker.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-2-4" data-grupo="spring-A1-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-2-5" data-grupo="spring-A1-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/03-integracion/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA1/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
