---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "Cambiar el correo por SMS"
search_title: "Spring · Nivel 01.1.3 · Cambiar el correo por SMS"
search_description: "Con el acoplamiento, cada cambio de colaborador obliga a editar la clase que lo usa."
permalink: /spring/leccion01/01-el-problema-del-acoplamiento/03-cambiar-el-correo-por-sms/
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

# Cambiar el correo por SMS

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.1 · El problema del acoplamiento</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Intentar cambiar a SMS con el diseño actual.
- Contar cuántos archivos hay que tocar.
- Explicar el coste del acoplamiento.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 01.1.2 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con el acoplamiento, <strong>cada cambio de colaborador obliga a editar la clase que lo usa</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de NotificadorSms.java (nuevo). En el centro, qué pasa en tres pasos: 1, Una clase nueva: NotificadorSms envía por SMS con el mismo método enviar; 2, Pero hay que editar el catálogo: El campo de CatalogoService es de tipo NotificadorEmail: hay que cambiarlo; 3, Y otra vez para volver: Cada decisión sobre cómo avisar obliga a tocar el servicio. A la derecha, qué comprobar: Ejecutar con NotificadorSms en el catálogo → Dos líneas [SMS]…; Archivos que has tenido que tocar → Dos. Debajo: el acoplamiento hace que los cambios pequeños toquen clases que no deberían cambiar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de NotificadorSms.java (nuevo). En el centro, qué pasa en tres pasos: 1, Una clase nueva: NotificadorSms envía por SMS con el mismo método enviar; 2, Pero hay que editar el catálogo: El campo de CatalogoService es de tipo NotificadorEmail: hay que cambiarlo; 3, Y otra vez para volver: Cada decisión sobre cómo avisar obliga a tocar el servicio. A la derecha, qué comprobar: Ejecutar con NotificadorSms en el catálogo → Dos líneas [SMS]…; Archivos que has tenido que tocar → Dos. Debajo: el acoplamiento hace que los cambios pequeños toquen clases que no deberían cambiar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>class NotificadorSms</code>: una clase nueva que envía por SMS, con el mismo método <code>enviar</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>NotificadorSms</code> envía por SMS con el mismo método <code>enviar</code>. El campo de <code>CatalogoService</code> es de tipo <code>NotificadorEmail</code>: hay que cambiarlo. Cada decisión sobre cómo avisar obliga a tocar el servicio.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Ejecutar con <code>NotificadorSms</code> en el catálogo: dos líneas <code>[SMS] Para …</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el acoplamiento hace que los cambios pequeños toquen clases que no deberían cambiar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/NotificadorSms.java (nuevo)**

```java
/** Misión: avisos por SMS. CatalogoService no cambia: solo AppPixelPlay decide qué notificador usar. */
public class NotificadorSms {

    public void enviar(String destinatario, String mensaje) {
        System.out.println("[SMS] Para " + destinatario + ": " + mensaje);
    }
}
```

Crea `NotificadorSms`, cambia el campo de `CatalogoService` para usarlo y ejecuta. Después deshaz el cambio.

### Línea a línea

1. `class NotificadorSms`: una clase nueva que envía por SMS, con el mismo método `enviar`.
2. Cambiar el campo y el `new` del catálogo: para usarla hay que editar `CatalogoService`: el servicio cambia aunque su trabajo no ha cambiado.
3. Volver al correo: otra edición del catálogo. Cada cambio de idea toca la misma clase.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>incompatible types: NotificadorEmail cannot be converted to NotificadorSms</code></pre><p>Has cambiado el <code>new</code> pero no el tipo del campo.</p><p><strong>Solución:</strong> Cambia los dos: tipo y <code>new</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Se mezclan <code>[EMAIL]</code> y <code>[SMS]</code></strong><p>Has dejado dos notificadores.</p><p><strong>Solución:</strong> El catálogo usa un único campo <code>notificador</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Ejecutar con `NotificadorSms` en el catálogo

<details markdown="1">
<summary>Ver respuesta</summary>

Dos líneas `[SMS] Para …`

</details>

**2.** Archivos que has tenido que tocar

<details markdown="1">
<summary>Ver respuesta</summary>

Dos: `NotificadorSms` (nuevo) y `CatalogoService` (editado)

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué clase has tenido que editar aunque su trabajo no ha cambiado?

<details markdown="1">
<summary>Ver solución</summary>

`CatalogoService`.

</details>

**B2.** ¿Cuántas líneas de `CatalogoService` cambian?

<details markdown="1">
<summary>Ver solución</summary>

Una: la del campo (tipo y `new`).

</details>

### Estándar

**E1.** Copia la salida con SMS.

<details markdown="1">
<summary>Ver solución</summary>

```text
[SMS] Para ana@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
[SMS] Para leo@pixelplay.es: ¡Ya puedes jugar a Órbita Cero!
Juegos en el catálogo: 1
```

</details>

### Reto (opcional)

Imagina diez servicios que avisan a los jugadores. ¿Cuántas clases tendrías que editar para pasar a SMS?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-1-3-1" data-grupo="spring-01-1-3"><span>He intentado el cambio a SMS.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-3-2" data-grupo="spring-01-1-3"><span>Sé qué clase se edita sin que cambie su trabajo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-3-3" data-grupo="spring-01-1-3"><span>Sé explicar el coste del acoplamiento.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-3-4" data-grupo="spring-01-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-3-5" data-grupo="spring-01-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/' | relative_url }}">01.2 · Interfaces e inyección a mano →</a>
</div>
