---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "Del acoplamiento a la inyección"
search_title: "Spring · Lección 01 · Del acoplamiento a la inyección"
search_description: "PIXEL PLAY avisa a sus jugadores cada vez que sale un juego. Hoy el catálogo crea su propio notificador de correo y cambiar a SMS obliga a tocarlo. En esta lección lo arreglas con una interfaz y un co"
description: "Reconocer el acoplamiento: una clase que crea con new a sus colaboradores."
permalink: /spring/leccion01/
lessons:
  - id: que-vas-a-conseguir
    title: "Qué vas a conseguir"
  - id: mapa-visual
    title: "Mapa visual"
  - id: sublecciones
    title: "Sublecciones"
  - id: practica-guiada
    title: "Práctica guiada"
  - id: mision-para-casa
    title: "Misión para casa"
  - id: autoevaluacion
    title: "Autoevaluación"
  - id: que-debes-recordar
    title: "Qué debes recordar"
  - id: palabras-clave
    title: "Palabras clave"
---

<section class="cla-lesson-overview" markdown="0">
  <div class="cla-lesson-kicker">Lección 01 · Plataforma PIXEL PLAY · sin Spring todavía</div>
  <h1 id="del-acoplamiento-a-la-inyeccion">Del acoplamiento a la inyección</h1>
  <p class="cla-lesson-intro">PIXEL PLAY avisa a sus jugadores cada vez que sale un juego. Hoy el catálogo crea su propio notificador de correo y cambiar a SMS obliga a tocarlo. En esta lección lo arreglas con una interfaz y un constructor, en Java puro: así entenderás qué hace Spring por ti a partir de la lección 02.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>6 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>8 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>java comprobar/ComprobarInyeccion.java</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Reconocer el acoplamiento: una clase que crea con `new` a sus colaboradores.
2. Definir una interfaz que describe qué hace un colaborador sin decir cómo.
3. Pasar los colaboradores por el constructor (inyección de dependencias hecha a mano).
4. Probar una clase con un colaborador falso que guarda lo que recibe.
5. Distinguir inversión de control (IoC), inyección de dependencias (DI) y el principio DIP.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas JDK 21 y saber escribir clases, interfaces y constructores (ruta Java, lecciones 04 y 07). Entregas la práctica guiada <em>Avisos de lanzamiento</em> y la misión para casa <em>Avisos por SMS</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/mapa.svg' | relative_url }}" alt="Mapa de la lección 01: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 01.1 El problema del acoplamiento, con Una aplicación que crece, new dentro de la clase, Cambiar el correo por SMS; 01.2 Interfaces e inyección a mano, con La interfaz Notificador, Inyección por constructor, Probar con un notificador falso; 01.3 IoC, DI y DIP, con Quién crea los objetos, Tres ideas distintas. Al final, la práctica Avisos de lanzamiento." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 01: un camino con 8 niveles en orden, agrupados por colores en 3 sublecciones: 01.1 El problema del acoplamiento, con Una aplicación que crece, new dentro de la clase, Cambiar el correo por SMS; 01.2 Interfaces e inyección a mano, con La interfaz Notificador, Inyección por constructor, Probar con un notificador falso; 01.3 IoC, DI y DIP, con Quién crea los objetos, Tres ideas distintas. Al final, la práctica Avisos de lanzamiento.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Ver el problema</strong><p>En la 01.1 descubres por qué crear los colaboradores con <code>new</code> hace difícil cambiar el programa.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Arreglarlo a mano</strong><p>En la 01.2 creas la interfaz <code>Notificador</code> y pasas el notificador por el constructor.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Ponerle nombre</strong><p>En la 01.3 distingues IoC, DI y DIP, las tres ideas sobre las que se apoya Spring.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> primero el problema, después la solución a mano y al final los nombres.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>El problema del acoplamiento</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/01-una-aplicacion-que-crece/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/02-new-dentro-de-la-clase/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>El problema del acoplamiento</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/03-cambiar-el-correo-por-sms/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/#practica-breve' | relative_url }}">Práctica 01.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:18.2%"></span></div><small>25 + 10 = 35 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Interfaces e inyección a mano</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/01-la-interfaz-notificador/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/02-inyeccion-por-constructor/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:54.5%"></span></div><small>25 + 30 = 55 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Interfaces e inyección a mano</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/03-probar-con-un-notificador-falso/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/#practica-breve' | relative_url }}">Práctica 01.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>IoC, DI y DIP</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion01/03-ioc-di-y-dip/01-quien-crea-los-objetos/' | relative_url }}">Nivel 3.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion01/03-ioc-di-y-dip/02-tres-ideas-distintas/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 6</span><strong>IoC, DI y DIP · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion01/03-ioc-di-y-dip/#practica-breve' | relative_url }}">Práctica 01.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion01/#autoevaluacion' | relative_url }}">Autoevaluación</a><a class="cla-plan-chip" href="{{ '/spring/leccion01/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:27.3%"></span><span style="--w:27.3%"></span><span style="--w:36.4%"></span></div><small>15 + 15 + 20 = 50 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/' | relative_url }}"><span aria-hidden="true">01.1</span><strong>El problema del acoplamiento</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/' | relative_url }}"><span aria-hidden="true">01.2</span><strong>Interfaces e inyección a mano</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion01/03-ioc-di-y-dip/' | relative_url }}"><span aria-hidden="true">01.3</span><strong>IoC, DI y DIP</strong><em>2 niveles · 2 sesiónes</em></a>
</div>

