---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "Pruebas con MockMvc"
search_title: "Spring · Nivel 08.3.1 · Pruebas con MockMvc"
search_description: "MockMvc lanza peticiones a la API sin abrir un puerto; cada andExpect comprueba una parte de la respuesta."
permalink: /spring/leccion08/03-probar-el-contrato/01-pruebas-con-mockmvc/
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

# Pruebas con MockMvc

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">35 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.3 · Probar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer una prueba MockMvc.
- Comprobar código, cabeceras y JSON.
- Completar los TODO 5 y 6.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 08.2 terminada.

<div class="cla-note"><strong>En una frase</strong><p><strong>MockMvc</strong> lanza peticiones a la API sin abrir un puerto; cada <code>andExpect</code> comprueba una parte de la respuesta.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoControllerTest.java. En el centro, qué pasa en tres pasos: 1, Petición: mvc.perform(..); 2, Comprobación: andExpect por cada parte; 3, Resultado: Verde si todo coincide. A la derecha, qué comprobar: Con los TODO sin hacer → Dos pruebas en error; Con los TODO hechos → [INFO] Tests run: 3, Failures: 0, Errors. Debajo: una prueba es una predicción que se comprueba sola." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoControllerTest.java. En el centro, qué pasa en tres pasos: 1, Petición: mvc.perform(..); 2, Comprobación: andExpect por cada parte; 3, Resultado: Verde si todo coincide. A la derecha, qué comprobar: Con los TODO sin hacer → Dos pruebas en error; Con los TODO hechos → [INFO] Tests run: 3, Failures: 0, Errors. Debajo: una prueba es una predicción que se comprueba sola.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@SpringBootTest</code> y <code>@AutoConfigureMockMvc</code>: arranca la aplicación entera y prepara MockMvc.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>mvc.perform(...)</code>. <code>andExpect</code> por cada parte. Verde si todo coincide.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Con los TODO sin hacer: dos pruebas en error: <code>TODO 5 sin hacer</code> y <code>TODO 6 sin hacer</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> una prueba es una predicción que se comprueba sola.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/test/java/aula/juegos/JuegoControllerTest.java**

```java
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@DirtiesContext
class JuegoControllerTest {

    @Autowired
    private MockMvc mvc;

    @Test
    void listarDevuelveLosTresJuegosDeEjemplo() throws Exception {
        mvc.perform(get("/api/juegos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3));
    }

    @Test
    void buscarUnJuegoQueNoExisteDevuelve404() throws Exception {
        mvc.perform(get("/api/juegos/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void crearDevuelve201ConLocation() throws Exception {
        String nuevo = "{\"titulo\":\"Torre de Cristal\",\"genero\":\"Puzle\",\"precio\":4.99,\"desarrolladora\":\"Lumen Games\"}";
        mvc.perform(post("/api/juegos").contentType(MediaType.APPLICATION_JSON).content(nuevo))
                .andExpect(status().isCreated())
                .andExpect(header().exists("Location"))
                .andExpect(jsonPath("$.titulo").value("Torre de Cristal"));
    }
}
```

Completa los TODO 5 y 6 y ejecuta:

```sh
mvn test -Dtest=JuegoControllerTest
```

### Línea a línea

1. `@SpringBootTest` y `@AutoConfigureMockMvc`: arranca la aplicación entera y prepara MockMvc.
2. `mvc.perform(get(…))`: lanza la petición.
3. `status().isNotFound()`: comprueba el código.
4. `jsonPath("$.titulo")`: lee un campo del JSON: `$` es la raíz.
5. `@DirtiesContext`: la siguiente clase de pruebas empieza con los tres juegos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>No qualifying bean of type &#x27;MockMvc&#x27;</code></pre><p>Falta <code>@AutoConfigureMockMvc</code>.</p><p><strong>Solución:</strong> Añádelo junto a <code>@SpringBootTest</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Una prueba pasa sola y falla con las demás</strong><p>Otra prueba ha cambiado los datos.</p><p><strong>Solución:</strong> Usa <code>@DirtiesContext</code> o datos que no choquen.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Con los TODO sin hacer

<details markdown="1">
<summary>Ver respuesta</summary>

Dos pruebas en error: `TODO 5 sin hacer` y `TODO 6 sin hacer`

</details>

**2.** Con los TODO hechos

<details markdown="1">
<summary>Ver respuesta</summary>

[INFO] Tests run: 3, Failures: 0, Errors: 0, Skipped: 0
[INFO]  -- in aula.juegos.JuegoControllerTest
[INFO] BUILD SUCCESS

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la prueba del 404.

<details markdown="1">
<summary>Ver solución</summary>

```java
mvc.perform(get("/api/juegos/99"))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.status").value(404));
```

</details>

**B2.** ¿Qué comprueba `header().exists("Location")`?

<details markdown="1">
<summary>Ver solución</summary>

Que la respuesta trae la cabecera Location.

</details>

### Estándar

**E1.** ¿Qué expresión `jsonPath` lee el primer error de validación?

<details markdown="1">
<summary>Ver solución</summary>

`$.errores[0].campo`.

</details>

### Reto (opcional)

Escribe una prueba que envíe `juego-invalido.json` y compruebe que `errores` tiene tres elementos.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-3-1-1" data-grupo="spring-08-3-1"><span>Sé leer una prueba MockMvc.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-1-2" data-grupo="spring-08-3-1"><span>Sé comprobar código, cabeceras y JSON.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-1-3" data-grupo="spring-08-3-1"><span>He completado los TODO 5 y 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-1-4" data-grupo="spring-08-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-1-5" data-grupo="spring-08-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/02-exportar-openapi-json/' | relative_url }}">08.3.2 · Exportar <code>openapi.json</code> →</a>
</div>
