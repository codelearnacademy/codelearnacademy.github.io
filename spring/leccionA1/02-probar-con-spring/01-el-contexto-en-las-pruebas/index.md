---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "El contexto de Spring en las pruebas"
search_title: "Spring · Nivel A1.2.1 · El contexto de Spring en las pruebas"
search_description: "@SpringBootTest arranca la aplicación entera; un slice como @WebMvcTest o @DataJpaTest arranca solo una capa: más rápido y más centrado."
permalink: /spring/leccionA1/02-probar-con-spring/01-el-contexto-en-las-pruebas/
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

# El contexto de Spring en las pruebas

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A1.2 · Probar con Spring</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir `@SpringBootTest` de los *slices*.
- Saber qué crea cada anotación.
- Elegir la anotación para cada prueba.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección A1.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@SpringBootTest</code></strong> arranca la aplicación entera; un <strong>slice</strong> como <code>@WebMvcTest</code> o <code>@DataJpaTest</code> arranca solo una capa: más rápido y más centrado.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/A1-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/A1-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Qué crea cada anotación. En el centro, qué pasa en tres pasos: 1, Todo: @SpringBootTest; 2, Una capa: @WebMvcTest, @DataJpaTest; 3, Nada: Prueba unitaria. A la derecha, qué comprobar: ¿Cuál tarda más? → ComprobarMemoria: arranca toda la aplicación; ¿Crea @WebMvcTest el JuegoServicio real? → No. Debajo: arranca solo lo que necesitas probar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Qué crea cada anotación. En el centro, qué pasa en tres pasos: 1, Todo: @SpringBootTest; 2, Una capa: @WebMvcTest, @DataJpaTest; 3, Nada: Prueba unitaria. A la derecha, qué comprobar: ¿Cuál tarda más? → ComprobarMemoria: arranca toda la aplicación; ¿Crea @WebMvcTest el JuegoServicio real? → No. Debajo: arranca solo lo que necesitas probar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Slice: una rebanada de la aplicación: una capa.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@SpringBootTest</code>. <code>@WebMvcTest</code>, <code>@DataJpaTest</code>. Prueba unitaria.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Cuál tarda más?: <code>ComprobarMemoria</code>: arranca toda la aplicación.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> arranca solo lo que necesitas probar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Qué crea cada anotación**

```text
@SpringBootTest   todo: controladores, servicios, repositorios, base de datos
@WebMvcTest       controladores, @RestControllerAdvice, Jackson, validación
                  (el servicio lo pones tú con @MockitoBean)
@DataJpaTest      JPA, repositorios de Spring Data, base de datos, transacciones
                  (cada prueba se deshace al terminar)
sin anotación     nada: prueba unitaria
```

Compara el tiempo de `JuegoServicioTest` con el de `ComprobarMemoria` en la salida de Maven.

### Línea a línea

1. Slice: una rebanada de la aplicación: una capa.
2. Más rápido: Spring crea menos beans.
3. Comprobadores de la ruta: usaban `@SpringBootTest`: probaban todo junto.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>@SpringBootTest</code> para todo</strong><p>Las pruebas tardan y fallan por causas ajenas a lo que prueban.</p><p><strong>Solución:</strong> Usa el slice de la capa.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Esperar un bean que el slice no crea</strong><p><code>NoSuchBeanDefinitionException</code> al arrancar la prueba.</p><p><strong>Solución:</strong> Añádelo con <code>@MockitoBean</code> o <code>@Import</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Cuál tarda más?

<details markdown="1">
<summary>Ver respuesta</summary>

`ComprobarMemoria`: arranca toda la aplicación

</details>

**2.** ¿Crea `@WebMvcTest` el `JuegoServicio` real?

<details markdown="1">
<summary>Ver respuesta</summary>

No: hay que darle un mock

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué anotación prueba solo la capa web?

<details markdown="1">
<summary>Ver solución</summary>

`@WebMvcTest`.

</details>

**B2.** ¿Y solo JPA?

<details markdown="1">
<summary>Ver solución</summary>

`@DataJpaTest`.

</details>

### Estándar

**E1.** ¿Qué anotación usarías para comprobar el JSON de un 404?

<details markdown="1">
<summary>Ver solución</summary>

`@WebMvcTest` con el servicio simulado.

</details>

### Reto (opcional)

Haz una tabla con las seis clases de prueba del proyecto y la anotación que usa cada una.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-2-1-1" data-grupo="spring-A1-2-1"><span>Sé qué arranca <code>@SpringBootTest</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-1-2" data-grupo="spring-A1-2-1"><span>Sé qué es un slice.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-1-3" data-grupo="spring-A1-2-1"><span>Sé elegir la anotación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-1-4" data-grupo="spring-A1-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-2-1-5" data-grupo="spring-A1-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/02-webmvctest-y-mockitobean/' | relative_url }}">A1.2.2 · <code>@WebMvcTest</code> y <code>@MockitoBean</code> →</a>
</div>
