---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Métricas con Micrometer"
search_title: "Spring · Nivel A3.2.3 · Métricas con Micrometer"
search_description: "Micrometer mide la aplicación: Spring ya cuenta las peticiones (http.server.requests) y tú añades un Gauge con el número de juegos."
permalink: /spring/leccionA3/02-observar/03-metricas-con-micrometer/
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

# Métricas con Micrometer

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.2 · Observar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Consultar una métrica de Spring.
- Registrar una métrica propia.
- Completar el TODO 4.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong>Micrometer</strong> mide la aplicación: Spring ya cuenta las peticiones (<code>http.server.requests</code>) y tú añades un <strong>Gauge</strong> con el número de juegos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de MetricasConfig.java. En el centro, qué pasa en tres pasos: 1, Medir: Micrometer registra valores; 2, Gauge: El valor actual: juegos en el catálogo; 3, Consultar: /actuator/metrics/…. A la derecha, qué comprobar: pixelplay.juegos al arrancar con memoria → 3.0; Después de crear uno → 4.0; Comprobador completo → === COMPROBADOR LECCIÓN A3 ·…. Debajo: lo que no se mide no se puede vigilar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de MetricasConfig.java. En el centro, qué pasa en tres pasos: 1, Medir: Micrometer registra valores; 2, Gauge: El valor actual: juegos en el catálogo; 3, Consultar: /actuator/metrics/…. A la derecha, qué comprobar: pixelplay.juegos al arrancar con memoria → 3.0; Después de crear uno → 4.0; Comprobador completo → === COMPROBADOR LECCIÓN A3 ·…. Debajo: lo que no se mide no se puede vigilar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>MeterBinder</code>: Spring lo llama al arrancar para registrar tus métricas.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Micrometer registra valores. El valor actual: juegos en el catálogo. <code>/actuator/metrics/…</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>pixelplay.juegos</code> al arrancar con memoria: <code>3.0</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> lo que no se mide no se puede vigilar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/config/MetricasConfig.java**

```java
@Configuration
public class MetricasConfig {

    @Bean
    public MeterBinder metricaJuegos(IJuegoRepository repositorio) {
        return registro -> Gauge.builder("pixelplay.juegos", repositorio, r -> r.findAll().size())
                .description("Juegos que hay en el catálogo")
                .register(registro);
    }
}
```

**Respuesta**

```text
$ curl -u admin:admin123 http://localhost:8080/actuator/metrics/pixelplay.juegos
{"name":"pixelplay.juegos","description":"Juegos que hay en el catálogo",
 "measurements":[{"statistic":"VALUE","value":3.0}],"availableTags":[]}
```

Completa el TODO 4, crea un juego y consulta:

```sh
curl -u admin:admin123 http://localhost:8080/actuator/metrics/pixelplay.juegos
curl -u admin:admin123 "http://localhost:8080/actuator/metrics/http.server.requests?tag=status:404"
```

### Línea a línea

1. `MeterBinder`: Spring lo llama al arrancar para registrar tus métricas.
2. `Gauge`: un valor que sube y baja: se calcula cada vez que se consulta.
3. `http.server.requests`: peticiones por ruta y código, sin escribir nada.
4. Con etiquetas: `?tag=status:404` filtra por código.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: La métrica no aparece</strong><p>El <code>MeterBinder</code> no es un <code>@Bean</code> o no se ha publicado <code>metrics</code>.</p><p><strong>Solución:</strong> Revisa el TODO 3 y el 4.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar un Counter para el número de juegos</strong><p>Un Counter solo sube; al borrar, mentiría.</p><p><strong>Solución:</strong> Para un valor actual, Gauge.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `pixelplay.juegos` al arrancar con memoria

<details markdown="1">
<summary>Ver respuesta</summary>

`3.0`

</details>

**2.** Después de crear uno

<details markdown="1">
<summary>Ver respuesta</summary>

`4.0`

</details>

**3.** Comprobador completo

<details markdown="1">
<summary>Ver respuesta</summary>

=== COMPROBADOR LECCIÓN A3 · Configuración, observación y despliegue ===
[ OK ]   Las claves están en el record UsuariosProperties (TODO 1)
[ OK ]   La clave de admin sale de la variable PIXELPLAY_ADMIN_CLAVE (TODO 2)
[ OK ]   /actuator/health responde UP sin credenciales
[ OK ]   /actuator/metrics pide el rol ADMIN
[ OK ]   La métrica pixelplay.juegos vale 3 con el perfil memoria (TODO 3 y 4)
[ OK ]   El Dockerfile tiene una etapa final con el JRE 21 y un usuario sin privilegios (TODO 5)
[ OK ]   compose.yaml espera a que PostgreSQL esté listo (TODO 6)
[ OK ]   El flujo de CI ejecuta las pruebas (TODO 7)
PRUEBAS SUPERADAS: 8 / 8

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el Gauge del TODO 4.

<details markdown="1">
<summary>Ver solución</summary>

```java
return registro -> Gauge.builder("pixelplay.juegos", repositorio, r -> r.findAll().size())
        .description("Juegos que hay en el catálogo")
        .register(registro);
```

</details>

**B2.** ¿Qué métrica cuenta las peticiones?

<details markdown="1">
<summary>Ver solución</summary>

`http.server.requests`.

</details>

### Estándar

**E1.** ¿Cuánto vale la métrica tras crear dos juegos y borrar uno con memoria?

<details markdown="1">
<summary>Ver solución</summary>

4.0.

</details>

### Reto (opcional)

Añade un Counter `pixelplay.juegos.creados` que sume 1 en cada creación y compáralo con el Gauge tras borrar.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-2-3-1" data-grupo="spring-A3-2-3"><span>Sé consultar una métrica.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-3-2" data-grupo="spring-A3-2-3"><span>Sé registrar un Gauge.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-3-3" data-grupo="spring-A3-2-3"><span>He completado el TODO 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-3-4" data-grupo="spring-A3-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-2-3-5" data-grupo="spring-A3-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/02-observar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/03-contenedores/' | relative_url }}">A3.3 · Contenedores →</a>
</div>
