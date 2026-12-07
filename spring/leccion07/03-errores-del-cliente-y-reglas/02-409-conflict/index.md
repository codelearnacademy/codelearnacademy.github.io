---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "409: una regla de la plataforma"
search_title: "Spring · Nivel 07.3.2 · 409: una regla de la plataforma"
search_description: "En PIXEL PLAY no puede haber dos juegos con el mismo título: el servicio lo comprueba y lanza ConflictoException, que ErroresRest convierte en 409."
permalink: /spring/leccion07/03-errores-del-cliente-y-reglas/02-409-conflict/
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

# 409: una regla de la plataforma

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.3 · Errores del cliente y reglas</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Aplicar una regla en el servicio.
- Lanzar `ConflictoException`.
- Completar el TODO 6.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>En PIXEL PLAY no puede haber dos juegos con el mismo título: el servicio lo comprueba y lanza <strong><code>ConflictoException</code></strong>, que <code>ErroresRest</code> convierte en <strong>409</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Regla: No hay dos juegos con el mismo título; 2, Servicio: La comprueba y lanza la excepción; 3, Advice: La convierte en 409. A la derecha, la salida: HTTP/1.1 409; Content-Type: applicati…; {&quot;type&quot;:&quot;about:blank&quot;,&quot;…;  &quot;detail&quot;:&quot;Ya existe un…;  &quot;instance&quot;:&quot;/api/juego…. Debajo: datos válidos que chocan con lo que hay: 409." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Regla: No hay dos juegos con el mismo título; 2, Servicio: La comprueba y lanza la excepción; 3, Advice: La convierte en 409. A la derecha, la salida: HTTP/1.1 409; Content-Type: applicati…; {&quot;type&quot;:&quot;about:blank&quot;,&quot;…;  &quot;detail&quot;:&quot;Ya existe un…;  &quot;instance&quot;:&quot;/api/juego…. Debajo: datos válidos que chocan con lo que hay: 409.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>existeTitulo(titulo, null)</code>: al crear, ningún juego puede tener ese título.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>No hay dos juegos con el mismo título. La comprueba y lanza la excepción. La convierte en 409.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>HTTP/1.1 409</code>, <code>Content-Type: application/problem+json</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> datos válidos que chocan con lo que hay: 409.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
public Juego crear(Juego nuevo) {
    if (existeTitulo(nuevo.getTitulo(), null)) {
        throw new ConflictoException("Ya existe un juego con el título «" + nuevo.getTitulo() + "».");
    }
    return repositorio.create(nuevo);
}
```

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
/** true si hay un juego con ese título (sin distinguir mayúsculas) que no sea el del id indicado. */
private boolean existeTitulo(String titulo, Long excepto) {
    return repositorio.findAll().stream()
            .anyMatch(juego -> juego.getTitulo().equalsIgnoreCase(titulo) && !juego.getId().equals(excepto));
}
```

Completa el TODO 6 y envía `juego-repetido.json`:

```sh
curl -i -X POST http://localhost:8080/api/juegos -H "Content-Type: application/json" -d @peticiones/juego-repetido.json
```

**Resultado esperado**

```http
HTTP/1.1 409
Content-Type: application/problem+json

{"type":"about:blank","title":"Conflict","status":409,
 "detail":"Ya existe un juego con el título «órbita cero».",
 "instance":"/api/juegos"}
```

### Línea a línea

1. `existeTitulo(titulo, null)`: al crear, ningún juego puede tener ese título.
2. `existeTitulo(titulo, id)`: al sustituir, se excluye el propio juego.
3. `equalsIgnoreCase`: «órbita cero» choca con «Órbita Cero».

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar 400 para el título repetido</strong><p>Los datos son válidos: el problema es lo que ya existe.</p><p><strong>Solución:</strong> Usa 409.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Comprobar el título en el controlador</strong><p>La regla no se aplicaría si otro código llamara al servicio.</p><p><strong>Solución:</strong> Ponla en el servicio.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST de `juego-repetido.json`

<details markdown="1">
<summary>Ver respuesta</summary>

HTTP/1.1 409
Content-Type: application/problem+json

{"type":"about:blank","title":"Conflict","status":409,
 "detail":"Ya existe un juego con el título «órbita cero».",
 "instance":"/api/juegos"}

</details>

**2.** PUT del juego 2 con su propio título

<details markdown="1">
<summary>Ver respuesta</summary>

`200`: no choca consigo mismo

</details>

**3.** Comprobador completo

<details markdown="1">
<summary>Ver respuesta</summary>

=== COMPROBADOR LECCIÓN 07 · Modificar, borrar y errores ===
[ OK ]   PUT /api/juegos/2 sustituye el juego entero (TODO 1)
[ OK ]   PATCH con solo el precio cambia el precio y deja el género (TODO 2)
[ OK ]   GET de un juego que no existe responde 404 con ProblemDetail (TODO 4)
[ OK ]   Un 400 de validación lista cada campo que ha fallado (TODO 5)
[ OK ]   POST con un título que ya existe (sin mirar mayúsculas) responde 409 (TODO 6)
[ OK ]   POST con Content-Type text/plain responde 415
[ OK ]   DELETE /api/juegos (la colección entera) responde 405
[ OK ]   DELETE /api/juegos/3 responde 204 y después el juego ya no existe (TODO 3)
PRUEBAS SUPERADAS: 8 / 8

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la comprobación del TODO 6.

<details markdown="1">
<summary>Ver solución</summary>

```java
if (existeTitulo(nuevo.getTitulo(), null)) {
    throw new ConflictoException("Ya existe un juego con el título «" + nuevo.getTitulo() + "».");
}
```

</details>

**B2.** ¿Qué código responde?

<details markdown="1">
<summary>Ver solución</summary>

409.

</details>

### Estándar

**E1.** Copia la respuesta del POST repetido.

<details markdown="1">
<summary>Ver solución</summary>

```text
HTTP/1.1 409
Content-Type: application/problem+json

{"type":"about:blank","title":"Conflict","status":409,
 "detail":"Ya existe un juego con el título «órbita cero».",
 "instance":"/api/juegos"}
```

</details>

### Reto (opcional)

Aplica la regla también en el PATCH si añadiste el título a `CambioJuego` en la ampliación.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-3-2-1" data-grupo="spring-07-3-2"><span>Sé dónde va una regla.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-2-2" data-grupo="spring-07-3-2"><span>Sé lanzar <code>ConflictoException</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-2-3" data-grupo="spring-07-3-2"><span>He completado el TODO 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-2-4" data-grupo="spring-07-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-3-2-5" data-grupo="spring-07-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/03-errores-del-cliente-y-reglas/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
