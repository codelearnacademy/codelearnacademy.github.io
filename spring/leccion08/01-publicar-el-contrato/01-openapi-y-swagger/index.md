---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "OpenAPI y Swagger UI"
search_title: "Spring · Nivel 08.1.1 · OpenAPI y Swagger UI"
search_description: "OpenAPI es el formato del contrato (un JSON) y Swagger UI es la página que lo muestra y deja probarlo."
permalink: /spring/leccion08/01-publicar-el-contrato/01-openapi-y-swagger/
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

# OpenAPI y Swagger UI

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.1 · Publicar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué es un contrato.
- Distinguir OpenAPI de Swagger UI.
- Abrir los dos en la API.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 07 terminada y el ZIP `08-juegos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p><strong>OpenAPI</strong> es el formato del contrato (un JSON) y <strong>Swagger UI</strong> es la página que lo muestra y deja probarlo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Del código al contrato. En el centro, qué pasa en tres pasos: 1, Código: Controladores y records; 2, Contrato: OpenAPI en /v3/api-docs; 3, Página: Swagger UI lo muestra. A la derecha, qué comprobar: ¿Cuántas rutas aparecen en paths? → Dos; ¿Qué versión de OpenAPI usa? → La del campo openapi, 3.1. Debajo: el contrato se genera del código: siempre al día." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Del código al contrato. En el centro, qué pasa en tres pasos: 1, Código: Controladores y records; 2, Contrato: OpenAPI en /v3/api-docs; 3, Página: Swagger UI lo muestra. A la derecha, qué comprobar: ¿Cuántas rutas aparecen en paths? → Dos; ¿Qué versión de OpenAPI usa? → La del campo openapi, 3.1. Debajo: el contrato se genera del código: siempre al día.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>/v3/api-docs</code>: el contrato en JSON: lo leen programas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Controladores y records. OpenAPI en <code>/v3/api-docs</code>. Swagger UI lo muestra.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Cuántas rutas aparecen en <code>paths</code>?: dos: <code>/api/juegos</code> y <code>/api/juegos/{id}</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el contrato se genera del código: siempre al día.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Del código al contrato**

```text
Código Java                 springdoc            Contrato
@RestController       ─┐                     /v3/api-docs  (JSON)
@GetMapping, @Post…    ├──▶  lee al arrancar ──▶  /swagger-ui  (página)
records + @NotBlank…   │                     openapi.json (archivo)
@Tag, @Operation…     ─┘
```

**/v3/api-docs (abreviado)**

```json
{
  "openapi": "3.1.0",
  "info": { "title": "PIXEL PLAY · API de juegos", "version": "1.0" },
  "paths": {
    "/api/juegos": {
      "post": {
        "tags": ["Juegos"],
        "summary": "Crea un juego",
        "responses": { "201": {…}, "400": {…}, "409": {…} }
      }
    }
  },
  "components": { "schemas": { "JuegoRequest": {
    "properties": { "titulo": { "type": "string",
      "maxLength": 80, "example": "Torre de Cristal" } } } } }
}
```

Arranca la API y abre las dos direcciones.

### Línea a línea

1. `/v3/api-docs`: el contrato en JSON: lo leen programas.
2. `/swagger-ui/index.html`: la misma información para personas.
3. Generado: no se escribe a mano: si cambias el código, cambia el contrato.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>/swagger-ui.html</code> da 404</strong><p>La página está en <code>/swagger-ui/index.html</code>.</p><p><strong>Solución:</strong> Usa esa dirección (la otra redirige en algunas versiones).</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que Swagger UI es la API</strong><p>Es un cliente más.</p><p><strong>Solución:</strong> La API sigue en <code>/api/juegos</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Cuántas rutas aparecen en `paths`?

<details markdown="1">
<summary>Ver respuesta</summary>

Dos: `/api/juegos` y `/api/juegos/{id}`

</details>

**2.** ¿Qué versión de OpenAPI usa?

<details markdown="1">
<summary>Ver respuesta</summary>

La del campo `openapi`, 3.1

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué dirección da el contrato en JSON?

<details markdown="1">
<summary>Ver solución</summary>

`/v3/api-docs`.

</details>

**B2.** ¿Quién escribe el contrato?

<details markdown="1">
<summary>Ver solución</summary>

springdoc, a partir del código.

</details>

### Estándar

**E1.** ¿Qué pasa con el contrato si añades un `@GetMapping`?

<details markdown="1">
<summary>Ver solución</summary>

Aparece la ruta nueva al volver a arrancar.

</details>

### Reto (opcional)

Pega el contenido de `/v3/api-docs` en https://editor.swagger.io y busca algún aviso.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-1-1-1" data-grupo="spring-08-1-1"><span>Sé qué es OpenAPI.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-1-2" data-grupo="spring-08-1-1"><span>Sé qué es Swagger UI.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-1-3" data-grupo="spring-08-1-1"><span>He abierto los dos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-1-4" data-grupo="spring-08-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-1-5" data-grupo="spring-08-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/02-springdoc-y-prod/' | relative_url }}">08.1.2 · springdoc y el perfil de producción →</a>
</div>
