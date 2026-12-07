---
layout: lesson
route: spring
lesson_id: leccion03
lesson_number: "03"
title: "Perfiles dev y test"
search_title: "Spring · Nivel 03.3.2 · Perfiles dev y test"
search_description: "Un perfil es un archivo application-NOMBRE que se aplica encima del común cuando ese perfil está activo."
permalink: /spring/leccion03/03-configuracion-y-perfiles/02-perfiles-dev-y-test/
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

# Perfiles dev y test

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">03.3 · Configuración y perfiles</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear un archivo por perfil.
- Activar un perfil al arrancar.
- Saber qué valor gana.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Un <strong>perfil</strong> es un archivo <code>application-NOMBRE</code> que se aplica encima del común cuando ese perfil está activo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion03/03-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion03/03-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de application-dev.properties. En el centro, qué pasa en tres pasos: 1, Un archivo por perfil: application-dev.properties, application-test.yml; 2, Activar: spring.profiles.active o -Dspring-boot.run.profiles; 3, Prioridad: El perfil activo pisa al archivo común. A la derecha, qué comprobar: Arranque con el perfil test → The following 1 profile is…; Puerto con el perfil test → Uno distinto en cada arranque (por…; Arranque sin indicar perfil → Perfil dev y puerto 8080. Debajo: el mismo código, otra configuración: solo cambias el perfil." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de application-dev.properties. En el centro, qué pasa en tres pasos: 1, Un archivo por perfil: application-dev.properties, application-test.yml; 2, Activar: spring.profiles.active o -Dspring-boot.run.profiles; 3, Prioridad: El perfil activo pisa al archivo común. A la derecha, qué comprobar: Arranque con el perfil test → The following 1 profile is…; Puerto con el perfil test → Uno distinto en cada arranque (por…; Arranque sin indicar perfil → Perfil dev y puerto 8080. Debajo: el mismo código, otra configuración: solo cambias el perfil.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>spring.profiles.active=dev</code>: en <code>application.properties</code>: el perfil si no se indica otro.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>application-dev.properties</code>, <code>application-test.yml</code>. <code>spring.profiles.active</code> o <code>-Dspring-boot.run.profiles</code>. El perfil activo pisa al archivo común.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Arranque con el perfil test: <code>The following 1 profile is active: "test"</code> y la bienvenida con «entorno pruebas».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el mismo código, otra configuración: solo cambias el perfil.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/resources/application-dev.properties**

```properties
# Perfil dev: tu ordenador mientras programas
pixelplay.entorno=desarrollo
server.port=8080
# Más detalle en el registro para las clases de la aplicación
logging.level.aula.juegos=DEBUG
```

**src/main/resources/application-test.yml**

```yaml
# Perfil test: el mismo tipo de configuración, escrito en YAML
pixelplay:
  entorno: pruebas
server:
  # Puerto 0: Spring elige uno libre, así las pruebas no chocan con la aplicación arrancada
  port: 0
```

Completa el TODO 4 y arranca con el perfil test:

```sh
mvn spring-boot:run -Dspring-boot.run.profiles=test
```

### Línea a línea

1. `spring.profiles.active=dev`: en `application.properties`: el perfil si no se indica otro.
2. `application-dev.properties`: puerto 8080 y más detalle en el registro.
3. `application-test.yml`: entorno «pruebas» y puerto 0: Spring elige uno libre.
4. Prioridad: perfil activo > archivo común > valor por defecto del `@Value`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: El perfil no se aplica</strong><p>El archivo no se llama <code>application-test.yml</code> o no está en <code>src/main/resources</code>.</p><p><strong>Solución:</strong> Revisa el nombre exacto.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Arrancar con <code>-Dspring.profiles.active=test</code> en <code>mvn spring-boot:run</code></strong><p>Esa propiedad va a Maven, no a la aplicación.</p><p><strong>Solución:</strong> Usa <code>-Dspring-boot.run.profiles=test</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Arranque con el perfil test

<details markdown="1">
<summary>Ver respuesta</summary>

`The following 1 profile is active: "test"` y la bienvenida con «entorno pruebas»

</details>

**2.** Puerto con el perfil test

<details markdown="1">
<summary>Ver respuesta</summary>

Uno distinto en cada arranque (por ejemplo `Tomcat started on port 52417`)

</details>

**3.** Arranque sin indicar perfil

<details markdown="1">
<summary>Ver respuesta</summary>

Perfil `dev` y puerto 8080

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué orden arranca con el perfil test?

<details markdown="1">
<summary>Ver solución</summary>

mvn spring-boot:run -Dspring-boot.run.profiles=test

</details>

**B2.** ¿Qué valor de `pixelplay.entorno` hay en dev?

<details markdown="1">
<summary>Ver solución</summary>

`desarrollo`.

</details>

### Estándar

**E1.** Copia la salida del comprobador.

<details markdown="1">
<summary>Ver solución</summary>

```text
=== COMPROBADOR LECCIÓN 03 · Arranque y configuración ===
[ OK ]   JuegosApplication tiene @SpringBootApplication (TODO 1)
[ OK ]   application.properties define pixelplay.max-jugadores=4 (TODO 2)
[ OK ]   El perfil dev usa el puerto 8080
[ OK ]   application-test.yml tiene entorno: pruebas debajo de pixelplay (TODO 4)
[ OK ]   La aplicación arranca con el perfil test
[ OK ]   Con el perfil test, la bienvenida es «PIXEL PLAY · entorno pruebas · máximo 4 jugadores por partida»
[ OK ]   Con el perfil test, Tomcat escucha en un puerto libre elegido por Spring (no el 8080)
PRUEBAS SUPERADAS: 7 / 7
```

</details>

### Reto (opcional)

Arranca el JAR con el perfil test: `java -jar target/juegos-0.0.1.jar --spring.profiles.active=test`. ¿En qué puerto escucha?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-03-3-2-1" data-grupo="spring-03-3-2"><span>Sé crear un perfil.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-2-2" data-grupo="spring-03-3-2"><span>Sé activarlo al arrancar.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-2-3" data-grupo="spring-03-3-2"><span>Sé qué valor gana.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-2-4" data-grupo="spring-03-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-03-3-2-5" data-grupo="spring-03-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-03-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion03/03-configuracion-y-perfiles/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion03/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
