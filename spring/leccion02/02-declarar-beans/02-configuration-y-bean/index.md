---
layout: lesson
route: spring
lesson_id: leccion02
lesson_number: "02"
title: "`@Configuration` y `@Bean`"
search_title: "Spring · Nivel 02.2.2 · `@Configuration` y `@Bean`"
search_description: "Con @Bean creas tú el objeto en un método de una clase @Configuration; sirve para objetos que no son clases tuyas, como una lista."
permalink: /spring/leccion02/02-declarar-beans/02-configuration-y-bean/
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

# `@Configuration` y `@Bean`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">02.2 · Declarar beans</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear un bean a mano con un método `@Bean`.
- Explicar cuándo hace falta `@Bean`.
- Completar el TODO 4.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con <strong><code>@Bean</code></strong> creas tú el objeto en un método de una clase <code>@Configuration</code>; sirve para objetos que no son clases tuyas, como una lista.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion02/02-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion02/02-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ConfiguracionPixelPlay.java. En el centro, qué pasa en tres pasos: 1, Una clase de configuración: @Configuration agrupa definiciones de beans; 2, Un método por bean: Lo que devuelve el método @Bean es el bean; 3, Para lo que no es tuyo: Listas, relojes, clientes de otras librerías: no puedes anotarlos. A la derecha, qué comprobar: Comprobador con el TODO 4 hecho → [ OK ] Existe el bean de…; Primera línea del programa → Catálogo listo con 2 suscriptores. Debajo: @Bean es crear tú el objeto y dárselo al contenedor." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ConfiguracionPixelPlay.java. En el centro, qué pasa en tres pasos: 1, Una clase de configuración: @Configuration agrupa definiciones de beans; 2, Un método por bean: Lo que devuelve el método @Bean es el bean; 3, Para lo que no es tuyo: Listas, relojes, clientes de otras librerías: no puedes anotarlos. A la derecha, qué comprobar: Comprobador con el TODO 4 hecho → [ OK ] Existe el bean de…; Primera línea del programa → Catálogo listo con 2 suscriptores. Debajo: @Bean es crear tú el objeto y dárselo al contenedor.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@Configuration</code>: la clase contiene definiciones de beans.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>@Configuration</code> agrupa definiciones de beans. Lo que devuelve el método <code>@Bean</code> es el bean. Listas, relojes, clientes de otras librerías: no puedes anotarlos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Comprobador con el TODO 4 hecho: <code>[ OK ] Existe el bean de suscriptores con dos correos (TODO 4)</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>@Bean</code> es crear tú el objeto y dárselo al contenedor.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/pixelplay/ConfiguracionPixelPlay.java**

```java
/** Configuración del contenedor: busca componentes en este paquete y crea a mano el bean de suscriptores. */
@Configuration
@ComponentScan
public class ConfiguracionPixelPlay {

    @Bean
    public List<String> suscriptores() {
        return List.of("ana@pixelplay.es", "leo@pixelplay.es");
    }
}
```

Completa el TODO 4 y comprueba.

### Línea a línea

1. `@Configuration`: la clase contiene definiciones de beans.
2. `@Bean public List<String> suscriptores()`: el objeto que devuelve el método es un bean llamado `suscriptores`.
3. ¿Por qué no `@Component`?: no puedes anotar la clase `List`: es de Java. Con `@Bean` creas el objeto tú.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>UnsatisfiedDependencyException</code> al crear <code>CatalogoService</code></strong><p>El constructor pide <code>List&lt;String&gt;</code> y no hay ese bean.</p><p><strong>Solución:</strong> Crea el método <code>@Bean</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: El método <code>@Bean</code> no se ejecuta</strong><p>La clase no tiene <code>@Configuration</code> o no es la que arranca el contexto.</p><p><strong>Solución:</strong> Revisa <code>ConfiguracionPixelPlay</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Comprobador con el TODO 4 hecho

<details markdown="1">
<summary>Ver respuesta</summary>

`[ OK ] Existe el bean de suscriptores con dos correos (TODO 4)`

</details>

**2.** Primera línea del programa

<details markdown="1">
<summary>Ver respuesta</summary>

`Catálogo listo con 2 suscriptores`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el método `@Bean` de suscriptores.

<details markdown="1">
<summary>Ver solución</summary>

```java
@Bean
public List<String> suscriptores() {
    return List.of("ana@pixelplay.es", "leo@pixelplay.es");
}
```

</details>

**B2.** ¿Cómo se llama el bean?

<details markdown="1">
<summary>Ver solución</summary>

`suscriptores`, como el método.

</details>

### Estándar

**E1.** Añade un tercer suscriptor. ¿Qué cambia en la primera línea de la salida?

<details markdown="1">
<summary>Ver solución</summary>

Catálogo listo con 3 suscriptores

</details>

### Reto (opcional)

Crea con `@Bean` un `java.time.Clock` y pídelo en el catálogo para escribir la fecha del lanzamiento.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-02-2-2-1" data-grupo="spring-02-2-2"><span>Sé crear un bean con <code>@Bean</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-2-2" data-grupo="spring-02-2-2"><span>Sé cuándo hace falta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-2-3" data-grupo="spring-02-2-2"><span>He completado el TODO 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-2-4" data-grupo="spring-02-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-02-2-2-5" data-grupo="spring-02-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-02-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion02/02-declarar-beans/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion02/02-declarar-beans/03-inyeccion-por-constructor-con-spring/' | relative_url }}">02.2.3 · Inyección por constructor con Spring →</a>
</div>
