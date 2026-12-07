---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Ids y precios en SQLite"
search_title: "Spring · Nivel 09.3.4 · Ids y precios en SQLite"
search_description: "Con AUTOINCREMENT SQLite nunca reutiliza un id borrado; y como no tiene decimal exacto, el precio se guarda como número aproximado."
permalink: /spring/leccion09/03-jdbc/04-ids-y-precios-en-sqlite/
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

# Ids y precios en SQLite

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 4</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.3 · JDBC</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar por qué SQLite no reutiliza ids.
- Comparar con el mayor + 1 de los ficheros.
- Saber por qué el dinero se guarda en céntimos en producción.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.3.3 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con <strong><code>AUTOINCREMENT</code></strong> SQLite nunca reutiliza un id borrado; y como no tiene decimal exacto, el precio se guarda como número aproximado.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-3-4.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-3-4.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Borrar el 4 y crear otro. En el centro, qué pasa en tres pasos: 1, Ficheros: Mayor + 1: puede repetir; 2, SQLite: AUTOINCREMENT: nunca repite; 3, Dinero: Céntimos en un entero. A la derecha, qué comprobar: Perfil csv: borrar el 4 y crear → Nuevo id 4; Perfil jdbc: borrar el 4 y crear → Nuevo id 5; sqlite3 data/juegos.sqlite3 &quot;SELECT * FROM sqlite_sequence;&quot; →…. Debajo: quién pone el id cambia lo que ve el cliente." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Borrar el 4 y crear otro. En el centro, qué pasa en tres pasos: 1, Ficheros: Mayor + 1: puede repetir; 2, SQLite: AUTOINCREMENT: nunca repite; 3, Dinero: Céntimos en un entero. A la derecha, qué comprobar: Perfil csv: borrar el 4 y crear → Nuevo id 4; Perfil jdbc: borrar el 4 y crear → Nuevo id 5; sqlite3 data/juegos.sqlite3 &quot;SELECT * FROM sqlite_sequence;&quot; →…. Debajo: quién pone el id cambia lo que ve el cliente.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Mayor + 1: el fichero solo mira los ids que hay ahora.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Mayor + 1: puede repetir. <code>AUTOINCREMENT</code>: nunca repite. Céntimos en un entero.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Perfil <code>csv</code>: borrar el 4 y crear: nuevo id 4.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> quién pone el id cambia lo que ve el cliente.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Borrar el 4 y crear otro**

```text
Fichero (mayor + 1)        SQLite (AUTOINCREMENT)
ids: 1 2 3 4               ids: 1 2 3 4
borra 4 → 1 2 3            borra 4 → 1 2 3
crea   → 1 2 3 4  (repite) crea   → 1 2 3 5  (no repite)
```

Borra el juego 4 y crea otro con los perfiles `csv` y `jdbc`, y compara los ids.

### Línea a línea

1. Mayor + 1: el fichero solo mira los ids que hay ahora.
2. `AUTOINCREMENT`: SQLite recuerda el último id usado en la tabla `sqlite_sequence`.
3. Por qué importa: un enlace antiguo a `/api/juegos/4` no debería mostrar otro juego.
4. Precio: `NUMERIC` en SQLite se guarda como `REAL` si tiene decimales.

<details markdown="1">
<summary>Más detalle</summary>

**Sobre el precio.** SQLite no tiene un tipo decimal exacto: guarda `14.99` como número decimal aproximado (`REAL`). Para euros y céntimos exactos, en una aplicación real se guarda el precio en céntimos (`1499`) con `INTEGER`.

</details>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Esperar el mismo id en todos los perfiles</strong><p>Cada almacenamiento decide.</p><p><strong>Solución:</strong> El cliente debe usar la cabecera <code>Location</code>, no adivinar.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Sumar precios guardados como <code>REAL</code></strong><p>Pueden salir céntimos de más o de menos.</p><p><strong>Solución:</strong> En producción, céntimos en <code>INTEGER</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Perfil `csv`: borrar el 4 y crear

<details markdown="1">
<summary>Ver respuesta</summary>

Nuevo id 4

</details>

**2.** Perfil `jdbc`: borrar el 4 y crear

<details markdown="1">
<summary>Ver respuesta</summary>

Nuevo id 5

</details>

**3.** `sqlite3 data/juegos.sqlite3 "SELECT * FROM sqlite_sequence;"`

<details markdown="1">
<summary>Ver respuesta</summary>

`juegos_jdbc|5`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué id recibe un juego nuevo tras borrar el 4 en JDBC?

<details markdown="1">
<summary>Ver solución</summary>

5.

</details>

**B2.** ¿Y en CSV?

<details markdown="1">
<summary>Ver solución</summary>

4.

</details>

### Estándar

**E1.** ¿Por qué reutilizar ids puede ser un problema?

<details markdown="1">
<summary>Ver solución</summary>

Un enlace o una reseña antigua apuntarían a otro juego.

</details>

### Reto (opcional)

Cambia `assignId` de los ficheros para que no reutilice ids (pista: guarda el último id en un fichero aparte).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-3-4-1" data-grupo="spring-09-3-4"><span>Sé por qué SQLite no reutiliza ids.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-4-2" data-grupo="spring-09-3-4"><span>Sé compararlo con los ficheros.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-4-3" data-grupo="spring-09-3-4"><span>Sé cómo guardar dinero sin errores.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-4-4" data-grupo="spring-09-3-4"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-3-4-5" data-grupo="spring-09-3-4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-3-4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/03-jdbc/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/04-jpa-con-tres-tablas/' | relative_url }}">09.4 · JPA con tres tablas →</a>
</div>
