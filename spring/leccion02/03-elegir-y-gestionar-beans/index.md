---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "02.3 · Elegir y gestionar beans"
search_title: "Spring · 02.3 · Elegir y gestionar beans"
search_description: "Elegir entre varias implementaciones y controlar cuántos objetos crea Spring y cuándo nacen y mueren."
permalink: /spring/leccion02/03-elegir-y-gestionar-beans/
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

# 02.3 · Elegir y gestionar beans

<div class="cla-badges"><span class="cla-badge">Lección 02 · sublección 3 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Elegir entre varias implementaciones y controlar cuántos objetos crea Spring y cuándo nacen y mueren.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/02-contexto-inicio.zip' | relative_url }}">02-contexto-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/01-primary-y-qualifier/' | relative_url }}"><span aria-hidden="true">3.1</span><strong>Varias implementaciones: `@Primary` y `@Qualifier`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/02-ambitos-singleton-y-prototype/' | relative_url }}"><span aria-hidden="true">3.2</span><strong>Ámbitos: singleton y prototype</strong><em>20 min</em></a>
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/03-ciclo-de-vida/' | relative_url }}"><span aria-hidden="true">3.3</span><strong>Ciclo de vida</strong><em>20 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Contexto de avisos completo</strong><em>15 min</em></a>
</div>

En total, unos 80 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Contexto de avisos completo
{: #practica-breve }

Completa el TODO 3 y deja el comprobador en 7 / 7.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-3-practica-1" data-grupo="spring-02-3-practica"><span><code>BoletinService</code> pide el notificador con <code>@Qualifier("sms")</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-practica-2" data-grupo="spring-02-3-practica"><span>El programa muestra el boletín por SMS.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-practica-3" data-grupo="spring-02-3-practica"><span>El comprobador da 7 / 7.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-3-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
mvn test -Dtest=ComprobarContexto
```

Resultado esperado:

```text
=== COMPROBADOR LECCIÓN 02 · Contexto de avisos ===
[ OK ]   El contexto de Spring arranca
[ OK ]   Hay un bean NotificadorEmail (TODO 1)
[ OK ]   Hay un bean CatalogoService (TODO 2)
[ OK ]   El catálogo recibe el notificador por defecto, el de correo
[ OK ]   El boletín recibe el notificador "sms" (TODO 3)
[ OK ]   Existe el bean de suscriptores con dos correos (TODO 4)
[ OK ]   ContadorPartidas es prototype: cada getBean da un objeto nuevo
PRUEBAS SUPERADAS: 7 / 7
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-3-cierre-1" data-grupo="spring-02-3-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-cierre-2" data-grupo="spring-02-3-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-3-cierre-3" data-grupo="spring-02-3-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-3-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/02-declarar-beans/03-inyeccion-por-constructor-con-spring/' | relative_url }}">← 02.2.3 · Inyección por constructor con Spring</a>
  <a href="{{ '/spring/leccion02/03-elegir-y-gestionar-beans/01-primary-y-qualifier/' | relative_url }}">02.3.1 · Varias implementaciones: <code>@Primary</code> y <code>@Qualifier</code> →</a>
</div>
