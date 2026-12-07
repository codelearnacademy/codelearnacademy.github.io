---
layout: lesson
route: spring
lesson_id: leccion07
lesson_number: "07"
title: "PUT para sustituir"
search_title: "Spring · Nivel 07.1.1 · PUT para sustituir"
search_description: "PUT envía el juego entero y la API lo sustituye: los campos que no envías no se conservan, porque @Valid exige todos."
permalink: /spring/leccion07/01-modificar-y-borrar/01-put-para-sustituir/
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

# PUT para sustituir

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">07.1 · Modificar y borrar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Asociar un método a PUT.
- Sustituir un juego entero en el servicio.
- Completar el TODO 1.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 06 terminada y el ZIP `07-juegos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p><strong>PUT</strong> envía el juego <strong>entero</strong> y la API lo sustituye: los campos que no envías no se conservan, porque <code>@Valid</code> exige todos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion07/07-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion07/07-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Enviar: El juego entero; 2, Validar: Las mismas reglas que al crear; 3, Sustituir: El id de la URL; update en el repositorio. A la derecha, qué comprobar: PUT del juego 2 → 200 con desarrolladora «Nube Roja»; PUT del juego 99 → 404; PUT con solo {&quot;precio&quot;:1} → 400: faltan campos obligatorios. Debajo: PUT: todo el juego, en su sitio." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoController.java. En el centro, qué pasa en tres pasos: 1, Enviar: El juego entero; 2, Validar: Las mismas reglas que al crear; 3, Sustituir: El id de la URL; update en el repositorio. A la derecha, qué comprobar: PUT del juego 2 → 200 con desarrolladora «Nube Roja»; PUT del juego 99 → 404; PUT con solo {&quot;precio&quot;:1} → 400: faltan campos obligatorios. Debajo: PUT: todo el juego, en su sitio.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@PutMapping("/{id}")</code>: PUT sobre un recurso, no sobre la colección.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El juego entero. Las mismas reglas que al crear. El id de la URL; <code>update</code> en el repositorio.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>PUT del juego 2: <code>200</code> con <code>desarrolladora</code> «Nube Roja» y precio 4.99.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> PUT: todo el juego, en su sitio.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/controlador/JuegoController.java**

```java
/** PUT /api/juegos/3: sustituye el juego entero */
@PutMapping("/{id}")
public JuegoResponse actualizar(@Positive @PathVariable long id, @Valid @RequestBody JuegoRequest peticion) {
    Juego actualizado = servicio.actualizar(id, JuegoMapper.aDominio(peticion));
    return JuegoMapper.aRespuesta(actualizado);
}
```

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
/** Sustituye el juego con ese id. El título no puede coincidir con el de otro juego. */
public Juego actualizar(long id, Juego datos) {
    if (existeTitulo(datos.getTitulo(), id)) {
        throw new ConflictoException("Ya existe otro juego con el título «" + datos.getTitulo() + "».");
    }
    Juego conId = datos.conId(id);
    if (!repositorio.update(conId)) {
        throw noEncontrado(id);
    }
    return conId;
}
```

Completa el TODO 1 y sustituye el juego 2:

```sh
curl -i -X PUT http://localhost:8080/api/juegos/2 -H "Content-Type: application/json" -d @peticiones/juego-cambiado.json
```

### Línea a línea

1. `@PutMapping("/{id}")`: PUT sobre un recurso, no sobre la colección.
2. `JuegoRequest`: el mismo DTO del POST, con las mismas validaciones.
3. `datos.conId(id)`: el id sale de la URL, no del cuerpo.
4. `repositorio.update`: devuelve `false` si no existía: el servicio lanza el 404.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: PUT crea copias del juego</strong><p>Se ha usado <code>create</code> en lugar de <code>update</code>.</p><p><strong>Solución:</strong> Sustituye: <code>repositorio.update(conId)</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: El id del cuerpo y el de la URL no coinciden</strong><p>El DTO no tiene id: manda la URL.</p><p><strong>Solución:</strong> El id sale siempre de <code>{id}</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** PUT del juego 2

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con `desarrolladora` «Nube Roja» y precio 4.99

</details>

**2.** PUT del juego 99

<details markdown="1">
<summary>Ver respuesta</summary>

`404`

</details>

**3.** PUT con solo `{"precio":1}`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`: faltan campos obligatorios

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el cuerpo de `actualizar` del controlador.

<details markdown="1">
<summary>Ver solución</summary>

```java
Juego actualizado = servicio.actualizar(id, JuegoMapper.aDominio(peticion));
return JuegoMapper.aRespuesta(actualizado);
```

</details>

**B2.** ¿Es PUT idempotente?

<details markdown="1">
<summary>Ver solución</summary>

Sí: repetirlo deja el mismo juego.

</details>

### Estándar

**E1.** ¿Qué responde PUT a un juego que no existe?

<details markdown="1">
<summary>Ver solución</summary>

404 (la API no crea con PUT).

</details>

### Reto (opcional)

Haz que PUT cree el juego si no existe (201) y razona si te parece buena idea para PIXEL PLAY.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-07-1-1-1" data-grupo="spring-07-1-1"><span>Sé usar <code>@PutMapping</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-1-2" data-grupo="spring-07-1-1"><span>Sé de dónde sale el id.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-1-3" data-grupo="spring-07-1-1"><span>He completado el TODO 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-1-4" data-grupo="spring-07-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-07-1-1-5" data-grupo="spring-07-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-07-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion07/01-modificar-y-borrar/02-patch-con-cambiojuego/' | relative_url }}">07.1.2 · PATCH con <code>CambioJuego</code> →</a>
</div>
