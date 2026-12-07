---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Reseñas de un juego"
search_title: "Spring · Nivel 09.5.1 · Reseñas de un juego"
search_description: "Las reseñas cuelgan de un juego: la URL es /api/juegos/{juegoId}/resenas y el servicio comprueba que el juego exista."
permalink: /spring/leccion09/05-comparar-y-elegir/01-resenas-de-un-juego/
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

# Reseñas de un juego

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.5 · Comparar y elegir</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer un controlador con una URL anidada.
- Aplicar la regla «no se reseña un juego que no existe».
- Validar el autor con una expresión regular.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 09.4 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Las reseñas <strong>cuelgan de un juego</strong>: la URL es <code>/api/juegos/{juegoId}/resenas</code> y el servicio comprueba que el juego exista.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-5-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-5-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ResenaController.java. En el centro, qué pasa en tres pasos: 1, Anidar: La reseña pertenece a un juego; 2, Exigir: Sin juego, 404; 3, Validar: Gamertag con @Pattern, puntuación de 1 a 5. A la derecha, qué comprobar: Perfil jpa: ./peticiones.sh 8 1 → 200 con la reseña de «Ana»; Perfil jpa: ./peticiones.sh 10 1 → 400; Perfil jpa: ./peticiones.sh 13 1 → 400 con &quot;campo&quot;:&quot;autor&quot;. Debajo: la URL cuenta la relación; el servicio la hace cumplir." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ResenaController.java. En el centro, qué pasa en tres pasos: 1, Anidar: La reseña pertenece a un juego; 2, Exigir: Sin juego, 404; 3, Validar: Gamertag con @Pattern, puntuación de 1 a 5. A la derecha, qué comprobar: Perfil jpa: ./peticiones.sh 8 1 → 200 con la reseña de «Ana»; Perfil jpa: ./peticiones.sh 10 1 → 400; Perfil jpa: ./peticiones.sh 13 1 → 400 con &quot;campo&quot;:&quot;autor&quot;. Debajo: la URL cuenta la relación; el servicio la hace cumplir.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Profile("jpa")</code> en el controlador: con otros perfiles, <code>/api/juegos/{id}/resenas</code> no existe y responde <code>404</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>La reseña pertenece a un juego. Sin juego, 404. Gamertag con <code>@Pattern</code>, puntuación de 1 a 5.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Perfil <code>jpa</code>: <code>./peticiones.sh 8 1</code>: <code>200</code> con la reseña de «Ana».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la URL cuenta la relación; el servicio la hace cumplir.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/controlador/ResenaController.java**

```java
@RestController
@Profile("jpa")
@RequestMapping("/api/juegos/{juegoId}/resenas")
public class ResenaController {
    private final ResenaServicio servicio;

    public ResenaController(ResenaServicio servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    public List<ResenaResponse> listar(@PathVariable("juegoId") @Positive long juegoId) {
        return ResenaMapper.aRespuestas(servicio.listar(juegoId));
    }

    @GetMapping("/{resenaId}")
    public ResenaResponse buscar(@PathVariable("juegoId") @Positive long juegoId,
                                 @PathVariable("resenaId") @Positive long resenaId) {
        return ResenaMapper.aRespuesta(servicio.buscar(juegoId, resenaId));
    }

    @PostMapping
    public ResponseEntity<ResenaResponse> escribir(@PathVariable("juegoId") @Positive long juegoId,
                                                   @Valid @RequestBody ResenaRequest peticion) {
        Resena creada = servicio.escribir(ResenaMapper.aDominio(juegoId, peticion));
        URI ubicacion = URI.create("/api/juegos/" + juegoId + "/resenas/" + creada.getId());
        return ResponseEntity.created(ubicacion).body(ResenaMapper.aRespuesta(creada));
    }
```

**…/juegos/servicio/ResenaServicio.java**

```java
private void exigirJuego(long juegoId) {
    if (juegos.findById(juegoId).isEmpty()) {
        throw new RecursoNoEncontradoException("No existe ningún juego con id " + juegoId + ".");
    }
}
```

**…/juegos/dto/ResenaRequest.java**

```java
public record ResenaRequest(
        // Expresión regular: un «gamertag» de 3 a 20 caracteres con letras sin tilde, números o _
        @NotBlank
        @Pattern(regexp = "^[A-Za-z0-9_]{3,20}$",
                 message = "debe tener de 3 a 20 caracteres: letras sin tilde, números o _")
        String autor,
        @Min(1) @Max(5) int puntuacion,
        @Size(max = 280) String comentario) {
}
```

Arranca con el perfil `jpa` y prueba las reseñas:

```sh
./peticiones.sh 8 1
./peticiones.sh 9 1
./peticiones.sh 13 1
```

### Línea a línea

1. `@Profile("jpa")` en el controlador: con otros perfiles, `/api/juegos/{id}/resenas` no existe y responde `404`.
2. `@RequestMapping("/api/juegos/{juegoId}/resenas")`: la reseña cuelga de un juego: la URL lo refleja.
3. `exigirJuego(juegoId)`: regla del servicio: no se puede reseñar un juego que no existe (`404`).
4. `ResponseEntity.created(...)`: `201` con `Location: /api/juegos/1/resenas/3`.
5. `@Pattern(regexp = "^[A-Za-z0-9_]{3,20}$")`: el autor es un gamertag: letras, números y guion bajo, de 3 a 20.
6. `@Min(1) @Max(5)`: la puntuación va de 1 a 5.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Una reseña sobre el juego 99 responde <code>500</code></strong><p>El servicio no comprueba que el juego exista.</p><p><strong>Solución:</strong> <code>exigirJuego</code> debe lanzar <code>RecursoNoEncontradoException</code> (<code>404</code>).</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Perfil `jpa`: `./peticiones.sh 8 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con la reseña de «Ana»

</details>

**2.** Perfil `jpa`: `./peticiones.sh 10 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`: la puntuación 9 no está entre 1 y 5

</details>

**3.** Perfil `jpa`: `./peticiones.sh 13 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`400` con `"campo":"autor"`: «Marta Pérez» no cumple el patrón del gamertag

</details>

**4.** Perfil `csv`: `./peticiones.sh 8 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`404`: con este perfil no existe la ruta de reseñas

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué URL lista las reseñas del juego 3?

<details markdown="1">
<summary>Ver solución</summary>

`/api/juegos/3/resenas`.

</details>

**B2.** ¿Qué responde una reseña sobre el juego 99?

<details markdown="1">
<summary>Ver solución</summary>

404.

</details>

### Estándar

**E1.** ¿Por qué con el perfil `csv` no existe la ruta de reseñas?

<details markdown="1">
<summary>Ver solución</summary>

Porque `ResenaController` tiene `@Profile("jpa")`: solo JPA tiene la tabla de reseñas.

</details>

### Reto (opcional)

Añade `GET /api/juegos/{juegoId}/resenas/media` con la puntuación media del juego.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-5-1-1" data-grupo="spring-09-5-1"><span>Sé leer una URL anidada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-1-2" data-grupo="spring-09-5-1"><span>Sé dónde está la regla del juego que no existe.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-1-3" data-grupo="spring-09-5-1"><span>Sé validar el autor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-1-4" data-grupo="spring-09-5-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-1-5" data-grupo="spring-09-5-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-5-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/05-comparar-y-elegir/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/05-comparar-y-elegir/02-comparar-los-seis-almacenamientos/' | relative_url }}">09.5.2 · Comparar los seis almacenamientos →</a>
</div>
