---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "`@WebMvcTest` y `@MockitoBean`"
search_title: "Spring · Nivel A1.2.2 · `@WebMvcTest` y `@MockitoBean`"
search_description: "En @WebMvcTest el servicio es un mock: con when(…).thenReturn(…) o thenThrow(…) decides qué devuelve y compruebas solo la traducción a HTTP."
permalink: /spring/leccionA1/02-probar-con-spring/02-webmvctest-y-mockitobean/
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

# `@WebMvcTest` y `@MockitoBean`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A1.2 · Probar con Spring</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Probar el controlador con un servicio simulado.
- Decir qué devuelve el mock con `when`.
- Completar el TODO 4.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>En <strong><code>@WebMvcTest</code></strong> el servicio es un <strong>mock</strong>: con <code>when(…).thenReturn(…)</code> o <code>thenThrow(…)</code> decides qué devuelve y compruebas solo la traducción a HTTP.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/A1-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/A1-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoControllerWebTest.java. En el centro, qué pasa en tres pasos: 1, Una capa: Controlador y advice; 2, Un mock: El servicio responde lo que tú dices; 3, HTTP: Compruebas código y JSON. A la derecha, qué comprobar: Con el TODO 4 hecho → Tests run: 3, Failures: 0, Errors: 0; unIdNegativoResponde400SinLlamarAlServicio → Pasa sin when. Debajo: pruebas la traducción a HTTP, no las reglas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoControllerWebTest.java. En el centro, qué pasa en tres pasos: 1, Una capa: Controlador y advice; 2, Un mock: El servicio responde lo que tú dices; 3, HTTP: Compruebas código y JSON. A la derecha, qué comprobar: Con el TODO 4 hecho → Tests run: 3, Failures: 0, Errors: 0; unIdNegativoResponde400SinLlamarAlServicio → Pasa sin when. Debajo: pruebas la traducción a HTTP, no las reglas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@WebMvcTest(JuegoController.class)</code>: solo ese controlador, con <code>ErroresRest</code> y Jackson.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Controlador y advice. El servicio responde lo que tú dices. Compruebas código y JSON.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Con el TODO 4 hecho: <code>Tests run: 3, Failures: 0, Errors: 0</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> pruebas la traducción a HTTP, no las reglas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/test/java/aula/juegos/pruebas/JuegoControllerWebTest.java**

```java
@WebMvcTest(JuegoController.class)
class JuegoControllerWebTest {

    @Autowired
    private MockMvc mvc;

    @MockitoBean
    private JuegoServicio servicio;

    @Test
    void buscarDevuelveElJuegoEnJson() throws Exception {
        when(servicio.buscar(2)).thenReturn(new Juego(2L, "Castillo de Bits", "Aventura", new BigDecimal("9.99"), "Lumen Games"));
        mvc.perform(get("/api/juegos/2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Castillo de Bits"));
    }

    @Test
    void siElServicioLanzaNoEncontradoLaRespuestaEs404() throws Exception {
        when(servicio.buscar(99)).thenThrow(new RecursoNoEncontradoException("No existe ningún juego con id 99."));
        mvc.perform(get("/api/juegos/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void unIdNegativoResponde400SinLlamarAlServicio() throws Exception {
        mvc.perform(get("/api/juegos/-1")).andExpect(status().isBadRequest());
    }
}
```

Completa el TODO 4 y ejecuta:

```sh
mvn test -Dtest=JuegoControllerWebTest
```

### Línea a línea

1. `@WebMvcTest(JuegoController.class)`: solo ese controlador, con `ErroresRest` y Jackson.
2. `@MockitoBean JuegoServicio`: un servicio simulado dentro del contexto.
3. `when(servicio.buscar(2)).thenReturn(…)`: si el controlador llama a `buscar(2)`, recibe ese juego.
4. `thenThrow(…)`: simula el error: así pruebas el 404 sin datos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>NoSuchBeanDefinitionException: … JuegoServicio</code></pre><p>Falta <code>@MockitoBean</code>.</p><p><strong>Solución:</strong> Declara el servicio simulado.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: El mock devuelve <code>null</code></strong><p>No has dicho qué devolver para esos argumentos.</p><p><strong>Solución:</strong> Usa <code>when</code> con el mismo id que pide la petición.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Con el TODO 4 hecho

<details markdown="1">
<summary>Ver respuesta</summary>

`Tests run: 3, Failures: 0, Errors: 0`

</details>

**2.** `unIdNegativoResponde400SinLlamarAlServicio`

<details markdown="1">
<summary>Ver respuesta</summary>

Pasa sin `when`: la validación corta antes del servicio

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el `when` del TODO 4.

<details markdown="1">
<summary>Ver solución</summary>

```java
when(servicio.buscar(99)).thenThrow(new RecursoNoEncontradoException("No existe ningún juego con id 99."));
```

</details>

**B2.** ¿Qué crea Spring además del controlador?

<details markdown="1">
<summary>Ver solución</summary>

`ErroresRest`, Jackson y la validación.

</details>

### Estándar

**E1.** ¿Qué prueba esta clase que no prueba `JuegoServicioTest`?

<details markdown="1">
<summary>Ver solución</summary>

Que las excepciones se convierten en el código y el JSON correctos.

</details>

### Reto (opcional)

Añade una prueba del POST con `juego-invalido.json` que compruebe `$.errores[0].campo`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-2-2-1" data-grupo="spring-A1-2-2"><span>Sé crear un mock con <code>@MockitoBean</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-2-2" data-grupo="spring-A1-2-2"><span>Sé usar <code>when</code>, <code>thenReturn</code> y <code>thenThrow</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-2-3" data-grupo="spring-A1-2-2"><span>He completado el TODO 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-2-4" data-grupo="spring-A1-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-2-5" data-grupo="spring-A1-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/03-datajpatest/' | relative_url }}">A1.2.3 · <code>@DataJpaTest</code> →</a>
</div>
