---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "Autenticación y autorización"
search_title: "Spring · Nivel A2.1.1 · Autenticación y autorización"
search_description: "Autenticación responde «¿quién eres?» (si falla, 401); autorización, «¿puedes hacer esto?» (si falla, 403)."
permalink: /spring/leccionA2/01-conceptos/01-autenticacion-y-autorizacion/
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

# Autenticación y autorización

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A2.1 · Conceptos</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir autenticación de autorización.
- Asociar 401 y 403 a cada una.
- Leer la tabla de reglas de PIXEL PLAY.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 09 terminada y el ZIP `A2-juegos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p><strong>Autenticación</strong> responde «¿quién eres?» (si falla, <strong>401</strong>); <strong>autorización</strong>, «¿puedes hacer esto?» (si falla, <strong>403</strong>).</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Reglas de PIXEL PLAY. En el centro, qué pasa en tres pasos: 1, Quién: Autenticación: si falla, 401; 2, Qué: Autorización: si falla, 403; 3, Reglas: Leer libre, escribir con usuario, borrar ADMIN. A la derecha, qué comprobar: DELETE /api/juegos/1 sin credenciales → 401; DELETE /api/juegos/1 como ana → 403; POST /api/juegos como ana → 201. Debajo: primero quién eres; después qué puedes hacer." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Reglas de PIXEL PLAY. En el centro, qué pasa en tres pasos: 1, Quién: Autenticación: si falla, 401; 2, Qué: Autorización: si falla, 403; 3, Reglas: Leer libre, escribir con usuario, borrar ADMIN. A la derecha, qué comprobar: DELETE /api/juegos/1 sin credenciales → 401; DELETE /api/juegos/1 como ana → 403; POST /api/juegos como ana → 201. Debajo: primero quién eres; después qué puedes hacer.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>401: no sé quién eres: faltan credenciales o son incorrectas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Autenticación: si falla, 401. Autorización: si falla, 403. Leer libre, escribir con usuario, borrar ADMIN.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>DELETE /api/juegos/1</code> sin credenciales: 401.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> primero quién eres; después qué puedes hacer.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Reglas de PIXEL PLAY**

```text
Petición                         Sin credenciales   ana (JUGADOR)   admin (ADMIN)
GET    /api/juegos                200                200             200
POST   /api/juegos                401                201             201
PUT    /api/juegos/1              401                200             200
DELETE /api/juegos/1              401                403             204
GET    /swagger-ui/index.html     200                200             200
```

Lee la tabla y predice qué responde `PUT /api/juegos/1` como admin.

### Línea a línea

1. 401: no sé quién eres: faltan credenciales o son incorrectas.
2. 403: sé quién eres, pero tu rol no puede.
3. Leer es libre: el catálogo es público.
4. Borrar es de ADMIN: un jugador no puede vaciar el catálogo.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar 403 cuando faltan credenciales</strong><p>El cliente no sabe que basta con identificarse.</p><p><strong>Solución:</strong> Sin credenciales, 401.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que autenticado significa autorizado</strong><p>ana está autenticada y aun así no puede borrar.</p><p><strong>Solución:</strong> Son dos comprobaciones distintas.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `DELETE /api/juegos/1` sin credenciales

<details markdown="1">
<summary>Ver respuesta</summary>

401

</details>

**2.** `DELETE /api/juegos/1` como ana

<details markdown="1">
<summary>Ver respuesta</summary>

403

</details>

**3.** `POST /api/juegos` como ana

<details markdown="1">
<summary>Ver respuesta</summary>

201

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué código indica «no sé quién eres»?

<details markdown="1">
<summary>Ver solución</summary>

401.

</details>

**B2.** ¿Y «no puedes hacerlo»?

<details markdown="1">
<summary>Ver solución</summary>

403.

</details>

### Estándar

**E1.** Completa: PUT /api/juegos/1 como ana responde…

<details markdown="1">
<summary>Ver solución</summary>

200: cambiar pide usuario, no el rol ADMIN.

</details>

### Reto (opcional)

Añade a la tabla la fila `POST /api/juegos/1/resenas` y razona cada columna.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-1-1-1" data-grupo="spring-A2-1-1"><span>Sé qué es autenticación.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-1-2" data-grupo="spring-A2-1-1"><span>Sé qué es autorización.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-1-3" data-grupo="spring-A2-1-1"><span>Sé cuándo se responde 401 o 403.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-1-4" data-grupo="spring-A2-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-1-5" data-grupo="spring-A2-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/01-conceptos/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA2/01-conceptos/02-spring-security-por-defecto/' | relative_url }}">A2.1.2 · Spring Security por defecto →</a>
</div>
