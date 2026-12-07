---
layout: lesson
route: spring
lesson_id: leccion04
lesson_number: "04"
title: "Cuaderno de predicciones"
search_title: "Spring · Nivel 04.3.3 · Cuaderno de predicciones"
search_description: "Predecir antes de probar convierte cada respuesta en una pregunta: si no coincide, tienes algo que entender."
permalink: /spring/leccion04/03-probar-una-api/03-cuaderno-de-predicciones/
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

# Cuaderno de predicciones

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">04.3 · Probar una API</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir una predicción antes de cada petición.
- Comparar predicción y resultado.
- Explicar las diferencias.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Predecir antes de probar convierte cada respuesta en una pregunta: si no coincide, tienes algo que entender.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion04/04-3-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion04/04-3-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de cuaderno-predicciones.md (extracto). En el centro, qué pasa en tres pasos: 1, Predice: Escribe qué esperas; 2, Prueba: Lanza la petición; 3, Explica: Si no coincide, ahí está el aprendizaje. A la derecha, qué comprobar: Fila 7 (el mismo POST otra vez) → 409; Fila 12 (el mismo DELETE otra vez) → 404: el juego ya no existe; Fila 13 (DELETE /api/juegos) → 405. Debajo: la API te contesta; el cuaderno te enseña." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de cuaderno-predicciones.md (extracto). En el centro, qué pasa en tres pasos: 1, Predice: Escribe qué esperas; 2, Prueba: Lanza la petición; 3, Explica: Si no coincide, ahí está el aprendizaje. A la derecha, qué comprobar: Fila 7 (el mismo POST otra vez) → 409; Fila 12 (el mismo DELETE otra vez) → 404: el juego ya no existe; Fila 13 (DELETE /api/juegos) → 405. Debajo: la API te contesta; el cuaderno te enseña.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Predicción: código y qué trae, escrito antes de lanzar la petición.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Escribe qué esperas. Lanza la petición. Si no coincide, ahí está el aprendizaje.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Fila 7 (el mismo POST otra vez): <code>409</code>: ya existe «Torre de Cristal».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la API te contesta; el cuaderno te enseña.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**cuaderno-predicciones.md (extracto)**

```markdown
| # | Petición | Mi predicción (código y qué trae) | Resultado real | ¿Coincide? | Si no coincide, ¿por qué? |
|---|---|---|---|---|---|
| 1 | `GET /api/juegos` | | | | |
| 2 | `GET /api/juegos/2` | | | | |
| 3 | `GET /api/juegos/99` | | | | |
| 4 |
```

Abre `cuaderno-predicciones.md` y empieza por la fila 1. Reinicia la API antes de empezar.

### Línea a línea

1. Predicción: código y qué trae, escrito antes de lanzar la petición.
2. Resultado real: lo que de verdad devuelve la API.
3. ¿Por qué?: una frase cuando no coincide: es lo que más se evalúa.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Rellenar la predicción después de ver el resultado</strong><p>Se pierde lo que más enseña.</p><p><strong>Solución:</strong> Tapa el resultado hasta haber escrito.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: No reiniciar la API</strong><p>Los datos de pruebas anteriores cambian los resultados.</p><p><strong>Solución:</strong> Reinicia para volver a los tres juegos.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Fila 7 (el mismo POST otra vez)

<details markdown="1">
<summary>Ver respuesta</summary>

`409`: ya existe «Torre de Cristal»

</details>

**2.** Fila 12 (el mismo DELETE otra vez)

<details markdown="1">
<summary>Ver respuesta</summary>

`404`: el juego ya no existe

</details>

**3.** Fila 13 (`DELETE /api/juegos`)

<details markdown="1">
<summary>Ver respuesta</summary>

`405`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué dos columnas se escriben antes de lanzar la petición?

<details markdown="1">
<summary>Ver solución</summary>

# y Mi predicción (la petición ya viene escrita).

</details>

**B2.** ¿Qué haces si no coincide?

<details markdown="1">
<summary>Ver solución</summary>

Explico por qué en una frase.

</details>

### Estándar

**E1.** Responde la pregunta final 1: ¿qué filas son seguras?

<details markdown="1">
<summary>Ver solución</summary>

Las de GET: 1, 2, 3, 4 y 5.

</details>

### Reto (opcional)

Añade al cuaderno tres peticiones tuyas que creas que darán un código que aún no ha salido.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-04-3-3-1" data-grupo="spring-04-3-3"><span>He predicho las 14 filas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-3-2" data-grupo="spring-04-3-3"><span>He anotado los resultados.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-3-3" data-grupo="spring-04-3-3"><span>He explicado las diferencias.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-3-4" data-grupo="spring-04-3-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-04-3-3-5" data-grupo="spring-04-3-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-04-3-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion04/03-probar-una-api/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion04/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
