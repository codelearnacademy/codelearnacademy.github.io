---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "Propiedades, YAML y `@Value`"
search_title: "Spring · Nivel 03.3.1 · Propiedades, YAML y `@Value`"
search_description: "Las propiedades configuran la aplicación desde fuera del código y @Value('${nombre}') las lleva a un parámetro del constructor."
permalink: /spring/leccion03/03-configuracion-y-perfiles/01-properties-yaml-y-value/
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

# Propiedades, YAML y `@Value`

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.3 · Configuración y perfiles</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Escribir propiedades en `application.properties`.
- Escribir las mismas propiedades en YAML.
- Leer una propiedad con `@Value`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Las <strong>propiedades</strong> configuran la aplicación desde fuera del código y <strong><code>@Value("${nombre}")</code></strong> las lleva a un parámetro del constructor.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de application.properties. En el centro, qué pasa en tres pasos: 1, Escribir: nombre=valor en properties o sangría en YAML; 2, Leer: @Value(&quot;${nombre}&quot;) en el constructor; 3, Valor por defecto: ${nombre:valor} si la propiedad falta. A la derecha, qué comprobar: Última línea del arranque → PIXEL PLAY · entorno desarrollo ·…; Cambia a pixelplay.max-jugadores=6; Quita @Value del parámetro maxJugadores → No arranca. Debajo: la configuración vive en archivos; el código solo la lee." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de application.properties. En el centro, qué pasa en tres pasos: 1, Escribir: nombre=valor en properties o sangría en YAML; 2, Leer: @Value(&quot;${nombre}&quot;) en el constructor; 3, Valor por defecto: ${nombre:valor} si la propiedad falta. A la derecha, qué comprobar: Última línea del arranque → PIXEL PLAY · entorno desarrollo ·…; Cambia a pixelplay.max-jugadores=6; Quita @Value del parámetro maxJugadores → No arranca. Debajo: la configuración vive en archivos; el código solo la lee.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>pixelplay.max-jugadores=4</code>: una propiedad propia: el prefijo <code>pixelplay</code> la distingue de las de Spring.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>nombre=valor</code> en properties o sangría en YAML. <code>@Value("${nombre}")</code> en el constructor. <code>${nombre:valor}</code> si la propiedad falta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Última línea del arranque: <code>PIXEL PLAY · entorno desarrollo · máximo 4 jugadores por partida</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la configuración vive en archivos; el código solo la lee.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/resources/application.properties**

```properties
# Configuración común a todos los perfiles
spring.application.name=juegos
pixelplay.nombre=PIXEL PLAY
pixelplay.max-jugadores=4

# Perfil activo si no se indica otro al arrancar: dev
# Otro perfil: mvn spring-boot:run -Dspring-boot.run.profiles=test
spring.profiles.active=dev
```

**src/main/java/aula/juegos/arranque/BienvenidaRunner.java**

```java
@Component
public class BienvenidaRunner implements CommandLineRunner {
    private final String nombre;
    private final String entorno;
    private final int maxJugadores;

    public BienvenidaRunner(@Value("${pixelplay.nombre}") String nombre,
                            @Value("${pixelplay.entorno:sin perfil}") String entorno,
                            @Value("${pixelplay.max-jugadores}")
                            int maxJugadores) {
        this.nombre = nombre;
        this.entorno = entorno;
        this.maxJugadores = maxJugadores;
    }
```

Completa los TODO 2 y 3 y arranca.

### Línea a línea

1. `pixelplay.max-jugadores=4`: una propiedad propia: el prefijo `pixelplay` la distingue de las de Spring.
2. `@Value("${pixelplay.max-jugadores}")`: Spring busca la propiedad y la convierte al tipo del parámetro (`int`).
3. `${pixelplay.entorno:sin perfil}`: lo que va tras los dos puntos es el valor si la propiedad no existe.
4. `CommandLineRunner`: su método `run` se ejecuta cuando la aplicación ha arrancado.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>Could not resolve placeholder &#x27;pixelplay.max-jugadores&#x27;</code></pre><p>La propiedad no existe o está mal escrita.</p><p><strong>Solución:</strong> Revisa el nombre en <code>application.properties</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>No qualifying bean of type &#x27;int&#x27;</code></pre><p>Falta <code>@Value</code>: Spring busca un bean de tipo <code>int</code>.</p><p><strong>Solución:</strong> Pon <code>@Value("${…}")</code> delante del parámetro.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: En YAML: <code>mapping values are not allowed here</code></strong><p>Falta el espacio después de los dos puntos o la sangría es incorrecta.</p><p><strong>Solución:</strong> Escribe <code>clave: valor</code> con espacios, nunca tabuladores.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Última línea del arranque

<details markdown="1">
<summary>Ver respuesta</summary>

`PIXEL PLAY · entorno desarrollo · máximo 4 jugadores por partida`

</details>

**2.** Cambia a `pixelplay.max-jugadores=6` y arranca

<details markdown="1">
<summary>Ver respuesta</summary>

`… máximo 6 jugadores por partida`

</details>

**3.** Quita `@Value` del parámetro `maxJugadores`

<details markdown="1">
<summary>Ver respuesta</summary>

No arranca: `No qualifying bean of type 'int'`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe en YAML `pixelplay.nombre=PIXEL PLAY` y `pixelplay.max-jugadores=4`.

<details markdown="1">
<summary>Ver solución</summary>

```java
pixelplay:
  nombre: PIXEL PLAY
  max-jugadores: 4
```

</details>

**B2.** ¿Qué valor recibe `entorno` si no hay perfil?

<details markdown="1">
<summary>Ver solución</summary>

`sin perfil`.

</details>

### Estándar

**E1.** ¿Qué imprime la bienvenida si arrancas con `--pixelplay.nombre=PIXELPLAY` y sin perfil?

<details markdown="1">
<summary>Ver solución</summary>

PIXELPLAY · entorno sin perfil · máximo 4 jugadores por partida

</details>

### Reto (opcional)

Agrupa las tres propiedades en un `record` con `@ConfigurationProperties("pixelplay")` (lo verás en la lección A3) y compáralo con `@Value`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-3-1-1" data-grupo="spring-03-3-1"><span>Sé escribir propiedades.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-1-2" data-grupo="spring-03-3-1"><span>Sé escribirlas en YAML.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-1-3" data-grupo="spring-03-3-1"><span>Sé leerlas con <code>@Value</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-1-4" data-grupo="spring-03-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-1-5" data-grupo="spring-03-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/02-perfiles-dev-y-test/' | relative_url }}">03.3.2 · Perfiles dev y test →</a>
</div>
