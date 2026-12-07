---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Variables de entorno y secretos"
search_title: "Spring · Nivel A3.1.2 · Variables de entorno y secretos"
search_description: "Un secreto escrito en application.properties acaba en el repositorio; con ${PIXELPLAY_ADMIN_CLAVE:admin123} sale de una variable de entorno."
permalink: /spring/leccionA3/01-configuracion-externa/02-variables-de-entorno-y-secretos/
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

# Variables de entorno y secretos

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.1 · Configuración externa</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar por qué una clave no va en el código.
- Leer una propiedad de una variable de entorno.
- Completar el TODO 2.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Un <strong>secreto</strong> escrito en <code>application.properties</code> acaba en el repositorio; con <strong><code>${PIXELPLAY_ADMIN_CLAVE:admin123}</code></strong> sale de una variable de entorno.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de application.properties. En el centro, qué pasa en tres pasos: 1, Fuera: Los secretos no van en el código; 2, Entorno: ${VARIABLE:defecto}; 3, Repositorio: .env ignorado; .env.ejemplo subido. A la derecha, qué comprobar: DELETE con admin:nebulosa → 204; DELETE con admin:admin123 → 401: la clave ya no es esa; Sin la variable → admin:admin123 vuelve a funcionar. Debajo: el código dice qué necesita; el entorno se lo da." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de application.properties. En el centro, qué pasa en tres pasos: 1, Fuera: Los secretos no van en el código; 2, Entorno: ${VARIABLE:defecto}; 3, Repositorio: .env ignorado; .env.ejemplo subido. A la derecha, qué comprobar: DELETE con admin:nebulosa → 204; DELETE con admin:admin123 → 401: la clave ya no es esa; Sin la variable → admin:admin123 vuelve a funcionar. Debajo: el código dice qué necesita; el entorno se lo da.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>${PIXELPLAY_ADMIN_CLAVE:admin123}</code>: la variable; si no existe, <code>admin123</code> para clase.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Los secretos no van en el código. <code>${VARIABLE:defecto}</code>. <code>.env</code> ignorado; <code>.env.ejemplo</code> subido.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>DELETE con <code>admin:nebulosa</code>: <code>204</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el código dice qué necesita; el entorno se lo da.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/resources/application.properties**

```properties
# Claves de los dos usuarios de PIXEL PLAY (admin con rol ADMIN y ana con rol JUGADOR)
pixelplay.usuarios.admin-clave=${PIXELPLAY_ADMIN_CLAVE:admin123}
pixelplay.usuarios.jugador-clave=${PIXELPLAY_JUGADOR_CLAVE:ana123}
```

**.env.ejemplo**

```properties
# Copia este archivo como .env y cambia los valores. .env no se sube al repositorio.
POSTGRES_USER=pixelplay
POSTGRES_PASSWORD=cambia-esta-clave
PIXELPLAY_ADMIN_CLAVE=cambia-esta-clave
PIXELPLAY_JUGADOR_CLAVE=cambia-esta-clave
```

Completa el TODO 2 y arranca con otra clave:

```sh
PIXELPLAY_ADMIN_CLAVE=nebulosa mvn spring-boot:run
curl -i -u admin:nebulosa -X DELETE http://localhost:8080/api/juegos/3
```

### Línea a línea

1. `${PIXELPLAY_ADMIN_CLAVE:admin123}`: la variable; si no existe, `admin123` para clase.
2. `.env`: las claves reales, en un archivo que no se sube (`.gitignore`).
3. `.env.ejemplo`: lo que sí se sube: los nombres, sin las claves de verdad.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Subir <code>.env</code> al repositorio</strong><p>Las claves quedan públicas para siempre en el historial.</p><p><strong>Solución:</strong> Comprueba que <code>.env</code> está en <code>.gitignore</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: La variable no se aplica en <code>mvn spring-boot:run</code> desde el IDE</strong><p>El IDE no hereda la variable de la terminal.</p><p><strong>Solución:</strong> Ponla en la configuración de ejecución del IDE.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** DELETE con `admin:nebulosa`

<details markdown="1">
<summary>Ver respuesta</summary>

`204`

</details>

**2.** DELETE con `admin:admin123`

<details markdown="1">
<summary>Ver respuesta</summary>

`401`: la clave ya no es esa

</details>

**3.** Sin la variable

<details markdown="1">
<summary>Ver respuesta</summary>

`admin:admin123` vuelve a funcionar

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la línea de la clave de admin.

<details markdown="1">
<summary>Ver solución</summary>

```java
pixelplay.usuarios.admin-clave=${PIXELPLAY_ADMIN_CLAVE:admin123}
```

</details>

**B2.** ¿Qué archivo se sube, `.env` o `.env.ejemplo`?

<details markdown="1">
<summary>Ver solución</summary>

`.env.ejemplo`.

</details>

### Estándar

**E1.** ¿Dónde quedaría una clave si la escribes en el código y haces push?

<details markdown="1">
<summary>Ver solución</summary>

En el historial de Git, aunque la borres después.

</details>

### Reto (opcional)

Busca qué es un gestor de secretos (Vault, GitHub Secrets) y explica en dos frases cuándo lo usarías.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-1-2-1" data-grupo="spring-A3-1-2"><span>Sé por qué los secretos van fuera.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-2-2" data-grupo="spring-A3-1-2"><span>Sé leer una variable de entorno.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-2-3" data-grupo="spring-A3-1-2"><span>He completado el TODO 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-2-4" data-grupo="spring-A3-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-2-5" data-grupo="spring-A3-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/03-configurationproperties/' | relative_url }}">A3.1.3 · <code>@ConfigurationProperties</code> →</a>
</div>
