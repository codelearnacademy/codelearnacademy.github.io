---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "El contenedor de Spring"
search_title: "Spring · Lección 02 · El contenedor de Spring"
search_description: "En la lección 01 conectaste tú los objetos en AppPixelPlay. Ahora se lo pides a Spring: le dices qué clases son componentes y él las crea, las conecta y las cierra. Todo con el mismo catálogo de aviso"
description: "Añadir Spring a un proyecto Maven y entender sus dependencias."
permalink: /spring/leccion02/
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
  <div class="cla-lesson-kicker">Lección 02 · Plataforma PIXEL PLAY · Spring sin Spring Boot</div>
  <h1 id="el-contenedor-de-spring">El contenedor de Spring</h1>
  <p class="cla-lesson-intro">En la lección 01 conectaste tú los objetos en <code>AppPixelPlay</code>. Ahora se lo pides a Spring: le dices qué clases son componentes y él las crea, las conecta y las cierra. Todo con el mismo catálogo de avisos de PIXEL PLAY.</p>
  <div class="cla-lesson-stats">
    <div class="cla-lesson-stat"><strong>7 sesiones</strong><span>de 55 minutos</span></div>
    <div class="cla-lesson-stat"><strong>3 sublecciones</strong><span>9 niveles</span></div>
    <div class="cla-lesson-stat"><strong>1 práctica</strong><span>mvn test -Dtest=ComprobarContexto</span></div>
    <div class="cla-lesson-stat"><strong>40 min</strong><span>misión para casa</span></div>
  </div>
</section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

1. Añadir Spring a un proyecto Maven y entender sus dependencias.
2. Pedir objetos ya montados al `ApplicationContext`.
3. Declarar beans con `@Component`, `@Service`, `@Configuration` y `@Bean`.
4. Elegir entre varias implementaciones con `@Primary` y `@Qualifier`.
5. Distinguir los ámbitos singleton y prototype, y el ciclo de vida de un bean.

<div class="cla-note"><strong>Punto de partida y entregas</strong><p>Necesitas la lección 01 terminada, JDK 21 y Maven. Entregas la práctica guiada <em>Contexto de avisos</em> y la misión para casa <em>Notificador de consola</em>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/mapa.svg' | relative_url }}" alt="Mapa de la lección 02: un camino con 9 niveles en orden, agrupados por colores en 3 sublecciones: 02.1 Spring con Maven, con Qué es Spring y su ecosistema, spring-context y dependencias transitivas, Pedir objetos al ApplicationContext; 02.2 Declarar beans, con @Component y escaneo, @Configuration y @Bean, Inyección por constructor con Spring; 02.3 Elegir y gestionar beans, con Varias implementaciones: @Primary y @Qualifier, Ámbitos: singleton y prototype, Ciclo de vida. Al final, la práctica Contexto de avisos." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Mapa de la lección 02: un camino con 9 niveles en orden, agrupados por colores en 3 sublecciones: 02.1 Spring con Maven, con Qué es Spring y su ecosistema, spring-context y dependencias transitivas, Pedir objetos al ApplicationContext; 02.2 Declarar beans, con @Component y escaneo, @Configuration y @Bean, Inyección por constructor con Spring; 02.3 Elegir y gestionar beans, con Varias implementaciones: @Primary y @Qualifier, Ámbitos: singleton y prototype, Ciclo de vida. Al final, la práctica Contexto de avisos.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Spring entra en el proyecto</strong><p>En la 02.1 añades <code>spring-context</code> con Maven y pides el catálogo al contenedor.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Declarar beans</strong><p>En la 02.2 marcas las clases con <code>@Component</code> y creas beans a mano con <code>@Bean</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Elegir y gestionar</strong><p>En la 02.3 eliges entre varios notificadores y ves cuándo nace y muere cada bean.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> lo que hacías a mano en <code>AppPixelPlay</code> lo hace ahora el contenedor.</p>
</details>

### Hoja de ruta

