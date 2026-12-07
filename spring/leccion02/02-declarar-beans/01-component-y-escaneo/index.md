---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "`@Component` y escaneo"
search_title: "Spring · Nivel 02.2.1 · `@Component` y escaneo"
search_description: "@Component marca una clase como bean y @ComponentScan recorre el paquete buscándolas."
permalink: /spring/leccion02/02-declarar-beans/01-component-y-escaneo/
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

# `@Component` y escaneo

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.2 · Declarar beans</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Marcar clases como componentes.
- Explicar qué hace `@ComponentScan`.
- Distinguir `@Component` de `@Service`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@Component</code></strong> marca una clase como bean y <strong><code>@ComponentScan</code></strong> recorre el paquete buscándolas.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de NotificadorEmail.java. En el centro, qué pasa en tres pasos: 1, Marcar: @Component dice: esta clase es un bean; 2, Buscar: @ComponentScan recorre el paquete y crea los beans; 3, Nombres de capa: @Service es un @Component para servicios. A la derecha, qué comprobar: Comprobador sin @Component en NotificadorEmail → [FALLO] Hay un…; Comprobador con @Component → [ OK ] Hay un bean…. Debajo: marcas las clases y Spring las encuentra solo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de NotificadorEmail.java. En el centro, qué pasa en tres pasos: 1, Marcar: @Component dice: esta clase es un bean; 2, Buscar: @ComponentScan recorre el paquete y crea los beans; 3, Nombres de capa: @Service es un @Component para servicios. A la derecha, qué comprobar: Comprobador sin @Component en NotificadorEmail → [FALLO] Hay un…; Comprobador con @Component → [ OK ] Hay un bean…. Debajo: marcas las clases y Spring las encuentra solo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Component</code>: «Spring, crea un objeto de esta clase y gestiónalo».</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Component</code> dice: esta clase es un bean. <code>@ComponentScan</code> recorre el paquete y crea los beans. <code>@Service</code> es un <code>@Component</code> para servicios.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Comprobador sin <code>@Component</code> en <code>NotificadorEmail</code>: <code>[FALLO] Hay un bean NotificadorEmail (TODO 1)</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> marcas las clases y Spring las encuentra solo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/pixelplay/NotificadorEmail.java**

```java
/** Envía los avisos por correo (en la consola). Es el notificador por defecto. */
@Component
@Primary
public class NotificadorEmail implements Notificador {

    @Override
    public void enviar(String destinatario, String mensaje) {
        System.out.println("[EMAIL] Para " + destinatario + ": " + mensaje);
    }
}
```

**src/main/java/aula/pixelplay/ConfiguracionPixelPlay.java**

```java
/** Configuración del contenedor: busca componentes en este paquete y crea a mano el bean de suscriptores. */
@Configuration
@ComponentScan
public class ConfiguracionPixelPlay {

    @Bean
    public List<String> suscriptores() {
        return List.of("ana@pixelplay.es", "leo@pixelplay.es");
    }
}
```

Completa el TODO 1 y ejecuta el comprobador.

### Línea a línea

1. `@Component`: «Spring, crea un objeto de esta clase y gestiónalo».
2. `@ComponentScan`: busca componentes en el paquete de la configuración y sus subpaquetes.
3. `@Service`: es un `@Component` con nombre de capa: se usa para servicios.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>No qualifying bean of type &#x27;aula.pixelplay.NotificadorEmail&#x27;</code></pre><p>Falta <code>@Component</code>.</p><p><strong>Solución:</strong> Añádelo encima de la clase.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Un componente en otro paquete no se encuentra</strong><p><code>@ComponentScan</code> solo mira el paquete de la configuración y sus subpaquetes.</p><p><strong>Solución:</strong> Mueve la clase o amplía el escaneo.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Comprobador sin `@Component` en `NotificadorEmail`

<details markdown="1">
<summary>Ver respuesta</summary>

`[FALLO] Hay un bean NotificadorEmail (TODO 1)`

</details>

**2.** Comprobador con `@Component`

<details markdown="1">
<summary>Ver respuesta</summary>

`[ OK ] Hay un bean NotificadorEmail (TODO 1)`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Marca `NotificadorEmail` como componente.

<details markdown="1">
<summary>Ver solución</summary>

```java
@Component
@Primary
public class NotificadorEmail implements Notificador {
```

</details>

**B2.** ¿Qué diferencia hay entre `@Component` y `@Service`?

<details markdown="1">
<summary>Ver solución</summary>

Ninguna para el contenedor: `@Service` indica además que es un servicio.

</details>

### Estándar

**E1.** ¿En qué paquetes busca `@ComponentScan` sin parámetros?

<details markdown="1">
<summary>Ver solución</summary>

En el de `ConfiguracionPixelPlay` (`aula.pixelplay`) y sus subpaquetes.

</details>

### Reto (opcional)

Crea el subpaquete `aula.pixelplay.avisos`, mueve los notificadores y comprueba que Spring los sigue encontrando.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-2-1-1" data-grupo="spring-02-2-1"><span>Sé marcar un componente.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-1-2" data-grupo="spring-02-2-1"><span>Sé qué busca <code>@ComponentScan</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-1-3" data-grupo="spring-02-2-1"><span>Sé cuándo usar <code>@Service</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-1-4" data-grupo="spring-02-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-1-5" data-grupo="spring-02-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/02-declarar-beans/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/02-declarar-beans/02-configuration-y-bean/' | relative_url }}">02.2.2 · <code>@Configuration</code> y <code>@Bean</code> →</a>
</div>
