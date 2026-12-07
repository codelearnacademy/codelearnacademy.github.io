---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "Varias implementaciones: `@Primary` y `@Qualifier`"
search_title: "Spring · Nivel 02.3.1 · Varias implementaciones: `@Primary` y `@Qualifier`"
search_description: "Con dos notificadores, @Primary marca el de por defecto y @Qualifier('sms') pide uno por su nombre."
permalink: /spring/leccion02/03-elegir-y-gestionar-beans/01-primary-y-qualifier/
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

# Varias implementaciones: `@Primary` y `@Qualifier`

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.3 · Elegir y gestionar beans</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué pasa con dos beans del mismo tipo.
- Marcar uno por defecto con `@Primary`.
- Pedir uno concreto con `@Qualifier`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con dos notificadores, <strong><code>@Primary</code></strong> marca el de por defecto y <strong><code>@Qualifier("sms")</code></strong> pide uno por su nombre.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de NotificadorSms.java. En el centro, qué pasa en tres pasos: 1, Dos candidatos: Correo y SMS son Notificador; 2, Uno por defecto: @Primary: el correo; 3, Uno por nombre: @Qualifier(&quot;sms&quot;): el boletín pide el SMS. A la derecha, qué comprobar: Línea del boletín en la salida → [SMS] Para ana@pixelplay.es; Quita @Primary y arranca → Error. Debajo: por defecto, el @Primary; para uno concreto, su nombre." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de NotificadorSms.java. En el centro, qué pasa en tres pasos: 1, Dos candidatos: Correo y SMS son Notificador; 2, Uno por defecto: @Primary: el correo; 3, Uno por nombre: @Qualifier(&quot;sms&quot;): el boletín pide el SMS. A la derecha, qué comprobar: Línea del boletín en la salida → [SMS] Para ana@pixelplay.es; Quita @Primary y arranca → Error. Debajo: por defecto, el @Primary; para uno concreto, su nombre.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Component("sms")</code>: el bean se llama <code>sms</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Correo y SMS son <code>Notificador</code>. <code>@Primary</code>: el correo. <code>@Qualifier("sms")</code>: el boletín pide el SMS.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Línea del boletín en la salida: <code>[SMS] Para ana@pixelplay.es: Esta semana: 3 juegos nuevos en PIXEL PLAY</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> por defecto, el <code>@Primary</code>; para uno concreto, su nombre.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/pixelplay/NotificadorSms.java**

```java
/** Envía los avisos por SMS. Tiene nombre propio: "sms". */
@Component("sms")
public class NotificadorSms implements Notificador {

    @Override
    public void enviar(String destinatario, String mensaje) {
        System.out.println("[SMS] Para " + destinatario + ": " + mensaje);
    }
}
```

**src/main/java/aula/pixelplay/BoletinService.java**

```java
/** El boletín semanal se envía siempre por SMS: pide ese notificador por su nombre. */
@Service
public class BoletinService {
    private final Notificador notificador;

    public BoletinService(@Qualifier("sms") Notificador notificador) {
        this.notificador = notificador;
    }

    public void enviar(String destinatario) {
        notificador.enviar(destinatario, "Esta semana: 3 juegos nuevos en PIXEL PLAY");
    }

    Notificador getNotificador() {
        return notificador;
    }
}
```

Completa el TODO 3 y ejecuta.

### Línea a línea

1. `@Component("sms")`: el bean se llama `sms`.
2. `@Primary` en `NotificadorEmail`: quien pida `Notificador` sin más recibe el correo.
3. `@Qualifier("sms")`: el boletín pide expresamente el bean `sms`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>NoUniqueBeanDefinitionException: … expected single matching bean but found 2</code></pre><p>Hay dos <code>Notificador</code> y ninguno es <code>@Primary</code>.</p><p><strong>Solución:</strong> Marca uno con <code>@Primary</code> o usa <code>@Qualifier</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>@Qualifier("SMS")</code> no encuentra el bean</strong><p>El nombre distingue mayúsculas.</p><p><strong>Solución:</strong> Usa <code>"sms"</code>, igual que en <code>@Component("sms")</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Línea del boletín en la salida

<details markdown="1">
<summary>Ver respuesta</summary>

`[SMS] Para ana@pixelplay.es: Esta semana: 3 juegos nuevos en PIXEL PLAY`

</details>

**2.** Quita `@Primary` y arranca

<details markdown="1">
<summary>Ver respuesta</summary>

Error: `expected single matching bean but found 2: notificadorEmail,sms`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el constructor de `BoletinService` con el calificador.

<details markdown="1">
<summary>Ver solución</summary>

```java
public BoletinService(@Qualifier("sms") Notificador notificador) {
    this.notificador = notificador;
}
```

</details>

**B2.** ¿Qué notificador recibe `CatalogoService`?

<details markdown="1">
<summary>Ver solución</summary>

El de correo, porque es `@Primary`.

</details>

### Estándar

**E1.** ¿Cómo se llama el bean de `NotificadorEmail` si no le das nombre?

<details markdown="1">
<summary>Ver solución</summary>

`notificadorEmail` (el nombre de la clase con la primera letra en minúscula).

</details>

### Reto (opcional)

Pasa `@Primary` a `NotificadorSms`. Predice la salida completa y compruébala.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-3-1-1" data-grupo="spring-02-3-1"><span>Sé qué pasa con dos beans del mismo tipo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-1-2" data-grupo="spring-02-3-1"><span>Sé usar <code>@Primary</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-1-3" data-grupo="spring-02-3-1"><span>Sé pedir un bean con <code>@Qualifier</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-1-4" data-grupo="spring-02-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-1-5" data-grupo="spring-02-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/02-ambitos-singleton-y-prototype/' | relative_url }}">02.3.2 · Ámbitos: singleton y prototype →</a>
</div>
