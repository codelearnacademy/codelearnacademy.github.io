---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Swagger UI como cliente"
search_title: "Spring · Nivel 04.3.2 · Swagger UI como cliente"
search_description: "Swagger UI muestra todas las operaciones de la API y deja probarlas desde el navegador con Try it out."
permalink: /spring/leccion04/03-probar-una-api/02-swagger-ui-como-cliente/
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

# Swagger UI como cliente

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.3 · Probar una API</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Abrir Swagger UI.
- Lanzar una petición con «Try it out».
- Leer el código, las cabeceras y el cuerpo.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>Swagger UI</strong> muestra todas las operaciones de la API y deja probarlas desde el navegador con <strong>Try it out</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Pasos en Swagger UI. En el centro, qué pasa en tres pasos: 1, Abrir: /swagger-ui/index.html; 2, Probar: Try it out y Execute; 3, Leer: Code, cabeceras y cuerpo. A la derecha, qué comprobar: Execute en el POST con el ejemplo → Code 201 y location; Execute otra vez sin cambiar nada → Code 409. Debajo: Swagger UI es un cliente que ya conoce el contrato." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Pasos en Swagger UI. En el centro, qué pasa en tres pasos: 1, Abrir: /swagger-ui/index.html; 2, Probar: Try it out y Execute; 3, Leer: Code, cabeceras y cuerpo. A la derecha, qué comprobar: Execute en el POST con el ejemplo → Code 201 y location; Execute otra vez sin cambiar nada → Code 409. Debajo: Swagger UI es un cliente que ya conoce el contrato.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Etiqueta «Juegos»: agrupa las operaciones del controlador.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>/swagger-ui/index.html</code>. Try it out y Execute. Code, cabeceras y cuerpo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Execute en el POST con el ejemplo: <code>Code 201</code> y <code>location: /api/juegos/4</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Swagger UI es un cliente que ya conoce el contrato.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Pasos en Swagger UI**

```text
1. Abre http://localhost:8080/swagger-ui/index.html
2. Despliega  POST /api/juegos  Crea un juego
3. Pulsa  Try it out: aparece un cuerpo de ejemplo
4. Pulsa  Execute
5. Mira  Server response: Code 201, cabeceras (location) y cuerpo
```

Repite en Swagger UI las filas 6 y 8 del cuaderno.

### Línea a línea

1. Etiqueta «Juegos»: agrupa las operaciones del controlador.
2. Cuerpo de ejemplo: sale de las anotaciones del código (lección 08).
3. Curl: Swagger UI muestra el curl equivalente a cada petición.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: No aparece «Try it out»</strong><p>La página no ha terminado de cargar o la API no está arrancada.</p><p><strong>Solución:</strong> Recarga con la API en marcha.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Swagger UI y curl dan resultados distintos</strong><p>Has cambiado datos entre una prueba y otra.</p><p><strong>Solución:</strong> Reinicia la API para volver a los tres juegos.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Execute en el POST con el ejemplo

<details markdown="1">
<summary>Ver respuesta</summary>

`Code 201` y `location: /api/juegos/4`

</details>

**2.** Execute otra vez sin cambiar nada

<details markdown="1">
<summary>Ver respuesta</summary>

`Code 409`: el título ya existe

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Dónde ves el código de estado en Swagger UI?

<details markdown="1">
<summary>Ver solución</summary>

En «Server response», columna Code.

</details>

**B2.** ¿Qué muestra Swagger UI encima de la respuesta?

<details markdown="1">
<summary>Ver solución</summary>

El curl equivalente.

</details>

### Estándar

**E1.** Copia el curl que genera Swagger UI para `GET /api/juegos/2`.

<details markdown="1">
<summary>Ver solución</summary>

curl -X 'GET' 'http://localhost:8080/api/juegos/2' -H 'accept: */*'

</details>

### Reto (opcional)

Abre http://localhost:8080/v3/api-docs. ¿Qué relación tiene ese JSON con Swagger UI?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-3-2-1" data-grupo="spring-04-3-2"><span>Sé abrir Swagger UI.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-2-2" data-grupo="spring-04-3-2"><span>Sé usar Try it out.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-2-3" data-grupo="spring-04-3-2"><span>Sé leer la respuesta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-2-4" data-grupo="spring-04-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-2-5" data-grupo="spring-04-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/03-probar-una-api/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/03-probar-una-api/03-cuaderno-de-predicciones/' | relative_url }}">04.3.3 · Cuaderno de predicciones →</a>
</div>
