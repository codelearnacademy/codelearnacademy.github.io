---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "Roles: solo ADMIN borra"
search_title: "Spring · Nivel A2.3.2 · Roles: solo ADMIN borra"
search_description: "authorizeHttpRequests comprueba las reglas en orden y aplica la primera que encaja: primero lo concreto, al final anyRequest()."
permalink: /spring/leccionA2/03-seguridad-para-apis/02-roles-solo-admin-borra/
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

# Roles: solo ADMIN borra

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A2.3 · Seguridad para APIs</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir reglas por ruta, verbo y rol.
- Ordenar las reglas.
- Completar el TODO 3.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>authorizeHttpRequests</code></strong> comprueba las reglas en orden y aplica la <strong>primera que encaja</strong>: primero lo concreto, al final <code>anyRequest()</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de SeguridadConfig.java. En el centro, qué pasa en tres pasos: 1, Concreto: Las reglas específicas, primero; 2, General: anyRequest(), al final; 3, Rol: hasRole(&quot;ADMIN&quot;) para borrar. A la derecha, qué comprobar: DELETE como ana → 403; DELETE como admin → 204; Pon la regla del DELETE después de anyRequest() → Error al…. Debajo: la primera regla que encaja decide." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de SeguridadConfig.java. En el centro, qué pasa en tres pasos: 1, Concreto: Las reglas específicas, primero; 2, General: anyRequest(), al final; 3, Rol: hasRole(&quot;ADMIN&quot;) para borrar. A la derecha, qué comprobar: DELETE como ana → 403; DELETE como admin → 204; Pon la regla del DELETE después de anyRequest() → Error al…. Debajo: la primera regla que encaja decide.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>permitAll()</code>: sin credenciales.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Las reglas específicas, primero. <code>anyRequest()</code>, al final. <code>hasRole("ADMIN")</code> para borrar.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>DELETE como ana: <code>403</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la primera regla que encaja decide.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/seguridad/SeguridadConfig.java**

```java
.authorizeHttpRequests(peticiones -> peticiones
.requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
.requestMatchers(HttpMethod.GET, "/api/**").permitAll()
.requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
.anyRequest().authenticated());
```

**Tabla de reglas**

```text
Petición                         Sin credenciales   ana (JUGADOR)   admin (ADMIN)
GET    /api/juegos                200                200             200
POST   /api/juegos                401                201             201
PUT    /api/juegos/1              401                200             200
DELETE /api/juegos/1              401                403             204
GET    /swagger-ui/index.html     200                200             200
```

Completa el TODO 3 y rellena la tabla de reglas con `curl -u`.

### Línea a línea

1. `permitAll()`: sin credenciales.
2. `requestMatchers(HttpMethod.GET, "/api/**")`: cualquier GET dentro de `/api`.
3. `hasRole("ADMIN")`: solo usuarios con el rol ADMIN.
4. `anyRequest().authenticated()`: todo lo demás, con cualquier usuario.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: ana puede borrar</strong><p>Falta la regla del DELETE o está después de una más general.</p><p><strong>Solución:</strong> Ponla antes de <code>anyRequest()</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>/api/*</code> no protege <code>/api/juegos/1</code></strong><p><code>*</code> es un nivel; <code>**</code>, cualquiera.</p><p><strong>Solución:</strong> Usa <code>/api/**</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** DELETE como ana

<details markdown="1">
<summary>Ver respuesta</summary>

`403`

</details>

**2.** DELETE como admin

<details markdown="1">
<summary>Ver respuesta</summary>

`204`

</details>

**3.** Pon la regla del DELETE después de `anyRequest()`

<details markdown="1">
<summary>Ver respuesta</summary>

Error al arrancar: `anyRequest` tiene que ser la última

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la regla del TODO 3.

<details markdown="1">
<summary>Ver solución</summary>

```java
.requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
```

</details>

**B2.** ¿Qué regla va siempre al final?

<details markdown="1">
<summary>Ver solución</summary>

`anyRequest()`.

</details>

### Estándar

**E1.** Copia la tabla de reglas rellenada.

<details markdown="1">
<summary>Ver solución</summary>

```text
Petición                         Sin credenciales   ana (JUGADOR)   admin (ADMIN)
GET    /api/juegos                200                200             200
POST   /api/juegos                401                201             201
PUT    /api/juegos/1              401                200             200
DELETE /api/juegos/1              401                403             204
GET    /swagger-ui/index.html     200                200             200
```

</details>

### Reto (opcional)

Haz que las reseñas solo las pueda crear el rol JUGADOR (y no ADMIN) y prueba las dos columnas.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-3-2-1" data-grupo="spring-A2-3-2"><span>Sé escribir reglas por verbo y rol.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-2-2" data-grupo="spring-A2-3-2"><span>Sé por qué importa el orden.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-2-3" data-grupo="spring-A2-3-2"><span>He completado el TODO 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-2-4" data-grupo="spring-A2-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-2-5" data-grupo="spring-A2-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/03-swagger-con-autenticacion/' | relative_url }}">A2.3.3 · Swagger UI con autenticación →</a>
</div>