<p class="cla-plan-intro">Así se reparte la lección en clase, en sesiones de 55 minutos. Si un día no da tiempo, sigue en la siguiente sesión.</p>
<ol class="cla-plan">
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 1</span><strong>Spring con Maven</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion02/01-spring-con-maven/01-que-es-spring-y-su-ecosistema/' | relative_url }}">Nivel 1.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion02/01-spring-con-maven/02-spring-context-y-dependencias-transitivas/' | relative_url }}">Nivel 1.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:45.5%"></span></div><small>20 + 25 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 2</span><strong>Spring con Maven</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion02/01-spring-con-maven/03-pedir-objetos-al-applicationcontext/' | relative_url }}">Nivel 1.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion02/01-spring-con-maven/#practica-breve' | relative_url }}">Práctica 02.1</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 3</span><strong>Declarar beans</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion02/02-declarar-beans/01-component-y-escaneo/' | relative_url }}">Nivel 2.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion02/02-declarar-beans/02-configuration-y-bean/' | relative_url }}">Nivel 2.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:45.5%"></span></div><small>25 + 25 = 50 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 4</span><strong>Declarar beans</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion02/02-declarar-beans/03-inyeccion-por-constructor-con-spring/' | relative_url }}">Nivel 2.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion02/02-declarar-beans/#practica-breve' | relative_url }}">Práctica 02.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:27.3%"></span></div><small>25 + 15 = 40 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 5</span><strong>Elegir y gestionar beans</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/01-primary-y-qualifier/' | relative_url }}">Nivel 3.1</a><a class="cla-plan-chip" href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/02-ambitos-singleton-y-prototype/' | relative_url }}">Nivel 3.2</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:45.5%"></span><span style="--w:36.4%"></span></div><small>25 + 20 = 45 de 55 min</small></li>
  <li class="cla-plan-partida"><span class="cla-plan-num">Sesión 6</span><strong>Elegir y gestionar beans · Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/03-ciclo-de-vida/' | relative_url }}">Nivel 3.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/#practica-breve' | relative_url }}">Práctica 02.3</a><a class="cla-plan-chip" href="{{ '/spring/leccion02/#autoevaluacion' | relative_url }}">Autoevaluación</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span><span style="--w:27.3%"></span><span style="--w:27.3%"></span></div><small>20 + 15 + 15 = 50 de 55 min</small></li>
  <li class="cla-plan-partida cla-plan-partida--final"><span class="cla-plan-num">Sesión 7</span><strong>Cierre de la lección</strong><div class="cla-plan-chips"><a class="cla-plan-chip" href="{{ '/spring/leccion02/#que-debes-recordar' | relative_url }}">Repaso</a></div><div class="cla-plan-tiempo" aria-hidden="true"><span style="--w:36.4%"></span></div><small>20 = 20 de 55 min</small></li>
</ol>

| Nivel de exigencia | Qué incluye |
|---|---|
| **Mínimo para superar** | Todos los niveles, los ejercicios básicos y la práctica breve de cada sublección |
| **Recomendado** | Un ejercicio estándar por nivel y la misión para casa completa |
| **Ampliación** | Los retos de cada nivel y la ampliación opcional del final |

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion02/01-spring-con-maven/' | relative_url }}"><span aria-hidden="true">02.1</span><strong>Spring con Maven</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion02/02-declarar-beans/' | relative_url }}"><span aria-hidden="true">02.2</span><strong>Declarar beans</strong><em>3 niveles · 2 sesiónes</em></a>
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/' | relative_url }}"><span aria-hidden="true">02.3</span><strong>Elegir y gestionar beans</strong><em>3 niveles · 2 sesiónes</em></a>
</div>

## Práctica guiada · Contexto de avisos
{: #practica-guiada }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Obligatoria</span><span class="cla-badge">Repartida en las sublecciones</span><span class="cla-badge">mvn test -Dtest=ComprobarContexto</span></div>

El proyecto de inicio tiene las clases de la lección 01 dentro de un proyecto Maven con Spring, pero le faltan cuatro anotaciones o métodos para que el contenedor pueda montarlo todo. Completa los TODO 1 a 4: el comprobador arranca el contexto y te dice qué bean falta.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/practica.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/practica.svg' | relative_url }}" alt="Esquema de la práctica Contexto de avisos: tu proyecto, 02-contexto-inicio, después comprobador, ComprobarContexto, después la consola, mvn exec:java. Objetivo: PRUEBAS SUPERADAS: 7 / 7." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Esquema de la práctica Contexto de avisos: tu proyecto, 02-contexto-inicio, después comprobador, ComprobarContexto, después la consola, mvn exec:java. Objetivo: PRUEBAS SUPERADAS: 7 / 7.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Tu proyecto</strong><p>Descargas <code>02-contexto-inicio.zip</code> y completas 4 TODO, de uno en uno.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>El comprobador</strong><p><code>ComprobarContexto</code> prueba cada TODO y, si algo falla, te da una pista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Comprobar y repetir</strong><p>Corriges solo lo que indica la pista y vuelves a ejecutar hasta tenerlo todo en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> corrige un TODO, comprueba y repite.</p>
</details>

<div class="cla-lesson-nav"><a href="{{ '/assets/proyectos/spring/02-contexto-inicio.zip' | relative_url }}">Descargar el proyecto (02-contexto-inicio.zip)</a></div>

<div class="cla-note cla-note--warning"><strong>Desarrollo paso a paso</strong><p>Desarrolla los desafios propuestos en el ejercicio.</p></div>

### Qué entregas

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-entrega-1" data-grupo="spring-02-entrega"><span>El proyecto comprimido, sin la carpeta <code>target</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-entrega-2" data-grupo="spring-02-entrega"><span>La salida de <code>mvn test -Dtest=ComprobarContexto</code> con 7 / 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-entrega-3" data-grupo="spring-02-entrega"><span>La salida de <code>mvn compile exec:java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-entrega-4" data-grupo="spring-02-entrega"><span>Tu explicación de qué hace Spring que antes hacía <code>AppPixelPlay</code>.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-entrega" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

## Misión para casa · Notificador de consola
{: #mision-para-casa }

<div class="cla-badges"><span class="cla-badge cla-badge--strong">Entregable</span><span class="cla-badge">40 min en casa</span><span class="cla-badge">Práctica guiada terminada</span></div>

Añade un tercer notificador y decide con anotaciones quién lo usa, sin escribir ningún `new`.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-casa-1" data-grupo="spring-02-casa"><span>He creado <code>NotificadorConsola</code> con <code>@Component("consola")</code>, que escribe <code>&gt;&gt; AVISO para …</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-casa-2" data-grupo="spring-02-casa"><span>He creado <code>RecordatorioService</code>, que lo pide con <code>@Qualifier("consola")</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-casa-3" data-grupo="spring-02-casa"><span>Lo he probado desde <code>AppPixelPlay</code> con <code>contexto.getBean(...)</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-casa-4" data-grupo="spring-02-casa"><span>He explicado por qué <code>CatalogoService</code> sigue usando el correo.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-casa" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Entrega mínima:** `NotificadorConsola` y `RecordatorioService` funcionando.

## Autoevaluación
{: #autoevaluacion }

Responde antes de abrir la respuesta. No hay límite de tiempo.

### 1. ¿Qué es un bean?

- a) Una clase con main
- b) Un objeto que crea y gestiona el contenedor de Spring
- c) Un archivo de configuración

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Spring crea, conecta y cierra los beans.

