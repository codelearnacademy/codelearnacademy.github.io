---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "Pruebas de integración"
search_title: "Spring · Nivel A1.3.1 · Pruebas de integración"
search_description: "Con webEnvironment = RANDOM_PORT la aplicación arranca entera con Tomcat y la prueba le habla por HTTP con RestClient, como curl."
permalink: /spring/leccionA1/03-integracion/01-pruebas-de-integracion/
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

# Pruebas de integración

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A1.3 · Integración</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Arrancar Tomcat en un puerto aleatorio.
- Hacer peticiones con `RestClient`.
- Completar el TODO 6.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección A1.2 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Con <strong><code>webEnvironment = RANDOM_PORT</code></strong> la aplicación arranca entera con Tomcat y la prueba le habla por HTTP con <strong><code>RestClient</code></strong>, como curl.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/A1-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/A1-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ApiIntegracionTest.java. En el centro, qué pasa en tres pasos: 1, Arrancar: Toda la aplicación, con Tomcat; 2, Hablar: HTTP de verdad con RestClient; 3, Comprobar: Código, cabeceras y cuerpo. A la derecha, qué comprobar: En la consola → Tomcat started on port 51734 (un puerto…; Con el TODO 6 hecho → Tests run: 2, Failures: 0, Errors: 0. Debajo: la prueba más parecida a un cliente real." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ApiIntegracionTest.java. En el centro, qué pasa en tres pasos: 1, Arrancar: Toda la aplicación, con Tomcat; 2, Hablar: HTTP de verdad con RestClient; 3, Comprobar: Código, cabeceras y cuerpo. A la derecha, qué comprobar: En la consola → Tomcat started on port 51734 (un puerto…; Con el TODO 6 hecho → Tests run: 2, Failures: 0, Errors: 0. Debajo: la prueba más parecida a un cliente real.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>RANDOM_PORT</code>: Tomcat escucha en un puerto libre.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Toda la aplicación, con Tomcat. HTTP de verdad con <code>RestClient</code>. Código, cabeceras y cuerpo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>En la consola: <code>Tomcat started on port 51734</code> (un puerto distinto cada vez).</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la prueba más parecida a un cliente real.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/test/java/aula/juegos/pruebas/ApiIntegracionTest.java**

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("memoria")
class ApiIntegracionTest {

    @LocalServerPort
    private int puerto;

    private RestClient cliente() {
        return RestClient.create("http://localhost:" + puerto);
    }

    @Test
    void laColeccionRespondeJson() {
        var respuesta = cliente().get().uri("/api/juegos").retrieve().toEntity(String.class);
        assertEquals(200, respuesta.getStatusCode().value());
        assertTrue(respuesta.getHeaders().getContentType().toString().startsWith("application/json"));
    }

    @Test
    void unJuegoQueNoExisteResponde404ConProblemDetail() {
        var respuesta = cliente().get().uri("/api/juegos/999999").retrieve()
                .onStatus(HttpStatusCode::is4xxClientError, (peticion, r) -> { })
                .toEntity(String.class);
        assertEquals(404, respuesta.getStatusCode().value());
        assertTrue(respuesta.getHeaders().getContentType().toString().startsWith("application/problem+json"));
    }
}
```

Completa el TODO 6 y ejecuta:

```sh
mvn test -Dtest=ApiIntegracionTest
```

### Línea a línea

1. `RANDOM_PORT`: Tomcat escucha en un puerto libre.
2. `@LocalServerPort`: la prueba recibe ese puerto.
3. `retrieve().toEntity(String.class)`: código, cabeceras y cuerpo.
4. `onStatus(…, (peticion, r) -> { })`: sin él, un 404 lanzaría una excepción en el cliente.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>HttpClientErrorException$NotFound</code></pre><p><code>RestClient</code> lanza una excepción con los 4xx.</p><p><strong>Solución:</strong> Añade <code>onStatus</code> para tratarlo tú.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar el puerto 8080</strong><p>Choca con la aplicación arrancada.</p><p><strong>Solución:</strong> Usa <code>RANDOM_PORT</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** En la consola

<details markdown="1">
<summary>Ver respuesta</summary>

`Tomcat started on port 51734` (un puerto distinto cada vez)

</details>

**2.** Con el TODO 6 hecho

<details markdown="1">
<summary>Ver respuesta</summary>

`Tests run: 2, Failures: 0, Errors: 0`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué anotación da el puerto a la prueba?

<details markdown="1">
<summary>Ver solución</summary>

`@LocalServerPort`.

</details>

**B2.** ¿Qué tipo de prueba es la más realista?

<details markdown="1">
<summary>Ver solución</summary>

La de integración.

</details>

### Estándar

**E1.** Copia la salida de las cuatro clases en verde.

<details markdown="1">
<summary>Ver solución</summary>

```text
[INFO] Tests run: 5, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.JuegoServicioTest
[INFO] Tests run: 3, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.JuegoControllerWebTest
[INFO] Tests run: 2, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.JuegoJpaRepositoryTest
[INFO] Tests run: 2, Failures: 0, Errors: 0 -- in aula.juegos.pruebas.ApiIntegracionTest
[INFO] BUILD SUCCESS
```

</details>

### Reto (opcional)

Añade una prueba que mida con `System.nanoTime()` cuánto tarda `GET /api/juegos` y compruebe que es menos de un segundo.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-3-1-1" data-grupo="spring-A1-3-1"><span>Sé arrancar la aplicación en un puerto aleatorio.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-1-2" data-grupo="spring-A1-3-1"><span>Sé usar <code>RestClient</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-1-3" data-grupo="spring-A1-3-1"><span>He completado el TODO 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-1-4" data-grupo="spring-A1-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-3-1-5" data-grupo="spring-A1-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/03-integracion/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA1/03-integracion/02-testcontainers/' | relative_url }}">A1.3.2 · Testcontainers (si tienes Docker) →</a>
</div>
