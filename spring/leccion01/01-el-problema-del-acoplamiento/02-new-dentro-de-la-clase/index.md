---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "`new` dentro de la clase"
search_title: "Spring · Nivel 01.1.2 · `new` dentro de la clase"
search_description: "Cuando una clase crea su colaborador con new, queda acoplada a esa clase concreta."
permalink: /spring/leccion01/01-el-problema-del-acoplamiento/02-new-dentro-de-la-clase/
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

# `new` dentro de la clase

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.1 · El problema del acoplamiento</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Localizar dónde se crea el notificador.
- Explicar qué decide el catálogo que no debería decidir.
- Reconocer el acoplamiento en el código.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 01.1.1 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Cuando una clase crea su colaborador con <code>new</code>, queda <strong>acoplada</strong> a esa clase concreta.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de CatalogoService.java (inicio). En el centro, qué pasa en tres pasos: 1, El catálogo crea: new NotificadorEmail() está dentro de CatalogoService; 2, Y por eso decide: El catálogo elige el correo. Para cambiarlo hay que editarlo; 3, Solo necesitaba enviar: Del notificador solo usa enviar: le bastaría con saber que existe ese método. A la derecha, qué comprobar: ¿Cuántas veces aparece NotificadorEmail en CatalogoService? →…; ¿Qué pasa si borras la clase NotificadorEmail? →…. Debajo: el new dentro de la clase es la señal del acoplamiento." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de CatalogoService.java (inicio). En el centro, qué pasa en tres pasos: 1, El catálogo crea: new NotificadorEmail() está dentro de CatalogoService; 2, Y por eso decide: El catálogo elige el correo. Para cambiarlo hay que editarlo; 3, Solo necesitaba enviar: Del notificador solo usa enviar: le bastaría con saber que existe ese método. A la derecha, qué comprobar: ¿Cuántas veces aparece NotificadorEmail en CatalogoService? →…; ¿Qué pasa si borras la clase NotificadorEmail? →…. Debajo: el new dentro de la clase es la señal del acoplamiento.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>private final NotificadorEmail notificador = new NotificadorEmail();</code>: el catálogo elige el tipo concreto y lo crea él mismo: está acoplado al correo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>new NotificadorEmail()</code> está dentro de <code>CatalogoService</code>. El catálogo elige el correo. Para cambiarlo hay que editarlo. Del notificador solo usa <code>enviar</code>: le bastaría con saber que existe ese método.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Cuántas veces aparece <code>NotificadorEmail</code> en <code>CatalogoService</code>?: dos: en el tipo del campo y en el <code>new</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el <code>new</code> dentro de la clase es la señal del acoplamiento.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/CatalogoService.java (inicio)**

```java
/** Catálogo de PIXEL PLAY: guarda los juegos y avisa a los suscriptores de cada lanzamiento. */
public class CatalogoService {
    private final List<Juego> juegos = new ArrayList<>();
    private final List<String> suscriptores = List.of("ana@pixelplay.es", "leo@pixelplay.es");
    private final NotificadorEmail notificador = new NotificadorEmail();   // el servicio elige y crea su notificador

    public void lanzar(Juego juego) {
        juegos.add(juego);
        for (String suscriptor : suscriptores) {
            notificador.enviar(suscriptor, "¡Ya puedes jugar a " + juego.getTitulo() + "!");
        }
    }

    public int totalJuegos() {
        return juegos.size();
    }
}
```

Abre `CatalogoService.java` y busca todas las apariciones de `NotificadorEmail`.

### Línea a línea

1. `private final NotificadorEmail notificador = new NotificadorEmail();`: el catálogo elige el tipo concreto y lo crea él mismo: está acoplado al correo.
2. `notificador.enviar(...)`: para enviar solo necesita un método `enviar`: no le importa cómo se envía.
3. `List.of(...)` de suscriptores: los suscriptores están escritos dentro de la clase: otro detalle que quizá debería llegar de fuera.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Crees que el problema es el método <code>enviar</code></strong><p><code>enviar</code> está bien: el problema es quién crea el objeto.</p><p><strong>Solución:</strong> Fíjate en la línea del <code>new</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Mueves el <code>new</code> al constructor y crees que ya está</strong><p>Sigue siendo la clase quien decide y crea.</p><p><strong>Solución:</strong> El objeto tiene que llegar <strong>desde fuera</strong>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Cuántas veces aparece `NotificadorEmail` en `CatalogoService`?

<details markdown="1">
<summary>Ver respuesta</summary>

Dos: en el tipo del campo y en el `new`

</details>

**2.** ¿Qué pasa si borras la clase `NotificadorEmail`?

<details markdown="1">
<summary>Ver respuesta</summary>

`CatalogoService` deja de compilar

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Copia la línea que acopla el catálogo al correo.

<details markdown="1">
<summary>Ver solución</summary>

```java
private final NotificadorEmail notificador = new NotificadorEmail();
```

</details>

**B2.** ¿Qué método del notificador usa de verdad el catálogo?

<details markdown="1">
<summary>Ver solución</summary>

Solo `enviar(destinatario, mensaje)`.

</details>

### Estándar

**E1.** Escribe qué dos cosas decide `CatalogoService` sobre el notificador.

<details markdown="1">
<summary>Ver solución</summary>

Qué clase concreta usar (`NotificadorEmail`) y cuándo crearla (al crear el catálogo).

</details>

### Reto (opcional)

Busca en otro proyecto tuyo de la ruta Java una clase que cree a sus colaboradores con `new`. ¿Te ha causado problemas?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-1-2-1" data-grupo="spring-01-1-2"><span>Sé localizar el <code>new</code> que acopla.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-2-2" data-grupo="spring-01-1-2"><span>Sé qué decide la clase que no debería decidir.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-2-3" data-grupo="spring-01-1-2"><span>Sé qué método necesita de verdad del colaborador.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-2-4" data-grupo="spring-01-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-1-2-5" data-grupo="spring-01-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/03-cambiar-el-correo-por-sms/' | relative_url }}">01.1.3 · Cambiar el correo por SMS →</a>
</div>