</details>

### 2. ¿Para qué sirve @ComponentScan?

- a) Para buscar en el paquete las clases marcadas como componentes
- b) Para compilar
- c) Para crear tablas

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: a.** Recorre el paquete y crea un bean de cada clase con @Component, @Service…

</details>

### 3. Hay dos beans Notificador. ¿Qué recibe un constructor que pide Notificador sin más?

- a) Un error siempre
- b) El marcado con @Primary
- c) El primero alfabéticamente

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Sin @Qualifier, Spring usa el @Primary.

</details>

### 4. ¿Qué devuelve getBean dos veces para un bean prototype?

- a) El mismo objeto
- b) Dos objetos distintos
- c) null

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Prototype crea uno nuevo cada vez; singleton, siempre el mismo.

</details>

### 5. ¿Cuándo se ejecuta un método @PreDestroy?

- a) Al crear el bean
- b) Al cerrar el contexto
- c) En cada llamada

<details markdown="1">
<summary>Ver respuesta</summary>

**Respuesta correcta: b.** Spring lo llama al cerrar el contenedor, antes de soltar el bean.

</details>

## Qué debes recordar
{: #que-debes-recordar }

<div class="cla-project-box" markdown="1">

1. El `ApplicationContext` crea, conecta y cierra los beans.
2. `@Component` (y `@Service`) marcan clases; `@ComponentScan` las busca.
3. `@Bean` crea un bean a mano dentro de una clase `@Configuration`.
4. Con varias implementaciones: `@Primary` es la de por defecto y `@Qualifier` pide una por su nombre.
5. Singleton: un objeto para todos; prototype: uno nuevo en cada `getBean`.

</div>

## Palabras clave
{: #palabras-clave }

<div class="cla-glosario">
  <span class="cla-glosario-icono" aria-hidden="true">Aa</span>
  <div>
    <strong>¿Te atasca alguna palabra?</strong>
    <p>El glosario la explica en una frase, con un ejemplo de PIXEL PLAY.</p>
    <div class="cla-glosario-chips"><a href="{{ '/spring/glosario/' | relative_url }}#spring-framework">Spring Framework</a><a href="{{ '/spring/glosario/' | relative_url }}#contenedor">Contenedor</a><a href="{{ '/spring/glosario/' | relative_url }}#applicationcontext">ApplicationContext</a><a href="{{ '/spring/glosario/' | relative_url }}#bean">Bean</a><a href="{{ '/spring/glosario/' | relative_url }}#escaneo-de-componentes">Escaneo de componentes</a><a href="{{ '/spring/glosario/' | relative_url }}#dependencia-transitiva">Dependencia transitiva</a><a href="{{ '/spring/glosario/' | relative_url }}#ambito-de-un-bean">Ámbito de un bean</a><a href="{{ '/spring/glosario/' | relative_url }}#ciclo-de-vida">Ciclo de vida</a></div>
    <a class="cla-glosario-boton" href="{{ '/spring/glosario/' | relative_url }}">Abrir el glosario completo →</a>
  </div>
</div>

<details markdown="1">
<summary>Ampliación opcional: retos para quien termine antes</summary>

1. Cambia `@Primary` a `NotificadorSms` y predice qué cambia en la salida antes de ejecutar.
2. Pide `List<Notificador>` en un servicio nuevo: Spring te dará todos los notificadores. Avisa por todos.
3. Crea un bean con `@Bean(initMethod = "abrir")` y compáralo con `@PostConstruct`.

</details>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/' | relative_url }}">← Lección anterior</a>
  <a href="{{ '/spring/leccion03/' | relative_url }}">Siguiente lección →</a>
</div>
