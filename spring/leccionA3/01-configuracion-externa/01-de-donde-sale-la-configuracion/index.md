---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "De dónde sale la configuración"
search_title: "Spring · Nivel A3.1.1 · De dónde sale la configuración"
search_description: "Spring Boot lee la configuración de varias fuentes y gana la de más arriba: argumentos, variables de entorno, archivo del perfil y archivo común."
permalink: /spring/leccionA3/01-configuracion-externa/01-de-donde-sale-la-configuracion/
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

# De dónde sale la configuración

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.1 · Configuración externa</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Nombrar las fuentes de configuración.
- Saber cuál gana.
- Cambiar el puerto sin tocar el código.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la ampliación A2 terminada y el ZIP `A3-juegos-inicio.zip` descomprimido.

<div class="cla-note"><strong>En una frase</strong><p>Spring Boot lee la configuración de varias <strong>fuentes</strong> y <strong>gana la de más arriba</strong>: argumentos, variables de entorno, archivo del perfil y archivo común.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Orden de prioridad. En el centro, qué pasa en tres pasos: 1, Fuentes: Argumentos, entorno, archivos; 2, Prioridad: La de más arriba gana; 3, Mismo JAR: Otra configuración en cada sitio. A la derecha, qué comprobar: Con --server.port=9090 → Tomcat started on port 9090; Con SERVER_PORT=9091 → Tomcat started on port 9091; Con los dos a la vez → 9090: gana el argumento. Debajo: el código no cambia; cambia el entorno." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Orden de prioridad. En el centro, qué pasa en tres pasos: 1, Fuentes: Argumentos, entorno, archivos; 2, Prioridad: La de más arriba gana; 3, Mismo JAR: Otra configuración en cada sitio. A la derecha, qué comprobar: Con --server.port=9090 → Tomcat started on port 9090; Con SERVER_PORT=9091 → Tomcat started on port 9091; Con los dos a la vez → 9090: gana el argumento. Debajo: el código no cambia; cambia el entorno.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Argumentos: para una prueba rápida.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Argumentos, entorno, archivos. La de más arriba gana. Otra configuración en cada sitio.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Con <code>--server.port=9090</code>: <code>Tomcat started on port 9090</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el código no cambia; cambia el entorno.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Orden de prioridad**

```text
Gana el de más arriba:
1. Argumentos al arrancar       java -jar app.jar --server.port=9090
2. Variables de entorno         SERVER_PORT=9090  ·  PIXELPLAY_ADMIN_CLAVE=…
3. application-PERFIL.properties
4. application.properties
5. Valor por defecto            ${PIXELPLAY_ADMIN_CLAVE:admin123}
```

Arranca el JAR en otro puerto de dos formas:

```sh
java -jar target/juegos-0.0.1.jar --server.port=9090
SERVER_PORT=9091 java -jar target/juegos-0.0.1.jar
```

### Línea a línea

1. Argumentos: para una prueba rápida.
2. Variables de entorno: lo que usa Docker y cualquier servidor.
3. `SERVER_PORT`: `server.port` en mayúsculas y con `_`: así se nombra en el entorno.
4. Valor por defecto: solo para clase: en producción, sin valor por defecto para los secretos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: En Windows <code>SERVER_PORT=9091 java …</code> no funciona</strong><p>Esa sintaxis es de bash.</p><p><strong>Solución:</strong> En PowerShell: <code>$env:SERVER_PORT=9091; java -jar …</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Variable con puntos <code>server.port=…</code></strong><p>Muchos sistemas no admiten puntos en variables.</p><p><strong>Solución:</strong> Mayúsculas y guiones bajos: <code>SERVER_PORT</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Con `--server.port=9090`

<details markdown="1">
<summary>Ver respuesta</summary>

`Tomcat started on port 9090`

</details>

**2.** Con `SERVER_PORT=9091`

<details markdown="1">
<summary>Ver respuesta</summary>

`Tomcat started on port 9091`

</details>

**3.** Con los dos a la vez

<details markdown="1">
<summary>Ver respuesta</summary>

9090: gana el argumento

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué gana, el argumento o la variable?

<details markdown="1">
<summary>Ver solución</summary>

El argumento.

</details>

**B2.** ¿Cómo se llama `pixelplay.usuarios.admin-clave` como variable?

<details markdown="1">
<summary>Ver solución</summary>

`PIXELPLAY_USUARIOS_ADMINCLAVE` (aunque aquí usamos `PIXELPLAY_ADMIN_CLAVE` con un marcador).

</details>

### Estándar

**E1.** ¿Qué puerto usa `SERVER_PORT=9091 java -jar app.jar --server.port=9090`?

<details markdown="1">
<summary>Ver solución</summary>

9090.

</details>

### Reto (opcional)

Arranca con `--debug` y busca en el registro la sección de propiedades activas.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-1-1-1" data-grupo="spring-A3-1-1"><span>Conozco las fuentes de configuración.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-1-2" data-grupo="spring-A3-1-1"><span>Sé cuál gana.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-1-3" data-grupo="spring-A3-1-1"><span>He cambiado el puerto sin tocar el código.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-1-4" data-grupo="spring-A3-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-1-5" data-grupo="spring-A3-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/02-variables-de-entorno-y-secretos/' | relative_url }}">A3.1.2 · Variables de entorno y secretos →</a>
</div>
