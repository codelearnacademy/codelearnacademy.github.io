---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "01.2 · Interfaces e inyección a mano"
search_title: "Spring · 01.2 · Interfaces e inyección a mano"
search_description: "Desacoplar el catálogo: crear la interfaz Notificador, recibir el notificador por el constructor y probarlo con un notificador falso."
permalink: /spring/leccion01/02-interfaces-e-inyeccion-a-mano/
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

# 01.2 · Interfaces e inyección a mano

<div class="cla-badges"><span class="cla-badge">Lección 01 · sublección 2 de 3</span><span class="cla-badge">3 niveles</span><span class="cla-badge">2 sesiónes</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Objetivo
{: #objetivo }

Desacoplar el catálogo: crear la interfaz `Notificador`, recibir el notificador por el constructor y probarlo con un notificador falso.

<div class="cla-note"><strong>Para empezar o reengancharte</strong><p>Si vienes de la sublección anterior, sigue con tu proyecto. Si te la perdiste, descarga <a href="{{ '/assets/proyectos/spring/01-avisos-inicio.zip' | relative_url }}">01-avisos-inicio.zip</a>: trae resuelto todo lo anterior.</p></div>

## Niveles
{: #niveles }

<div class="cla-content-map">
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/01-la-interfaz-notificador/' | relative_url }}"><span aria-hidden="true">2.1</span><strong>La interfaz `Notificador`</strong><em>25 min</em></a>
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/02-inyeccion-por-constructor/' | relative_url }}"><span aria-hidden="true">2.2</span><strong>Inyección por constructor</strong><em>30 min</em></a>
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/03-probar-con-un-notificador-falso/' | relative_url }}"><span aria-hidden="true">2.3</span><strong>Probar con un notificador falso</strong><em>25 min</em></a>
  <a href="#practica-breve"><span aria-hidden="true">→</span><strong>Práctica breve · Avisos de lanzamiento</strong><em>20 min</em></a>
</div>

En total, unos 100 minutos: 2 sesiónes de 55 minutos.

## Práctica breve · Avisos de lanzamiento
{: #practica-breve }

Aplica los tres niveles al proyecto de inicio hasta que el comprobador dé 6 / 6.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-2-practica-1" data-grupo="spring-01-2-practica"><span>He creado <code>Notificador</code> y <code>NotificadorEmail</code> la implementa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-practica-2" data-grupo="spring-01-2-practica"><span><code>CatalogoService</code> recibe el notificador por el constructor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-practica-3" data-grupo="spring-01-2-practica"><span><code>AppPixelPlay</code> crea el <code>NotificadorEmail</code> y se lo pasa al catálogo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-practica-4" data-grupo="spring-01-2-practica"><span>El comprobador da 6 / 6.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-2-practica" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

**Compruébalo:**

```sh
java comprobar/ComprobarInyeccion.java
```

Resultado esperado:

```text
[ OK ]   Existe la interfaz Notificador con el método enviar(String, String)
[ OK ]   NotificadorEmail implementa Notificador
[ OK ]   CatalogoService ya no crea su notificador con new
[ OK ]   El campo del notificador es de tipo Notificador (la interfaz)
[ OK ]   CatalogoService tiene un constructor que recibe un Notificador
[ OK ]   Al lanzar un juego, avisa a los dos suscriptores con su título

PRUEBAS SUPERADAS: 6 / 6
```

## Cierre
{: #cierre }

Antes de pasar a la siguiente sublección:

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-2-cierre-1" data-grupo="spring-01-2-cierre"><span>He completado los 3 niveles y sus ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-cierre-2" data-grupo="spring-01-2-cierre"><span>He terminado la práctica breve y el comprobador (o el cuaderno) está bien.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-cierre-3" data-grupo="spring-01-2-cierre"><span>Sé explicar con mis palabras qué he aprendido en esta sublección.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-2-cierre" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/01-el-problema-del-acoplamiento/03-cambiar-el-correo-por-sms/' | relative_url }}">← 01.1.3 · Cambiar el correo por SMS</a>
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/01-la-interfaz-notificador/' | relative_url }}">01.2.1 · La interfaz <code>Notificador</code> →</a>
</div>
