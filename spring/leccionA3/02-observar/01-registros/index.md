---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Registros con SLF4J"
search_title: "Spring · Nivel A3.2.1 · Registros con SLF4J"
search_description: "Con SLF4J el código escribe registros con un nivel (DEBUG, INFO, WARN, ERROR); la configuración decide cuáles se muestran."
permalink: /spring/leccionA3/02-observar/01-registros/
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

# Registros con SLF4J

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.2 · Observar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir una línea de registro.
- Elegir el nivel adecuado.
- Cambiar el nivel desde la configuración.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección A3.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Con <strong>SLF4J</strong> el código escribe registros con un <strong>nivel</strong> (<code>DEBUG</code>, <code>INFO</code>, <code>WARN</code>, <code>ERROR</code>); la configuración decide cuáles se muestran.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Escribir: log.info(&quot;…{}&quot;, valor); 2, Nivel: DEBUG, INFO, WARN, ERROR; 3, Filtrar: logging.level.*. A la derecha, qué comprobar: Crear un juego con INFO → Juego creado; Con WARN → No aparece la línea. Debajo: la API cuenta lo que hace; tú decides cuánto escuchas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoServicio.java. En el centro, qué pasa en tres pasos: 1, Escribir: log.info(&quot;…{}&quot;, valor); 2, Nivel: DEBUG, INFO, WARN, ERROR; 3, Filtrar: logging.level.*. A la derecha, qué comprobar: Crear un juego con INFO → Juego creado; Con WARN → No aparece la línea. Debajo: la API cuenta lo que hace; tú decides cuánto escuchas.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>LoggerFactory.getLogger(JuegoServicio.class)</code>: un registrador por clase: el nombre aparece en cada línea.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>log.info("…{}", valor)</code>. DEBUG, INFO, WARN, ERROR. <code>logging.level.*</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Crear un juego con INFO: <code>Juego creado: id=4 título=Torre de Cristal</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la API cuenta lo que hace; tú decides cuánto escuchas.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
public class JuegoServicio {
private static final Logger log = LoggerFactory.getLogger(JuegoServicio.class);
private final IJuegoRepository repositorio;
```

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
public Juego crear(Juego nuevo) {
    if (existeTitulo(nuevo.getTitulo(), null)) {
        throw new ConflictoException("Ya existe un juego con el título «" + nuevo.getTitulo() + "».");
    }
    Juego creado = repositorio.create(nuevo);
    log.info("Juego creado: id={} título={}", creado.getId(), creado.getTitulo());
    return creado;
}
```

**Registro**

```text
INFO  aula.juegos.servicio.JuegoServicio : Juego creado: id=4 título=Torre de Cristal
WARN  o.s.w.s.m.s.DefaultHandlerExceptionResolver : Resolved [HttpMediaTypeNotSupportedException…]
ERROR aula.juegos.error.ErroresRest : Fallo del almacenamiento
```

Crea un juego y busca la línea en la consola. Después arranca con `--logging.level.aula.juegos=WARN` y repite.

### Línea a línea

1. `LoggerFactory.getLogger(JuegoServicio.class)`: un registrador por clase: el nombre aparece en cada línea.
2. `{}`: hueco para un valor: no concatenes.
3. `logging.level.aula.juegos=INFO`: muestra INFO y superiores para las clases de la aplicación.
4. Nunca claves: un registro no debe contener secretos ni datos personales.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>System.out.println</code></strong><p>No tiene nivel ni se puede apagar.</p><p><strong>Solución:</strong> Usa SLF4J.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Registrar el cuerpo con la clave del usuario</strong><p>La clave queda en los archivos de registro.</p><p><strong>Solución:</strong> Registra solo lo necesario.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Crear un juego con INFO

<details markdown="1">
<summary>Ver respuesta</summary>

`Juego creado: id=4 título=Torre de Cristal`

</details>

**2.** Con WARN

<details markdown="1">
<summary>Ver respuesta</summary>

No aparece la línea

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué nivel usarías para «Juego creado»?

<details markdown="1">
<summary>Ver solución</summary>

INFO.

</details>

**B2.** ¿Y para un fallo del almacenamiento?

<details markdown="1">
<summary>Ver solución</summary>

ERROR.

</details>

### Estándar

**E1.** Escribe la línea de registro de un borrado.

<details markdown="1">
<summary>Ver solución</summary>

log.info("Juego borrado: id={}", id);

</details>

### Reto (opcional)

Activa el formato estructurado `logging.structured.format.console=ecs` y compara la salida.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-2-1-1" data-grupo="spring-A3-2-1"><span>Sé escribir un registro.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-1-2" data-grupo="spring-A3-2-1"><span>Sé elegir el nivel.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-1-3" data-grupo="spring-A3-2-1"><span>Sé cambiarlo desde la configuración.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-1-4" data-grupo="spring-A3-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-1-5" data-grupo="spring-A3-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/02-observar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/02-observar/02-actuator-y-health/' | relative_url }}">A3.2.2 · Actuator y <code>/actuator/health</code> →</a>
</div>
