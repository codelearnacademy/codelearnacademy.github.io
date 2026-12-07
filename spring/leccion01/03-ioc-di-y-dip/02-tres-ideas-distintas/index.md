---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "Tres ideas distintas"
search_title: "Spring · Nivel 01.3.2 · Tres ideas distintas"
search_description: "IoC es quién crea, DI es cómo llega el colaborador y DIP es de qué depende la clase."
permalink: /spring/leccion01/03-ioc-di-y-dip/02-tres-ideas-distintas/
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

# Tres ideas distintas

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.3 · IoC, DI y DIP</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir IoC, DI y DIP.
- Reconocer cada idea en fragmentos de código.
- Explicar cómo se combinan en PIXEL PLAY.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 01.3.1 terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>IoC</strong> es quién crea, <strong>DI</strong> es cómo llega el colaborador y <strong>DIP</strong> es de qué depende la clase.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Las tres ideas en el catálogo. En el centro, qué pasa en tres pasos: 1, IoC: quién: Quién crea y conecta los objetos; 2, DI: cómo: Cómo llega el colaborador: por el constructor; 3, DIP: de qué: De qué depende la clase: de una interfaz. A la derecha, qué comprobar: private final Notificador notificador; → DIP; public CatalogoService(Notificador notificador) → DI; new CatalogoService(new NotificadorEmail()) → IoC. Debajo: tres preguntas distintas que en PIXEL PLAY se responden a la vez." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Las tres ideas en el catálogo. En el centro, qué pasa en tres pasos: 1, IoC: quién: Quién crea y conecta los objetos; 2, DI: cómo: Cómo llega el colaborador: por el constructor; 3, DIP: de qué: De qué depende la clase: de una interfaz. A la derecha, qué comprobar: private final Notificador notificador; → DIP; public CatalogoService(Notificador notificador) → DI; new CatalogoService(new NotificadorEmail()) → IoC. Debajo: tres preguntas distintas que en PIXEL PLAY se responden a la vez.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>IoC (inversión de control): quién crea y conecta los objetos: ya no la propia clase.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Quién crea y conecta los objetos. Cómo llega el colaborador: por el constructor. De qué depende la clase: de una interfaz.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>private final Notificador notificador;</code>: DIP.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> tres preguntas distintas que en PIXEL PLAY se responden a la vez.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Las tres ideas en el catálogo**

```java
// DIP: CatalogoService depende de la abstracción, no de la clase concreta
private final Notificador notificador;

// DI: el colaborador llega por el constructor
public CatalogoService(Notificador notificador) {
    this.notificador = notificador;
}

// IoC: otro (AppPixelPlay y, después, Spring) crea y conecta
new CatalogoService(new NotificadorEmail());
```

Haz la práctica breve: clasifica los seis fragmentos de «Más detalle» y compara.

### Línea a línea

1. IoC (inversión de control): quién crea y conecta los objetos: ya no la propia clase.
2. DI (inyección de dependencias): cómo llega el colaborador: por el constructor (o un setter).
3. DIP (inversión de dependencias): de qué depende la clase: de una interfaz, no de una clase concreta.

<details markdown="1">
<summary>Más detalle</summary>

| Fragmento | Idea | Por qué |
|---|---|---|
| `private final Notificador notificador;` | DIP | Depende de la interfaz |
| `public CatalogoService(Notificador n)` | DI | El colaborador llega por el constructor |
| `new CatalogoService(new NotificadorEmail())` en `AppPixelPlay` | IoC | Otro crea y conecta |
| `class NotificadorSms implements Notificador` | DIP | Una implementación más de la abstracción |
| Spring crea el catálogo por ti (lección 02) | IoC | El contenedor tiene el control |
| `setNotificador(Notificador n)` | DI | Inyección por setter |

</details>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Llamar DI a cualquier uso de interfaces</strong><p>Usar interfaces es DIP; DI es cómo llega el objeto.</p><p><strong>Solución:</strong> Pregúntate: ¿llega desde fuera?</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Creer que hay que elegir una de las tres</strong><p>Se combinan: Spring aplica las tres a la vez.</p><p><strong>Solución:</strong> Busca las tres en tu solución.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `private final Notificador notificador;`

<details markdown="1">
<summary>Ver respuesta</summary>

DIP

</details>

**2.** `public CatalogoService(Notificador notificador)`

<details markdown="1">
<summary>Ver respuesta</summary>

DI

</details>

**3.** `new CatalogoService(new NotificadorEmail())`

<details markdown="1">
<summary>Ver respuesta</summary>

IoC

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué idea responde a «¿de qué depende la clase?»?

<details markdown="1">
<summary>Ver solución</summary>

DIP.

</details>

**B2.** ¿Qué idea responde a «¿cómo llega el colaborador?»?

<details markdown="1">
<summary>Ver solución</summary>

DI.

</details>

### Estándar

**E1.** Clasifica: `catalogo.setNotificador(new NotificadorSms());`

<details markdown="1">
<summary>Ver solución</summary>

DI (inyección por setter). Si quien lo hace no es el catálogo, también hay IoC.

</details>

### Reto (opcional)

Escribe un ejemplo de clase que aplica DI pero no DIP (pista: el parámetro del constructor es una clase concreta).

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-3-2-1" data-grupo="spring-01-3-2"><span>Sé distinguir IoC, DI y DIP.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-2-2" data-grupo="spring-01-3-2"><span>Sé reconocerlas en el código.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-2-3" data-grupo="spring-01-3-2"><span>Sé explicar cómo se combinan.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-2-4" data-grupo="spring-01-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-3-2-5" data-grupo="spring-01-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/03-ioc-di-y-dip/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
