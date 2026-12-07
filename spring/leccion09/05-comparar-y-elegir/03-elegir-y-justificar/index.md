---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Elegir y justificar"
search_title: "Spring · Nivel 09.5.3 · Elegir y justificar"
search_description: "Elegir es responder tres preguntas: ¿debe sobrevivir al reinicio? ¿hay relaciones? ¿quiero escribir el SQL?"
permalink: /spring/leccion09/05-comparar-y-elegir/03-elegir-y-justificar/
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

# Elegir y justificar

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.5 · Comparar y elegir</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Elegir un almacenamiento para un caso.
- Justificar la elección con criterios.
- Escribir la recomendación en el README.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.5.2 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Elegir es responder tres preguntas: <strong>¿debe sobrevivir al reinicio? ¿hay relaciones? ¿quiero escribir el SQL?</strong></p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-5-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-5-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Plantilla para el README. En el centro, qué pasa en tres pasos: 1, Preguntar: Reinicio, relaciones, SQL; 2, Elegir: El que responde mejor; 3, Justificar: Caso + criterio en el README. A la derecha, qué comprobar: Una app de clase guarda la lista de juegos favoritos de cada…; Hay que enviar el catálogo a otra empresa que solo abre hojas…; La plataforma necesita reseñas. Debajo: no hay almacenamiento mejor: hay uno adecuado para cada caso." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Plantilla para el README. En el centro, qué pasa en tres pasos: 1, Preguntar: Reinicio, relaciones, SQL; 2, Elegir: El que responde mejor; 3, Justificar: Caso + criterio en el README. A la derecha, qué comprobar: Una app de clase guarda la lista de juegos favoritos de cada…; Hay que enviar el catálogo a otra empresa que solo abre hojas…; La plataforma necesita reseñas. Debajo: no hay almacenamiento mejor: hay uno adecuado para cada caso.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Sobrevive: si no hace falta, memoria basta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Reinicio, relaciones, SQL. El que responde mejor. Caso + criterio en el README.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Una app de clase guarda la lista de juegos favoritos de cada alumno solo mientras está abierta. ¿Qué perfil basta?: <code>memoria</code>: no hace falta que sobreviva al reinicio..</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> no hay almacenamiento mejor: hay uno adecuado para cada caso.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Plantilla para el README**

```markdown
## Recomendación de almacenamiento

En clase usaría … porque …
En producción usaría … porque …
No usaría … porque …

Criterios: sobrevive al reinicio · relaciones · SQL a mano · quién pone el id
```

Escribe tu recomendación en el README del proyecto con la plantilla.

### Línea a línea

1. Sobrevive: si no hace falta, memoria basta.
2. Relaciones: reseñas o desarrolladoras sin repetir: JPA.
3. SQL a mano: control total: JDBC. Menos código: JPA.
4. Intercambio: una hoja de cálculo pide CSV.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Elegir «el mejor» sin decir para qué</strong><p>Cada almacenamiento es bueno para algo.</p><p><strong>Solución:</strong> Di el caso y el criterio.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Justificar con «es más moderno»</strong><p>No es un criterio comprobable.</p><p><strong>Solución:</strong> Usa los criterios de la tabla del nivel anterior.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Una app de clase guarda la lista de juegos favoritos de cada alumno solo mientras está abierta. ¿Qué perfil basta?

<details markdown="1">
<summary>Ver respuesta</summary>

`memoria`: no hace falta que sobreviva al reinicio.

</details>

**2.** Hay que enviar el catálogo a otra empresa que solo abre hojas de cálculo. ¿Qué perfil usarías?

<details markdown="1">
<summary>Ver respuesta</summary>

`csv`: se abre directamente con una hoja de cálculo.

</details>

**3.** La plataforma necesita reseñas y no repetir las desarrolladoras. ¿Qué perfil?

<details markdown="1">
<summary>Ver respuesta</summary>

`jpa`: es el único con tablas relacionadas.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué perfil para un catálogo que se envía a otra empresa en hoja de cálculo?

<details markdown="1">
<summary>Ver solución</summary>

`csv`.

</details>

**B2.** ¿Y para reseñas?

<details markdown="1">
<summary>Ver solución</summary>

`jpa`.

</details>

### Estándar

**E1.** Escribe una frase de recomendación para producción.

<details markdown="1">
<summary>Ver solución</summary>

En producción usaría JPA porque los datos sobreviven, la desarrolladora no se repite y las reseñas pertenecen a su juego.

</details>

### Reto (opcional)

Escribe en el README tu recomendación para la plataforma (un párrafo): qué almacenamiento usarías en clase, cuál en producción y por qué.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-5-3-1" data-grupo="spring-09-5-3"><span>Sé elegir un almacenamiento.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-3-2" data-grupo="spring-09-5-3"><span>Sé justificarlo con criterios.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-3-3" data-grupo="spring-09-5-3"><span>He escrito la recomendación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-3-4" data-grupo="spring-09-5-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-3-5" data-grupo="spring-09-5-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-5-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/05-comparar-y-elegir/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
