---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "`@ConfigurationProperties`"
search_title: "Spring · Nivel A3.1.3 · `@ConfigurationProperties`"
search_description: "@ConfigurationProperties('pixelplay.usuarios') enlaza todas las propiedades con ese prefijo con un record, con nombres en Java y validación."
permalink: /spring/leccionA3/01-configuracion-externa/03-configurationproperties/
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

# `@ConfigurationProperties`

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.1 · Configuración externa</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Agrupar propiedades en un record.
- Validar las propiedades al arrancar.
- Completar el TODO 1.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@ConfigurationProperties("pixelplay.usuarios")</code></strong> enlaza todas las propiedades con ese prefijo con un <strong>record</strong>, con nombres en Java y validación.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de UsuariosProperties.java. En el centro, qué pasa en tres pasos: 1, Prefijo: pixelplay.usuarios; 2, Record: Un componente por propiedad; 3, Validar: Si falta, no arranca. A la derecha, qué comprobar: Sin el TODO 1 → No arranca: no existe el bean UsuariosProperties; Con PIXELPLAY_ADMIN_CLAVE= (vacía) → No arranca. Debajo: configuración con tipo, nombre y reglas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de UsuariosProperties.java. En el centro, qué pasa en tres pasos: 1, Prefijo: pixelplay.usuarios; 2, Record: Un componente por propiedad; 3, Validar: Si falta, no arranca. A la derecha, qué comprobar: Sin el TODO 1 → No arranca: no existe el bean UsuariosProperties; Con PIXELPLAY_ADMIN_CLAVE= (vacía) → No arranca. Debajo: configuración con tipo, nombre y reglas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>admin-clave</code> → <code>adminClave</code>: Spring convierte los guiones al estilo Java.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>pixelplay.usuarios</code>. Un componente por propiedad. Si falta, no arranca.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Sin el TODO 1: no arranca: no existe el bean <code>UsuariosProperties</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> configuración con tipo, nombre y reglas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/config/UsuariosProperties.java**

```java
@ConfigurationProperties("pixelplay.usuarios")
@Validated
public record UsuariosProperties(@NotBlank String adminClave, @NotBlank String jugadorClave) {
}
```

**src/main/java/aula/juegos/seguridad/UsuariosIniciales.java**

```java
public UsuariosIniciales(UsuarioRepository usuarios, PasswordEncoder codificador, UsuariosProperties claves) {
    this.usuarios = usuarios;
    this.codificador = codificador;
    this.adminClave = claves.adminClave();
    this.jugadorClave = claves.jugadorClave();
}
```

Completa el TODO 1 y comprueba:

```sh
mvn test -Dtest=ComprobarDespliegue
```

### Línea a línea

1. `admin-clave` → `adminClave`: Spring convierte los guiones al estilo Java.
2. `@Validated` + `@NotBlank`: si falta una clave, no arranca y dice cuál.
3. `@ConfigurationPropertiesScan`: en `JuegosApplication`: busca estos records.
4. Frente a `@Value`: un objeto en lugar de varios textos sueltos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>No qualifying bean of type &#x27;UsuariosProperties&#x27;</code></pre><p>Falta <code>@ConfigurationProperties</code> o <code>@ConfigurationPropertiesScan</code>.</p><p><strong>Solución:</strong> Revisa las dos.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: El valor llega <code>null</code></strong><p>El prefijo no coincide.</p><p><strong>Solución:</strong> <code>pixelplay.usuarios</code>, sin punto final.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Sin el TODO 1

<details markdown="1">
<summary>Ver respuesta</summary>

No arranca: no existe el bean `UsuariosProperties`

</details>

**2.** Con `PIXELPLAY_ADMIN_CLAVE=` (vacía)

<details markdown="1">
<summary>Ver respuesta</summary>

No arranca: `adminClave` no debe estar vacío

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la anotación del TODO 1.

<details markdown="1">
<summary>Ver solución</summary>

```java
@ConfigurationProperties("pixelplay.usuarios")
```

</details>

**B2.** ¿Qué accesor da la clave de ana?

<details markdown="1">
<summary>Ver solución</summary>

`jugadorClave()`.

</details>

### Estándar

**E1.** ¿Qué ventaja tiene el record frente a dos `@Value`?

<details markdown="1">
<summary>Ver solución</summary>

Las propiedades van juntas, con tipo y validación, y se inyectan como un solo objeto.

</details>

### Reto (opcional)

Pasa `pixelplay.nombre` y `pixelplay.max-jugadores` de la lección 03 a un record `PlataformaProperties`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-1-3-1" data-grupo="spring-A3-1-3"><span>Sé agrupar propiedades.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-3-2" data-grupo="spring-A3-1-3"><span>Sé validarlas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-3-3" data-grupo="spring-A3-1-3"><span>He completado el TODO 1.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-3-4" data-grupo="spring-A3-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-1-3-5" data-grupo="spring-A3-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/01-configuracion-externa/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/02-observar/' | relative_url }}">A3.2 · Observar →</a>
</div>
