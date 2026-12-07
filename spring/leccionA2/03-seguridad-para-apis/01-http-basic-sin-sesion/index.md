---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "HTTP Basic sin sesión"
search_title: "Spring · Nivel A2.3.1 · HTTP Basic sin sesión"
search_description: "Con HTTP Basic cada petición trae Authorization: Basic …; con STATELESS la API no guarda sesión ni cookies, y por eso se desactiva CSRF."
permalink: /spring/leccionA2/03-seguridad-para-apis/01-http-basic-sin-sesion/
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

# HTTP Basic sin sesión

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A2.3 · Seguridad para APIs</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Activar HTTP Basic.
- Configurar la API sin sesión.
- Completar el TODO 2.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección A2.2 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Con <strong>HTTP Basic</strong> cada petición trae <code>Authorization: Basic …</code>; con <strong>STATELESS</strong> la API no guarda sesión ni cookies, y por eso se desactiva CSRF.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de SeguridadConfig.java. En el centro, qué pasa en tres pasos: 1, Enviar: Credenciales en cada petición; 2, Sin sesión: Nada que recordar; 3, HTTPS: Base64 no es cifrado. A la derecha, qué comprobar: Línea &gt; Authorization: de curl → Basic YW5hOmFuYTEyMw==; POST sin -u → 401 con la cabecera WWW-Authenticate: Basic; ¿Aparece una cookie JSESSIONID? → No: la API no tiene sesión. Debajo: cada petición se presenta sola." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de SeguridadConfig.java. En el centro, qué pasa en tres pasos: 1, Enviar: Credenciales en cada petición; 2, Sin sesión: Nada que recordar; 3, HTTPS: Base64 no es cifrado. A la derecha, qué comprobar: Línea &gt; Authorization: de curl → Basic YW5hOmFuYTEyMw==; POST sin -u → 401 con la cabecera WWW-Authenticate: Basic; ¿Aparece una cookie JSESSIONID? → No: la API no tiene sesión. Debajo: cada petición se presenta sola.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>httpBasic(Customizer.withDefaults())</code>: lee usuario y clave de la cabecera <code>Authorization</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Credenciales en cada petición. Nada que recordar. Base64 no es cifrado.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Línea <code>&gt; Authorization:</code> de curl: <code>Basic YW5hOmFuYTEyMw==</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> cada petición se presenta sola.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/seguridad/SeguridadConfig.java**

```java
@Bean
    public SecurityFilterChain cadenaDeSeguridad(HttpSecurity http) throws Exception {
        http.csrf(AbstractHttpConfigurer::disable)   // sin sesión ni cookies, CSRF no aplica
                .sessionManagement(sesion -> sesion.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .httpBasic(Customizer.withDefaults())
                .authorizeHttpRequests(peticiones -> peticiones
                        .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/**").permitAll()
                        .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
                        .anyRequest().authenticated());
        return http.build();
    }
}
```

Completa el TODO 2 y mira la cabecera que envía curl:

```sh
curl -v -u ana:ana123 -X POST http://localhost:8080/api/juegos -H "Content-Type: application/json" -d @peticiones/juego-nuevo.json
```

### Línea a línea

1. `httpBasic(Customizer.withDefaults())`: lee usuario y clave de la cabecera `Authorization`.
2. `SessionCreationPolicy.STATELESS`: nada de sesión: cada petición se autentica sola.
3. `csrf(AbstractHttpConfigurer::disable)`: CSRF protege sesiones con cookies; sin sesión no aplica.
4. `Basic YW5hOmFuYTEyMw==`: es `ana:ana123` en Base64: codificado, no cifrado. En producción, siempre HTTPS.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: POST con credenciales correctas responde 403</strong><p>CSRF sigue activo.</p><p><strong>Solución:</strong> Desactívalo en una API sin sesión.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que Base64 protege la clave</strong><p>Se decodifica en un segundo.</p><p><strong>Solución:</strong> HTTP Basic solo con HTTPS fuera del aula.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Línea `> Authorization:` de curl

<details markdown="1">
<summary>Ver respuesta</summary>

`Basic YW5hOmFuYTEyMw==`

</details>

**2.** POST sin `-u`

<details markdown="1">
<summary>Ver respuesta</summary>

`401` con la cabecera `WWW-Authenticate: Basic`

</details>

**3.** ¿Aparece una cookie `JSESSIONID`?

<details markdown="1">
<summary>Ver respuesta</summary>

No: la API no tiene sesión

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe las dos líneas del TODO 2.

<details markdown="1">
<summary>Ver solución</summary>

```java
.sessionManagement(sesion -> sesion.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
.httpBasic(Customizer.withDefaults())
```

</details>

**B2.** ¿Qué cabecera lleva las credenciales?

<details markdown="1">
<summary>Ver solución</summary>

`Authorization`.

</details>

### Estándar

**E1.** Decodifica `YWRtaW46YWRtaW4xMjM=`.

<details markdown="1">
<summary>Ver solución</summary>

admin:admin123

</details>

### Reto (opcional)

Arranca la API con HTTPS usando un certificado autofirmado (`server.ssl.*`) y repite el curl con `-k`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-3-1-1" data-grupo="spring-A2-3-1"><span>Sé activar HTTP Basic.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-1-2" data-grupo="spring-A2-3-1"><span>Sé qué es una API sin sesión.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-1-3" data-grupo="spring-A2-3-1"><span>He completado el TODO 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-1-4" data-grupo="spring-A2-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-3-1-5" data-grupo="spring-A2-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/02-roles-solo-admin-borra/' | relative_url }}">A2.3.2 · Roles: solo ADMIN borra →</a>
</div>
