---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "Swagger UI con autenticación"
search_title: "Spring · Nivel A2.3.3 · Swagger UI con autenticación"
search_description: "El contrato declara el esquema basic y lo pide en las operaciones: Swagger UI muestra el botón Authorize y envía las credenciales en cada «Try it out»."
permalink: /spring/leccionA2/03-seguridad-para-apis/03-swagger-con-autenticacion/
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

# Swagger UI con autenticación

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A2.3 · Seguridad para APIs</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Declarar el esquema de seguridad en OpenAPI.
- Usar «Authorize» en Swagger UI.
- Completar el TODO 6.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>El contrato declara el esquema <strong>basic</strong> y lo pide en las operaciones: Swagger UI muestra el botón <strong>Authorize</strong> y envía las credenciales en cada «Try it out».</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-3-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-3-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de OpenApiConfig.java. En el centro, qué pasa en tres pasos: 1, Declarar: El esquema basic en el contrato; 2, Pedir: En las operaciones; 3, Probar: Authorize en Swagger UI. A la derecha, qué comprobar: POST en Swagger UI sin Authorize → 401; Con Authorize como ana: DELETE → 403; Comprobador completo → === COMPROBADOR LECCIÓN A2 · Seguridad…. Debajo: el contrato también dice cómo identificarse." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de OpenApiConfig.java. En el centro, qué pasa en tres pasos: 1, Declarar: El esquema basic en el contrato; 2, Pedir: En las operaciones; 3, Probar: Authorize en Swagger UI. A la derecha, qué comprobar: POST en Swagger UI sin Authorize → 401; Con Authorize como ana: DELETE → 403; Comprobador completo → === COMPROBADOR LECCIÓN A2 · Seguridad…. Debajo: el contrato también dice cómo identificarse.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>SecurityScheme.Type.HTTP</code> + <code>scheme("basic")</code>: HTTP Basic en el contrato.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El esquema basic en el contrato. En las operaciones. Authorize en Swagger UI.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>POST en Swagger UI sin Authorize: <code>401</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el contrato también dice cómo identificarse.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/config/OpenApiConfig.java**

```java
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI pixelPlayOpenApi() {
        OpenAPI api = new OpenAPI().info(new Info()
                .title("PIXEL PLAY · API de juegos")
                .version("1.0")
                .description("Leer es libre; crear y cambiar pide usuario; borrar, el rol ADMIN."));
        api.components(new Components().addSecuritySchemes("basic",
                new SecurityScheme().type(SecurityScheme.Type.HTTP).scheme("basic")));
        api.addSecurityItem(new SecurityRequirement().addList("basic"));
        return api;
    }
}
```

Completa el TODO 6, abre Swagger UI, pulsa **Authorize** y entra como ana. Prueba el POST y el DELETE.

### Línea a línea

1. `SecurityScheme.Type.HTTP` + `scheme("basic")`: HTTP Basic en el contrato.
2. `addSecurityItem(…addList("basic"))`: todas las operaciones lo usan.
3. `/swagger-ui/**` y `/v3/api-docs/**` con `permitAll`: la documentación se ve sin credenciales.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: No aparece Authorize</strong><p>Falta <code>addSecuritySchemes</code>.</p><p><strong>Solución:</strong> Completa el TODO 6 y reinicia.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Swagger UI pide usuario para verse</strong><p>Faltan las reglas <code>permitAll</code> de la documentación.</p><p><strong>Solución:</strong> Revisa <code>SeguridadConfig</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST en Swagger UI sin Authorize

<details markdown="1">
<summary>Ver respuesta</summary>

`401`

</details>

**2.** Con Authorize como ana: DELETE

<details markdown="1">
<summary>Ver respuesta</summary>

`403`

</details>

**3.** Comprobador completo

<details markdown="1">
<summary>Ver respuesta</summary>

=== COMPROBADOR LECCIÓN A2 · Seguridad ===
[ OK ]   El codificador de claves es BCrypt (TODO 1)
[ OK ]   La clave de admin se guarda como hash BCrypt, no en claro (TODO 5)
[ OK ]   GET /api/juegos sin credenciales responde 200: leer es libre
[ OK ]   POST sin credenciales responde 401 (TODO 2)
[ OK ]   POST con una clave incorrecta responde 401
[ OK ]   POST como ana (JUGADOR) responde 201 (TODO 2 y 4)
[ OK ]   DELETE como ana responde 403: solo ADMIN borra (TODO 3)
[ OK ]   DELETE como admin responde 204
[ OK ]   El contrato OpenAPI declara el esquema de seguridad basic (TODO 6)
PRUEBAS SUPERADAS: 9 / 9

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué botón usa Swagger UI para las credenciales?

<details markdown="1">
<summary>Ver solución</summary>

Authorize.

</details>

**B2.** ¿Cómo se llama el esquema?

<details markdown="1">
<summary>Ver solución</summary>

`basic`.

</details>

### Estándar

**E1.** ¿Qué debe hacer `GET /v3/api-docs` sin credenciales?

<details markdown="1">
<summary>Ver solución</summary>

Responder 200: la documentación es pública en clase (y se desactiva en producción).

</details>

### Reto (opcional)

Marca solo las operaciones que escriben con `@SecurityRequirement(name = "basic")` en lugar de todas.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-3-3-1" data-grupo="spring-A2-3-3"><span>Sé declarar el esquema en OpenAPI.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-3-2" data-grupo="spring-A2-3-3"><span>Sé usar Authorize.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-3-3" data-grupo="spring-A2-3-3"><span>He completado el TODO 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-3-4" data-grupo="spring-A2-3-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-3-5" data-grupo="spring-A2-3-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-3-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA2/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
