---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Actuator y `/actuator/health`"
search_title: "Spring · Nivel A3.2.2 · Actuator y `/actuator/health`"
search_description: "Actuator publica puntos de observación en /actuator; /actuator/health dice si la API y su base de datos están bien, y lo consultan Docker y los balanceadores."
permalink: /spring/leccionA3/02-observar/02-actuator-y-health/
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

# Actuator y `/actuator/health`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.2 · Observar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Añadir Actuator.
- Publicar health, info y metrics.
- Completar el TODO 3.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>Actuator</strong> publica puntos de observación en <code>/actuator</code>; <strong><code>/actuator/health</code></strong> dice si la API y su base de datos están bien, y lo consultan Docker y los balanceadores.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de application.properties. En el centro, qué pasa en tres pasos: 1, Publicar: Solo health, info y metrics; 2, Salud: UP o DOWN, con detalle si te identificas; 3, Proteger: Health libre; lo demás, ADMIN. A la derecha, qué comprobar: Sin credenciales → {&quot;status&quot;:&quot;UP&quot;}; Como admin → UP con db y diskSpace; /actuator/metrics sin credenciales → 401. Debajo: la API dice cómo está a quien lo pregunta." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de application.properties. En el centro, qué pasa en tres pasos: 1, Publicar: Solo health, info y metrics; 2, Salud: UP o DOWN, con detalle si te identificas; 3, Proteger: Health libre; lo demás, ADMIN. A la derecha, qué comprobar: Sin credenciales → {&quot;status&quot;:&quot;UP&quot;}; Como admin → UP con db y diskSpace; /actuator/metrics sin credenciales → 401. Debajo: la API dice cómo está a quien lo pregunta.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>exposure.include=health,info,metrics</code>: solo esos tres; el resto queda oculto.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Solo health, info y metrics. UP o DOWN, con detalle si te identificas. Health libre; lo demás, ADMIN.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Sin credenciales: <code>{"status":"UP"}</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la API dice cómo está a quien lo pregunta.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/resources/application.properties**

```properties
# Actuator: qué puntos de observación se publican en /actuator
management.endpoints.web.exposure.include=health,info,metrics
# Los detalles de health (base de datos, disco) solo para usuarios autenticados
management.endpoint.health.show-details=when-authorized
```

**Respuestas**

```text
$ curl http://localhost:8080/actuator/health
{"status":"UP"}

$ curl -u admin:admin123 http://localhost:8080/actuator/health
{"status":"UP","components":{"db":{"status":"UP",
 "details":{"database":"SQLite"}},"diskSpace":{"status":"UP"},…}}
```

Completa el TODO 3 y prueba:

```sh
curl http://localhost:8080/actuator/health
curl -u admin:admin123 http://localhost:8080/actuator/health
```

### Línea a línea

1. `exposure.include=health,info,metrics`: solo esos tres; el resto queda oculto.
2. `show-details=when-authorized`: sin credenciales, solo `UP`; con ellas, el detalle.
3. Seguridad: `/actuator/health` libre; el resto de `/actuator`, solo ADMIN.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>/actuator/metrics</code> da 404</strong><p>No está en <code>exposure.include</code>.</p><p><strong>Solución:</strong> Añádelo (TODO 3).</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Publicar todo con <code>include=*</code></strong><p>Se ven variables de entorno y configuración.</p><p><strong>Solución:</strong> Publica solo lo necesario.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Sin credenciales

<details markdown="1">
<summary>Ver respuesta</summary>

`{"status":"UP"}`

</details>

**2.** Como admin

<details markdown="1">
<summary>Ver respuesta</summary>

`UP` con `db` y `diskSpace`

</details>

**3.** `/actuator/metrics` sin credenciales

<details markdown="1">
<summary>Ver respuesta</summary>

`401`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la línea del TODO 3.

<details markdown="1">
<summary>Ver solución</summary>

management.endpoints.web.exposure.include=health,info,metrics

</details>

**B2.** ¿Quién puede ver el detalle de health?

<details markdown="1">
<summary>Ver solución</summary>

Un usuario autenticado.

</details>

### Estándar

**E1.** Copia la respuesta de health sin credenciales.

<details markdown="1">
<summary>Ver solución</summary>

{"status":"UP"}

</details>

### Reto (opcional)

Para la base de datos (borra o bloquea el archivo SQLite) con el perfil jpa y mira qué devuelve health.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-2-2-1" data-grupo="spring-A3-2-2"><span>Sé qué es Actuator.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-2-2" data-grupo="spring-A3-2-2"><span>Sé qué publica health.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-2-3" data-grupo="spring-A3-2-2"><span>He completado el TODO 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-2-4" data-grupo="spring-A3-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-2-5" data-grupo="spring-A3-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/02-observar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/02-observar/03-metricas-con-micrometer/' | relative_url }}">A3.2.3 · Métricas con Micrometer →</a>
</div>
