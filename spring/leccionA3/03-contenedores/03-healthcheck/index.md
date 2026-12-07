---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Healthchecks: arrancar en orden"
search_title: "Spring · Nivel A3.3.3 · Healthchecks: arrancar en orden"
search_description: "Un healthcheck dice a Docker cuándo un contenedor está listo; con condition: service_healthy la API no arranca hasta que PostgreSQL acepta conexiones."
permalink: /spring/leccionA3/03-contenedores/03-healthcheck/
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

# Healthchecks: arrancar en orden

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.3 · Contenedores</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Añadir un healthcheck a PostgreSQL.
- Hacer que la API espere a la base de datos.
- Completar el TODO 6.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Un <strong>healthcheck</strong> dice a Docker cuándo un contenedor está listo; con <strong><code>condition: service_healthy</code></strong> la API no arranca hasta que PostgreSQL acepta conexiones.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-3-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-3-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de compose.yaml. En el centro, qué pasa en tres pasos: 1, Comprobar: pg_isready cada 5 s; 2, Esperar: service_healthy; 3, Vigilar: La API también tiene su healthcheck. A la derecha, qué comprobar: docker compose ps al principio → db starting, api esperando; Unos segundos después → db healthy, api healthy. Debajo: nadie arranca antes de que lo que necesita esté listo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de compose.yaml. En el centro, qué pasa en tres pasos: 1, Comprobar: pg_isready cada 5 s; 2, Esperar: service_healthy; 3, Vigilar: La API también tiene su healthcheck. A la derecha, qué comprobar: docker compose ps al principio → db starting, api esperando; Unos segundos después → db healthy, api healthy. Debajo: nadie arranca antes de que lo que necesita esté listo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>pg_isready</code>: herramienta de PostgreSQL que dice si acepta conexiones.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>pg_isready</code> cada 5 s. <code>service_healthy</code>. La API también tiene su healthcheck.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>docker compose ps</code> al principio: db <code>starting</code>, api esperando.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> nadie arranca antes de que lo que necesita esté listo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**compose.yaml**

```yaml
healthcheck:
    test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d pixelplay"]
    interval: 5s
    retries: 10

api:
  build: .
  depends_on:
    db:
      condition: service_healthy   # la API espera a que PostgreSQL acepte conexiones
```

Completa el TODO 6, levanta y mira los estados:

```sh
docker compose up --build -d
docker compose ps
```

### Línea a línea

1. `pg_isready`: herramienta de PostgreSQL que dice si acepta conexiones.
2. `interval` y `retries`: cada 5 s, hasta 10 veces.
3. `service_healthy`: la API espera al estado Healthy, no solo a que el contenedor exista.
4. Healthcheck de la API: `curl` a `/actuator/health`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: La API falla al arrancar porque PostgreSQL aún no acepta conexiones</strong><p><code>depends_on</code> sin condición solo espera a que el contenedor exista.</p><p><strong>Solución:</strong> Añade el healthcheck y <code>service_healthy</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>$${POSTGRES_USER}</code> frente a <code>${POSTGRES_USER}</code></strong><p>Compose sustituye <code>${…}</code> con el valor de <code>.env</code>.</p><p><strong>Solución:</strong> Aquí queremos el valor: <code>${POSTGRES_USER}</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `docker compose ps` al principio

<details markdown="1">
<summary>Ver respuesta</summary>

db `starting`, api esperando

</details>

**2.** Unos segundos después

<details markdown="1">
<summary>Ver respuesta</summary>

db `healthy`, api `healthy`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el `test` del healthcheck.

<details markdown="1">
<summary>Ver solución</summary>

test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d pixelplay"]

</details>

**B2.** ¿Qué condición espera la API?

<details markdown="1">
<summary>Ver solución</summary>

`service_healthy`.

</details>

### Estándar

**E1.** ¿Qué estado muestra `docker compose ps` cuando todo está listo?

<details markdown="1">
<summary>Ver solución</summary>

healthy en los dos servicios.

</details>

### Reto (opcional)

Para el contenedor db con `docker compose stop db` y mira qué devuelve `/actuator/health` de la API.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-3-3-1" data-grupo="spring-A3-3-3"><span>Sé añadir un healthcheck.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-3-2" data-grupo="spring-A3-3-3"><span>Sé hacer esperar a la API.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-3-3" data-grupo="spring-A3-3-3"><span>He completado el TODO 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-3-4" data-grupo="spring-A3-3-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-3-5" data-grupo="spring-A3-3-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-3-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/03-contenedores/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/04-ci-cd/' | relative_url }}">A3.4 · CI/CD →</a>
</div>
