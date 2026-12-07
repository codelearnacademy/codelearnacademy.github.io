---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "La interfaz `Notificador`"
search_title: "Spring · Nivel 01.2.1 · La interfaz `Notificador`"
search_description: "Una interfaz dice qué hace un colaborador (enviar) sin decir cómo; cada notificador concreto la implementa."
permalink: /spring/leccion01/02-interfaces-e-inyeccion-a-mano/01-la-interfaz-notificador/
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

# La interfaz `Notificador`

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.2 · Interfaces e inyección a mano</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir la interfaz `Notificador`.
- Hacer que `NotificadorEmail` la implemente.
- Explicar qué gana el catálogo con la interfaz.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección 01.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Una <strong>interfaz</strong> dice qué hace un colaborador (<code>enviar</code>) sin decir cómo; cada notificador concreto la implementa.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>Usaste interfaces en la <a href="{{ '/java/leccion07/' | relative_url }}">lección 07 de la ruta Java</a>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Notificador.java (nuevo). En el centro, qué pasa en tres pasos: 1, El contrato: Notificador dice: hay un método enviar(destinatario, mensaje); 2, Quien lo cumple: NotificadorEmail implements Notificador y escribe cómo se envía; 3, Muchos pueden cumplirlo: SMS, consola, correo… todos con el mismo método. A la derecha, qué comprobar: Compilar tras crear la interfaz → Compila sin errores; Quitar enviar de NotificadorEmail y compilar → Error. Debajo: la interfaz es el qué; cada clase que la implementa es un cómo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Notificador.java (nuevo). En el centro, qué pasa en tres pasos: 1, El contrato: Notificador dice: hay un método enviar(destinatario, mensaje); 2, Quien lo cumple: NotificadorEmail implements Notificador y escribe cómo se envía; 3, Muchos pueden cumplirlo: SMS, consola, correo… todos con el mismo método. A la derecha, qué comprobar: Compilar tras crear la interfaz → Compila sin errores; Quitar enviar de NotificadorEmail y compilar → Error. Debajo: la interfaz es el qué; cada clase que la implementa es un cómo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>public interface Notificador</code>: el contrato: cualquier notificador tiene <code>enviar(destinatario, mensaje)</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>Notificador</code> dice: hay un método <code>enviar(destinatario, mensaje)</code>. <code>NotificadorEmail implements Notificador</code> y escribe cómo se envía. SMS, consola, correo… todos con el mismo método.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Compilar tras crear la interfaz: compila sin errores; la salida no cambia.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la interfaz es el qué; cada clase que la implementa es un cómo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/Notificador.java (nuevo)**

```java
/** Lo que el catálogo necesita para avisar, sin decir cómo: correo, SMS, consola… */
public interface Notificador {

    void enviar(String destinatario, String mensaje);
}
```

**src/NotificadorEmail.java**

```java
/** Envía los avisos por correo. En este ejercicio solo los muestra en la consola. */
public class NotificadorEmail implements Notificador {

    @Override
    public void enviar(String destinatario, String mensaje) {
        System.out.println("[EMAIL] Para " + destinatario + ": " + mensaje);
    }
}
```

Crea `Notificador.java`, añade `implements Notificador` a `NotificadorEmail` y compila. El programa sigue funcionando igual.

### Línea a línea

1. `public interface Notificador`: el contrato: cualquier notificador tiene `enviar(destinatario, mensaje)`.
2. `implements Notificador`: `NotificadorEmail` se compromete a cumplir ese contrato.
3. `@Override`: el compilador comprueba que el método coincide con el de la interfaz.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>NotificadorEmail is not abstract and does not override abstract method enviar(String,String)</code></pre><p>La firma no coincide con la de la interfaz.</p><p><strong>Solución:</strong> Copia la firma exacta: <code>public void enviar(String destinatario, String mensaje)</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>interface expected here</code></pre><p>Has escrito <code>extends</code> en lugar de <code>implements</code>.</p><p><strong>Solución:</strong> Una clase <strong>implementa</strong> una interfaz.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Compilar tras crear la interfaz

<details markdown="1">
<summary>Ver respuesta</summary>

Compila sin errores; la salida no cambia

</details>

**2.** Quitar `enviar` de `NotificadorEmail` y compilar

<details markdown="1">
<summary>Ver respuesta</summary>

Error: `NotificadorEmail is not abstract and does not override abstract method enviar`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la interfaz `Notificador`.

<details markdown="1">
<summary>Ver solución</summary>

```java
public interface Notificador {
    void enviar(String destinatario, String mensaje);
}
```

</details>

**B2.** ¿Por qué el método de la interfaz no tiene cuerpo?

<details markdown="1">
<summary>Ver solución</summary>

Porque la interfaz solo dice qué se hace; el cómo lo pone cada clase que la implementa.

</details>

### Estándar

**E1.** Haz que `NotificadorSms` también implemente `Notificador`. ¿Qué tiene que cambiar en la clase?

<details markdown="1">
<summary>Ver solución</summary>

Solo añadir `implements Notificador` y `@Override`: el método ya tenía la firma correcta.

</details>

### Reto (opcional)

Crea `NotificadorConsola`, que escribe `>> AVISO para …`. ¿Cuántos notificadores distintos admite ahora el diseño?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-2-1-1" data-grupo="spring-01-2-1"><span>Sé escribir una interfaz.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-1-2" data-grupo="spring-01-2-1"><span>Sé implementarla en una clase.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-1-3" data-grupo="spring-01-2-1"><span>Sé qué gana el catálogo al depender de la interfaz.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-1-4" data-grupo="spring-01-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-1-5" data-grupo="spring-01-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/02-inyeccion-por-constructor/' | relative_url }}">01.2.2 · Inyección por constructor →</a>
</div>
