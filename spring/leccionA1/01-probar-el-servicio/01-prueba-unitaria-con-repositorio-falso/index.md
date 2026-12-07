---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "Prueba unitaria con un repositorio falso"
search_title: "Spring · Nivel A1.1.1 · Prueba unitaria con un repositorio falso"
search_description: "Como JuegoServicio solo conoce IJuegoRepository, en la prueba le pasas un repositorio falso y compruebas sus reglas sin Spring."
permalink: /spring/leccionA1/01-probar-el-servicio/01-prueba-unitaria-con-repositorio-falso/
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

# Prueba unitaria con un repositorio falso

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A1.1 · Probar el servicio</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Situar las pruebas en la pirámide.
- Crear el servicio con un repositorio falso.
- Escribir una prueba con preparar, actuar y comprobar.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 09 terminada y el ZIP `A1-juegos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p>Como <code>JuegoServicio</code> solo conoce <code>IJuegoRepository</code>, en la prueba le pasas un <strong>repositorio falso</strong> y compruebas sus reglas sin Spring.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/A1-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/A1-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de La pirámide de pruebas. En el centro, qué pasa en tres pasos: 1, Aislar: El servicio recibe un repositorio falso; 2, Probar: Una regla por prueba; 3, Rápido: Sin Spring: milisegundos. A la derecha, qué comprobar: Con los TODO sin hacer → Tests run: 5, Failures: 0, Errors: 3; ¿Arranca Spring? → No: no aparece el logotipo de Spring. Debajo: si el servicio solo conoce la interfaz, se puede probar solo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de La pirámide de pruebas. En el centro, qué pasa en tres pasos: 1, Aislar: El servicio recibe un repositorio falso; 2, Probar: Una regla por prueba; 3, Rápido: Sin Spring: milisegundos. A la derecha, qué comprobar: Con los TODO sin hacer → Tests run: 5, Failures: 0, Errors: 3; ¿Arranca Spring? → No: no aparece el logotipo de Spring. Debajo: si el servicio solo conoce la interfaz, se puede probar solo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>new JuegoServicio(repositorio)</code>: inyección por constructor a mano, como en la lección 01.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El servicio recibe un repositorio falso. Una regla por prueba. Sin Spring: milisegundos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Con los TODO sin hacer: <code>Tests run: 5, Failures: 0, Errors: 3</code>: tres pruebas lanzan «TODO n sin hacer».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> si el servicio solo conoce la interfaz, se puede probar solo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**La pirámide de pruebas**

```text
          ▲ más lentas, más realistas
         ╱ ╲      Integración (A1.3): Tomcat + HTTP de verdad
        ╱───╲
       ╱     ╲    Con Spring (A1.2): una capa cada vez
      ╱───────╲   @WebMvcTest · @DataJpaTest
     ╱         ╲
    ╱───────────╲ Unitarias (A1.1): el servicio solo
   ▼ más rápidas, más numerosas
```

**src/test/java/aula/juegos/pruebas/RepositorioFalso.java**

```java
class RepositorioFalso implements IJuegoRepository {
private final List<Juego> juegos = new ArrayList<>();
private long siguienteId = 1;
private int creaciones;

@Override
public List<Juego> findAll() {
    return List.copyOf(juegos);
}

@Override
public Optional<Juego> findById(Long id) {
    return juegos.stream().filter(juego -> juego.getId().equals(id)).findFirst();
}

@Override
public Juego create(Juego juego) {
    creaciones++;
    Juego conId = juego.conId(siguienteId++);
    juegos.add(conId);
    return conId;
}
```

**src/test/java/aula/juegos/pruebas/JuegoServicioTest.java**

```java
class JuegoServicioTest {
private RepositorioFalso repositorio;
private JuegoServicio servicio;

@BeforeEach
void preparar() {
    // Arrange común: un servicio nuevo con un repositorio vacío antes de cada prueba
    repositorio = new RepositorioFalso();
    servicio = new JuegoServicio(repositorio);
}

private static Juego juego(String titulo) {
    return new Juego(null, titulo, "Aventura", new BigDecimal("9.99"), "Lumen Games");
}

@Test
void crearDevuelveElJuegoConId() {
    // Act
    Juego creado = servicio.crear(juego("Castillo de Bits"));
    // Assert
    assertEquals(1L, creado.getId());
    assertEquals("Castillo de Bits", creado.getTitulo());
}
```

Ejecuta las pruebas del servicio:

```sh
mvn test -Dtest=JuegoServicioTest
```

### Línea a línea

1. `new JuegoServicio(repositorio)`: inyección por constructor a mano, como en la lección 01.
2. `@BeforeEach`: antes de cada prueba, un servicio y un repositorio nuevos.
3. Preparar, actuar, comprobar: los datos, la llamada y los `assertEquals`.
4. Sin Spring: la prueba tarda milisegundos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Una prueba depende de otra</strong><p>Comparten el mismo repositorio.</p><p><strong>Solución:</strong> Crea el servicio en <code>@BeforeEach</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Probar el servicio con el repositorio real</strong><p>La prueba depende de un fichero o una base de datos.</p><p><strong>Solución:</strong> Usa el falso: pruebas las reglas, no el almacenamiento.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Con los TODO sin hacer

<details markdown="1">
<summary>Ver respuesta</summary>

`Tests run: 5, Failures: 0, Errors: 3`: tres pruebas lanzan «TODO n sin hacer»

</details>

**2.** ¿Arranca Spring?

<details markdown="1">
<summary>Ver respuesta</summary>

No: no aparece el logotipo de Spring

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué recibe el servicio en la prueba?

<details markdown="1">
<summary>Ver solución</summary>

Un `RepositorioFalso`.

</details>

**B2.** ¿Qué hace `@BeforeEach`?

<details markdown="1">
<summary>Ver solución</summary>

Prepara un servicio nuevo antes de cada prueba.

</details>

### Estándar

**E1.** ¿Qué id tiene el primer juego que crea el servicio en la prueba?

<details markdown="1">
<summary>Ver solución</summary>

1, porque el repositorio falso empieza vacío.

</details>

### Reto (opcional)

Escribe una prueba que cree dos juegos y compruebe que `listar()` devuelve dos.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-1-1-1" data-grupo="spring-A1-1-1"><span>Sé dónde están las unitarias en la pirámide.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-1-2" data-grupo="spring-A1-1-1"><span>Sé usar un repositorio falso.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-1-3" data-grupo="spring-A1-1-1"><span>Sé escribir preparar, actuar y comprobar.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-1-4" data-grupo="spring-A1-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-1-5" data-grupo="spring-A1-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/02-probar-el-404-y-el-409/' | relative_url }}">A1.1.2 · Probar el 404 y el 409 →</a>
</div>
