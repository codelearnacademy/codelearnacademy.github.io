---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "Spring Security por defecto"
search_title: "Spring · Nivel A2.1.2 · Spring Security por defecto"
search_description: "Al añadir spring-boot-starter-security, una cadena de filtros se pone delante de los controladores y, sin configuración, protege todas las rutas."
permalink: /spring/leccionA2/01-conceptos/02-spring-security-por-defecto/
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

# Spring Security por defecto

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A2.1 · Conceptos</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Ver la cadena de filtros de Spring Security.
- Saber qué protege el starter sin configurar nada.
- Completar el TODO 1.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Al añadir <strong><code>spring-boot-starter-security</code></strong>, una <strong>cadena de filtros</strong> se pone delante de los controladores y, sin configuración, protege <strong>todas</strong> las rutas.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de La cadena de filtros. En el centro, qué pasa en tres pasos: 1, Filtros: Delante de los controladores; 2, Por defecto: Todo protegido; 3, Configurar: Tú decides las reglas. A la derecha, qué comprobar: Sin el TODO 1 → No arranca; Con el TODO 1 y sin los demás → El POST con -u ana:ana123 no…. Debajo: la seguridad va antes que tu código, no dentro." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de La cadena de filtros. En el centro, qué pasa en tres pasos: 1, Filtros: Delante de los controladores; 2, Por defecto: Todo protegido; 3, Configurar: Tú decides las reglas. A la derecha, qué comprobar: Sin el TODO 1 → No arranca; Con el TODO 1 y sin los demás → El POST con -u ana:ana123 no…. Debajo: la seguridad va antes que tu código, no dentro.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Filtros: se ejecutan antes que el <code>DispatcherServlet</code>: el controlador ni se entera.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Delante de los controladores. Todo protegido. Tú decides las reglas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Sin el TODO 1: no arranca: <code>TODO 1 sin hacer</code> al crear el bean <code>codificador</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la seguridad va antes que tu código, no dentro.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**La cadena de filtros**

```text
Petición ──▶ Filtros de Spring Security ──▶ DispatcherServlet ──▶ JuegoController
               │ 1. ¿Trae Authorization: Basic …?
               │ 2. UsuarioDetailsService busca al usuario
               │ 3. BCrypt compara la clave con el hash
               │ 4. ¿Su rol puede hacer esto en esta ruta?
               └─ si no: 401 (¿quién eres?) o 403 (no puedes)
```

**pom.xml**

```xml
<!-- Seguridad: autenticación, autorización y BCrypt -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>
```

**src/main/java/aula/juegos/seguridad/SeguridadConfig.java**

```java
@Bean
public PasswordEncoder codificador() {
    return new BCryptPasswordEncoder();
}
```

Completa el TODO 1, arranca y prueba:

```sh
mvn spring-boot:run
curl -i http://localhost:8080/api/juegos
curl -i -u ana:ana123 -X POST http://localhost:8080/api/juegos -H "Content-Type: application/json" -d @peticiones/juego-nuevo.json
```

### Línea a línea

1. Filtros: se ejecutan antes que el `DispatcherServlet`: el controlador ni se entera.
2. Sin configurar: todo pide usuario y Boot crea uno con una clave aleatoria en el registro.
3. `PasswordEncoder`: lo necesita la configuración del proyecto: sin el TODO 1 no arranca.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Todas las rutas responden 401</strong><p>Es el comportamiento por defecto.</p><p><strong>Solución:</strong> Configura las reglas en <code>SeguridadConfig</code> (A2.3).</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar la clave aleatoria del registro</strong><p>Cambia en cada arranque.</p><p><strong>Solución:</strong> Los usuarios de PIXEL PLAY vienen de la tabla <code>usuarios</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Sin el TODO 1

<details markdown="1">
<summary>Ver respuesta</summary>

No arranca: `TODO 1 sin hacer` al crear el bean `codificador`

</details>

**2.** Con el TODO 1 y sin los demás

<details markdown="1">
<summary>Ver respuesta</summary>

El POST con `-u ana:ana123` no responde 201 todavía: faltan los TODO 2 y 4

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Dónde actúa Spring Security, antes o después del controlador?

<details markdown="1">
<summary>Ver solución</summary>

Antes: en los filtros.

</details>

**B2.** ¿Qué devuelve el bean del TODO 1?

<details markdown="1">
<summary>Ver solución</summary>

```java
new BCryptPasswordEncoder()
```

</details>

### Estándar

**E1.** ¿Por qué el controlador no cambia al añadir seguridad?

<details markdown="1">
<summary>Ver solución</summary>

Porque los filtros deciden antes de que la petición llegue a él.

</details>

### Reto (opcional)

Arranca con `logging.level.org.springframework.security=DEBUG` y busca en el registro la lista de filtros de la cadena.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-1-2-1" data-grupo="spring-A2-1-2"><span>Sé qué es la cadena de filtros.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-2-2" data-grupo="spring-A2-1-2"><span>Sé qué protege el starter por defecto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-2-3" data-grupo="spring-A2-1-2"><span>He completado el TODO 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-2-4" data-grupo="spring-A2-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-1-2-5" data-grupo="spring-A2-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/01-conceptos/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA2/02-usuarios/' | relative_url }}">A2.2 · Usuarios →</a>
</div>
