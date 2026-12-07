---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "El campo que ha fallado"
search_title: "Spring · Nivel 07.2.3 · El campo que ha fallado"
search_description: "Al sobrescribir handleMethodArgumentNotValid, el 400 de validación incluye errores: un elemento con campo y mensaje por cada fallo."
permalink: /spring/leccion07/02-errores-coherentes/03-el-campo-que-ha-fallado/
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

# El campo que ha fallado

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.2 · Errores coherentes</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Sobrescribir `handleMethodArgumentNotValid`.
- Construir la lista de errores.
- Completar el TODO 5.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Al sobrescribir <strong><code>handleMethodArgumentNotValid</code></strong>, el 400 de validación incluye <code>errores</code>: un elemento con <code>campo</code> y <code>mensaje</code> por cada fallo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ErroresRest.java. En el centro, qué pasa en tres pasos: 1, Fallar: @Valid encuentra campos incorrectos; 2, Recorrer: Un elemento por FieldError; 3, Añadir: errores dentro del ProblemDetail. A la derecha, la salida: HTTP/1.1 400; Content-Type: applicati…; {&quot;type&quot;:&quot;about:blank&quot;,&quot;…;  &quot;detail&quot;:&quot;Revisa los c…;  &quot;errores&quot;:[{&quot;campo&quot;:&quot;g…;    &quot;mensaje&quot;:&quot;debe empe…. Debajo: el 400 dice «no» y también qué corregir." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ErroresRest.java. En el centro, qué pasa en tres pasos: 1, Fallar: @Valid encuentra campos incorrectos; 2, Recorrer: Un elemento por FieldError; 3, Añadir: errores dentro del ProblemDetail. A la derecha, la salida: HTTP/1.1 400; Content-Type: applicati…; {&quot;type&quot;:&quot;about:blank&quot;,&quot;…;  &quot;detail&quot;:&quot;Revisa los c…;  &quot;errores&quot;:[{&quot;campo&quot;:&quot;g…;    &quot;mensaje&quot;:&quot;debe empe…. Debajo: el 400 dice «no» y también qué corregir.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>getFieldErrors()</code>: un <code>FieldError</code> por campo que no ha pasado.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Valid</code> encuentra campos incorrectos. Un elemento por <code>FieldError</code>. <code>errores</code> dentro del ProblemDetail.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>HTTP/1.1 400</code>, <code>Content-Type: application/problem+json</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el 400 dice «no» y también qué corregir.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/error/ErroresRest.java**

```java
/** Validación de @Valid: indica qué campo ha fallado y por qué. */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException error, HttpHeaders headers,
            HttpStatusCode status, WebRequest request) {
        var problema = ProblemDetail.forStatusAndDetail(status, "Revisa los campos indicados.");
        problema.setProperty("errores", listaDeErrores(error));
        return handleExceptionInternal(error, problema, headers, status, request);
    }

    /** Un elemento por cada campo que ha fallado: {"campo": "genero", "mensaje": "debe empezar por mayúscula…"}. */
    private List<Map<String, String>> listaDeErrores(MethodArgumentNotValidException error) {
        return error.getBindingResult().getFieldErrors().stream()
                .map(campo -> Map.of(
                        "campo", campo.getField(),
                        "mensaje", String.valueOf(campo.getDefaultMessage())))
                .toList();
    }
}
```

Completa el TODO 5 y envía un PATCH con un género incorrecto:

```sh
curl -i -X PATCH http://localhost:8080/api/juegos/1 -H "Content-Type: application/json" -d '{"genero":"rol"}'
```

**Resultado esperado**

```http
HTTP/1.1 400
Content-Type: application/problem+json

{"type":"about:blank","title":"Bad Request","status":400,
 "detail":"Revisa los campos indicados.","instance":"/api/juegos/1",
 "errores":[{"campo":"genero",
   "mensaje":"debe empezar por mayúscula y llevar solo letras y espacios sueltos"}]}
```

### Línea a línea

1. `getFieldErrors()`: un `FieldError` por campo que no ha pasado.
2. `Map.of("campo", …, "mensaje", …)`: cada error se escribe en JSON como un objeto.
3. `setProperty("errores", …)`: añade un campo propio al ProblemDetail.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>errores</code> vacío</strong><p>No se recorren los <code>FieldError</code>.</p><p><strong>Solución:</strong> Usa <code>getBindingResult().getFieldErrors()</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Mensajes en inglés</strong><p>El idioma sale de la configuración regional del servidor.</p><p><strong>Solución:</strong> Escribe <code>message = …</code> en la anotación o configura el idioma.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** PATCH con `"rol"`

<details markdown="1">
<summary>Ver respuesta</summary>

HTTP/1.1 400
Content-Type: application/problem+json

{"type":"about:blank","title":"Bad Request","status":400,
 "detail":"Revisa los campos indicados.","instance":"/api/juegos/1",
 "errores":[{"campo":"genero",
   "mensaje":"debe empezar por mayúscula y llevar solo letras y espacios sueltos"}]}

</details>

**2.** POST de `juego-invalido.json`

<details markdown="1">
<summary>Ver respuesta</summary>

`errores` con tres elementos: titulo, genero y precio

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué método da los errores de cada campo?

<details markdown="1">
<summary>Ver solución</summary>

`error.getBindingResult().getFieldErrors()`.

</details>

**B2.** ¿Qué propiedad añade la lista?

<details markdown="1">
<summary>Ver solución</summary>

`errores`.

</details>

### Estándar

**E1.** Copia la respuesta del PATCH con `"rol"`.

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 400
Content-Type: application/problem+json

{"type":"about:blank","title":"Bad Request","status":400,
 "detail":"Revisa los campos indicados.","instance":"/api/juegos/1",
 "errores":[{"campo":"genero",
   "mensaje":"debe empezar por mayúscula y llevar solo letras y espacios sueltos"}]}
```

</details>

### Reto (opcional)

Ordena la lista de errores por nombre de campo para que la respuesta salga siempre igual.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-2-3-1" data-grupo="spring-07-2-3"><span>Sé sobrescribir el manejador de validación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-3-2" data-grupo="spring-07-2-3"><span>Sé construir la lista.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-3-3" data-grupo="spring-07-2-3"><span>He completado el TODO 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-3-4" data-grupo="spring-07-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-2-3-5" data-grupo="spring-07-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/02-errores-coherentes/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/' | relative_url }}">07.3 · Errores del cliente y reglas →</a>
</div>