## Práctica guiada · Avisos de lanzamiento
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">java comprobar/ComprobarInyeccion.java</span></div>

El proyecto de inicio funciona, pero `CatalogoService` crea su propio `NotificadorEmail`. Tu trabajo es desacoplarlo: crear la interfaz `Notificador`, hacer que `NotificadorEmail` la implemente y recibir el notificador por el constructor. El comprobador compila tu código y te dice qué falta.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/practica.svg' | relative_url }}" alt="Esquema de la práctica Avisos de lanzamiento: tu proyecto, 01-avisos-inicio, después comprobador, ComprobarInyeccion, después los avisos, consola. Objetivo: PRUEBAS SUPERADAS: 6 / 6." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Avisos de lanzamiento: tu proyecto, 01-avisos-inicio, después comprobador, ComprobarInyeccion, después los avisos, consola. Objetivo: PRUEBAS SUPERADAS: 6 / 6.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>01-avisos-inicio.zip</code> y completas las clases, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarInyeccion</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/01-avisos-inicio.zip' | relative_url }}">Descargar el proyecto (01-avisos-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-entrega-1" data-grupo="spring-01-entrega"><span>El proyecto comprimido, sin la carpeta <code>out</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-entrega-2" data-grupo="spring-01-entrega"><span>La salida de <code>java comprobar/ComprobarInyeccion.java</code> con 6 / 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-entrega-3" data-grupo="spring-01-entrega"><span>Tu cuaderno con las predicciones de los niveles 01.1.3 y 01.2.2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-entrega-4" data-grupo="spring-01-entrega"><span>Tu explicación de por qué ahora cambiar a SMS no obliga a tocar <code>CatalogoService</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Avisos por SMS
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">40 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

La plataforma quiere enviar los avisos por SMS. Demuestra que tu diseño lo permite sin tocar `CatalogoService`.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-casa-1" data-grupo="spring-01-casa"><span>He creado <code>NotificadorSms</code>, que implementa <code>Notificador</code> y escribe <code>[SMS] Para …</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-casa-2" data-grupo="spring-01-casa"><span>He cambiado solo <code>AppPixelPlay</code> para usarlo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-casa-3" data-grupo="spring-01-casa"><span>He comprobado que la salida empieza por <code>[SMS]</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-casa-4" data-grupo="spring-01-casa"><span>He explicado en dos frases qué archivo no he tenido que tocar y por qué.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** `NotificadorSms` funcionando y la explicación.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué indica que una clase está acoplada a su colaborador?

- a) Que tiene un constructor
- b) Que crea su colaborador concreto con new dentro de la clase
- c) Que usa una lista

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Si la clase decide y crea la implementación concreta, cambiarla obliga a editar la clase.

</details>

### 2. ¿Qué gana CatalogoService al recibir un Notificador por el constructor?

- a) Ser más rápido
- b) Poder trabajar con cualquier notificador sin cambiar su código
- c) Nada: es lo mismo

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** La clase depende de la interfaz; quien la crea decide qué implementación le pasa.

</details>

### 3. ¿Para qué sirve NotificadorDePrueba?

- a) Para enviar correos de verdad
- b) Para probar el catálogo sin enviar nada y ver qué mensajes recibió
- c) Para sustituir a Juego

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Es un colaborador falso: guarda los mensajes en una lista para comprobarlos.

</details>

### 4. En `new CatalogoService(new NotificadorEmail())`, ¿quién decide qué notificador se usa?

- a) CatalogoService
- b) El código que crea el catálogo
- c) NotificadorEmail

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Esa decisión ha salido de la clase: es la inversión de control.

</details>

### 5. ¿Cuál de estas frases describe el principio DIP?

- a) Las clases de alto nivel dependen de abstracciones, no de clases concretas
- b) Los objetos se crean siempre con new
- c) Cada clase debe tener un main

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** CatalogoService (alto nivel) depende de Notificador (abstracción), no de NotificadorEmail.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. Crear los colaboradores con `new` dentro de una clase la ata a una implementación concreta.
2. Una interfaz describe qué hace un colaborador; las clases que la implementan deciden cómo.
3. Inyección por constructor: la clase declara lo que necesita y lo recibe desde fuera.
4. Un colaborador falso permite probar una clase sin efectos reales.
5. IoC es quién crea los objetos, DI es cómo llegan y DIP es de qué dependen.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#acoplamiento">Acoplamiento</a><a href="{{ '/spring/glosario/' | relative_url }}#colaborador">Colaborador</a><a href="{{ '/spring/glosario/' | relative_url }}#interfaz-java">Interfaz</a><a href="{{ '/spring/glosario/' | relative_url }}#inyeccion-de-dependencias">Inyección de dependencias</a><a href="{{ '/spring/glosario/' | relative_url }}#inversion-de-control">Inversión de control</a><a href="{{ '/spring/glosario/' | relative_url }}#dip">Principio de inversión de dependencias</a><a href="{{ '/spring/glosario/' | relative_url }}#doble-de-prueba">Doble de prueba</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Añade `NotificadorConsola`, que escribe los avisos con colores ANSI, y úsalo sin tocar el catálogo.
2. Crea `NotificadorMultiple`, que recibe una lista de notificadores y avisa por todos (patrón Composite).
3. Haz que la lista de suscriptores también llegue por el constructor. ¿Qué ganas al probar?

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/' | relative_url }}">← Ruta Spring</a>
  <a href="{{ '/spring/leccion02/' | relative_url }}">Siguiente lección →</a>
</div>
