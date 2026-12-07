---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "02.2 · Declarar beans"
search_title: "Spring · 02.2 · Declarar beans"
search_description: "Decirle a Spring qué clases son beans y cómo crear los que no son clases tuyas."
permalink: /spring/leccion02/02-declarar-beans/
lessons:
  - id: objetivo
    title: "Objetivo"
  - id: niveles
    title: "Niveles"
  - id: practica-breve
    title: "Práctica breve"
  - id: cierre
    title: "Cierre"
---

# 02.2 · Declarar beans

<div class="cla-badges"><span class="cla-badge">Lección 02 · sublección 2 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Decirle a Spring qué clases son beans y cómo crear los que no son clases tuyas.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/02-contexto-inicio.zip' | relative_url }}">02-contexto-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion02/02-declarar-beans/01-component-y-escaneo/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>`@Component` y escaneo</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion02/02-declarar-beans/02-configuration-y-bean/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>`@Configuration` y `@Bean`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion02/02-declarar-beans/03-inyeccion-por-constructor-con-spring/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>Inyección por constructor con Spring</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Contexto de avisos: beans</strong><em>15 min</em></a>
</div>

En total, unos 90 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Contexto de avisos: beans
{: #practica-breve }

Completa los TODO 1, 2 y 4 si no lo hiciste en la 02.1 y ejecuta el comprobador.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-2-practica-1" data-grupo="spring-02-2-practica"><span><code>NotificadorEmail</code> tiene <code>@Component</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-practica-2" data-grupo="spring-02-2-practica"><span><code>CatalogoService</code> tiene <code>@Service</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-practica-3" data-grupo="spring-02-2-practica"><span><code>ConfiguracionPixelPlay</code> tiene el método <code>@Bean</code> de suscriptores.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-practica-4" data-grupo="spring-02-2-practica"><span>El comprobador da al menos 6 / 7 (el TODO 3 es de la 02.3).</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarContexto
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-2-cierre-1" data-grupo="spring-02-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-cierre-2" data-grupo="spring-02-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-cierre-3" data-grupo="spring-02-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/01-spring-con-maven/03-pedir-objetos-al-applicationcontext/' | relative_url }}">← 02.1.3 · Pedir objetos al <code>ApplicationContext</code></a>
  <a href="{{ '/spring/leccion02/02-declarar-beans/01-component-y-escaneo/' | relative_url }}">02.2.1 · <code>@Component</code> y escaneo →</a>
</div>
