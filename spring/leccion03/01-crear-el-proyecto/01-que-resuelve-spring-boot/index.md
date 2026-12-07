---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "Qué resuelve Spring Boot"
search_title: "Spring · Nivel 03.1.1 · Qué resuelve Spring Boot"
search_description: "Spring Boot es Spring con valores razonables: crea el contexto, añade beans según lo que encuentra y trae un servidor web dentro."
permalink: /spring/leccion03/01-crear-el-proyecto/01-que-resuelve-spring-boot/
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

# Qué resuelve Spring Boot

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.1 · Crear el proyecto</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué tenías que hacer a mano en la lección 02.
- Nombrar lo que añade Spring Boot.
- Saber qué versiones usa la ruta.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la lección 02 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Spring Boot es Spring con <strong>valores razonables</strong>: crea el contexto, añade beans según lo que encuentra y trae un servidor web dentro.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-1-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Lección 02 frente a lección 03. En el centro, qué pasa en tres pasos: 1, Antes: Creabas el contenedor y elegías cada versión; 2, Ahora: Boot crea el contexto, autoconfigura y arranca Tomcat; 3, Debajo: Sigue siendo Spring: beans e inyección. A la derecha, qué comprobar: ¿Hay que instalar Tomcat? → No: va dentro del JAR; ¿Desaparece el contenedor de la lección 02? → No. Debajo: Spring Boot no sustituye a Spring: lo pone en marcha por ti." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Lección 02 frente a lección 03. En el centro, qué pasa en tres pasos: 1, Antes: Creabas el contenedor y elegías cada versión; 2, Ahora: Boot crea el contexto, autoconfigura y arranca Tomcat; 3, Debajo: Sigue siendo Spring: beans e inyección. A la derecha, qué comprobar: ¿Hay que instalar Tomcat? → No: va dentro del JAR; ¿Desaparece el contenedor de la lección 02? → No. Debajo: Spring Boot no sustituye a Spring: lo pone en marcha por ti.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>SpringApplication.run</code>: sustituye al <code>new AnnotationConfigApplicationContext</code> de la lección 02.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Creabas el contenedor y elegías cada versión. Boot crea el contexto, autoconfigura y arranca Tomcat. Sigue siendo Spring: beans e inyección.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>¿Hay que instalar Tomcat?: no: va dentro del JAR.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Spring Boot no sustituye a Spring: lo pone en marcha por ti.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Lección 02 frente a lección 03**

```text
Lección 02 (Spring Framework)          Lección 03 (Spring Boot)
new AnnotationConfigApplicationContext   SpringApplication.run(...)
@ComponentScan escrito a mano            incluido en @SpringBootApplication
sin servidor web                         Tomcat embebido en el puerto 8080
versiones una a una                      parent 4.1.2 con todas las versiones
configuración en código                  application.properties y perfiles
```

Repasa `AppPixelPlay` de la lección 02 y marca qué líneas desaparecen con Spring Boot.

### Línea a línea

1. `SpringApplication.run`: sustituye al `new AnnotationConfigApplicationContext` de la lección 02.
2. Tomcat embebido: no hay que instalar un servidor: va dentro de la aplicación.
3. Versiones: la ruta usa Spring Boot 4.1 con Java 21.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Pensar que Spring Boot sustituye a Spring</strong><p>Boot usa Spring Framework por debajo.</p><p><strong>Solución:</strong> Los beans, <code>@Service</code> y la inyección siguen igual.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Mezclar versiones de tutoriales antiguos</strong><p>Spring Boot 2 usaba <code>javax.*</code> y otros starters.</p><p><strong>Solución:</strong> Comprueba que el tutorial es de Spring Boot 3 o 4.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** ¿Hay que instalar Tomcat?

<details markdown="1">
<summary>Ver respuesta</summary>

No: va dentro del JAR

</details>

**2.** ¿Desaparece el contenedor de la lección 02?

<details markdown="1">
<summary>Ver respuesta</summary>

No: Boot lo crea por ti

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Nombra tres cosas que Spring Boot hace por ti.

<details markdown="1">
<summary>Ver solución</summary>

Crear el contexto, autoconfigurar beans y arrancar Tomcat.

</details>

**B2.** ¿Qué versión de Spring Boot usa la ruta?

<details markdown="1">
<summary>Ver solución</summary>

La 4.1, con Java 21.

</details>

### Estándar

**E1.** ¿Qué clase de la lección 02 hace el papel de `SpringApplication.run`?

<details markdown="1">
<summary>Ver solución</summary>

`AnnotationConfigApplicationContext`.

</details>

### Reto (opcional)

Busca en https://spring.io/projects/spring-boot qué versiones tienen soporte hoy y anota la fecha de fin de la 4.1.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-1-1-1" data-grupo="spring-03-1-1"><span>Sé qué añade Spring Boot.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-1-2" data-grupo="spring-03-1-1"><span>Sé qué sigue siendo igual que en la lección 02.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-1-3" data-grupo="spring-03-1-1"><span>Sé qué versiones usa la ruta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-1-4" data-grupo="spring-03-1-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-1-1-5" data-grupo="spring-03-1-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-1-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/01-crear-el-proyecto/02-spring-initializr/' | relative_url }}">03.1.2 · Crear el proyecto con Spring Initializr →</a>
</div>
