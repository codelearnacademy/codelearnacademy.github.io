---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Dockerfile en dos etapas"
search_title: "Spring · Nivel A3.3.1 · Dockerfile en dos etapas"
search_description: "La primera etapa compila con Maven y el JDK; la segunda solo lleva el JRE y el JAR: imagen más pequeña y sin código fuente."
permalink: /spring/leccionA3/03-contenedores/01-dockerfile-en-dos-etapas/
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

# Dockerfile en dos etapas

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.3 · Contenedores</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer un Dockerfile multietapa.
- Construir la imagen.
- Completar el TODO 5.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección A3.2 terminada y Docker instalado (si no lo tienes, lee y completa los archivos).

<div class="cla-note"><strong>En una frase</strong><p>La <strong>primera etapa</strong> compila con Maven y el JDK; la <strong>segunda</strong> solo lleva el JRE y el JAR: imagen más pequeña y sin código fuente.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-3-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Dockerfile. En el centro, qué pasa en tres pasos: 1, Compilar: Etapa con Maven; 2, Ejecutar: Etapa con el JRE y el JAR; 3, Seguro: Usuario sin privilegios. A la derecha, qué comprobar: Primera construcción → Varios minutos; Cambia un .java y reconstruye → Mucho más rápido; Tamaño de la imagen → Unos cientos de MB. Debajo: la imagen lleva solo lo que necesita para arrancar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Dockerfile. En el centro, qué pasa en tres pasos: 1, Compilar: Etapa con Maven; 2, Ejecutar: Etapa con el JRE y el JAR; 3, Seguro: Usuario sin privilegios. A la derecha, qué comprobar: Primera construcción → Varios minutos; Cambia un .java y reconstruye → Mucho más rápido; Tamaño de la imagen → Unos cientos de MB. Debajo: la imagen lleva solo lo que necesita para arrancar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>FROM maven:3.9-eclipse-temurin-21 AS compilacion</code>: etapa con Maven y Java 21.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Etapa con Maven. Etapa con el JRE y el JAR. Usuario sin privilegios.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Primera construcción: varios minutos: descarga imágenes y dependencias.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la imagen lleva solo lo que necesita para arrancar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Dockerfile**

```dockerfile
# Etapa 1: compilar con Maven y el JDK 21
FROM maven:3.9-eclipse-temurin-21 AS compilacion
WORKDIR /app
COPY pom.xml .
RUN mvn -B -q dependency:go-offline
COPY src ./src
RUN mvn -B -q package -DskipTests

# Etapa 2: solo el JRE y el JAR (imagen más pequeña, sin código fuente ni Maven)
FROM eclipse-temurin:21-jre
RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*
RUN useradd --system --create-home pixelplay
WORKDIR /app
COPY --from=compilacion /app/target/juegos-0.0.1.jar app.jar
USER pixelplay
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Completa el TODO 5 y construye:

```sh
docker build -t pixelplay .
docker images pixelplay
```

### Línea a línea

1. `FROM maven:3.9-eclipse-temurin-21 AS compilacion`: etapa con Maven y Java 21.
2. `COPY pom.xml` y `dependency:go-offline` antes de `src`: Docker reutiliza las dependencias si solo cambia el código.
3. `FROM eclipse-temurin:21-jre`: la imagen final: sin Maven ni JDK.
4. `USER pixelplay`: la aplicación no se ejecuta como administrador.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>COPY failed: … target/juegos-0.0.1.jar</code></pre><p>El nombre del JAR no coincide con <code>artifactId</code> y <code>version</code>.</p><p><strong>Solución:</strong> Revisa el <code>pom.xml</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: La imagen incluye <code>data/</code> con la base de datos</strong><p>Falta <code>.dockerignore</code>.</p><p><strong>Solución:</strong> Excluye <code>target/</code>, <code>data/</code> y <code>.env</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Primera construcción

<details markdown="1">
<summary>Ver respuesta</summary>

Varios minutos: descarga imágenes y dependencias

</details>

**2.** Cambia un `.java` y reconstruye

<details markdown="1">
<summary>Ver respuesta</summary>

Mucho más rápido: la capa de dependencias se reutiliza

</details>

**3.** Tamaño de la imagen

<details markdown="1">
<summary>Ver respuesta</summary>

Unos cientos de MB, mucho menos que la de Maven

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué etapa lleva Maven?

<details markdown="1">
<summary>Ver solución</summary>

La primera, `compilacion`.

</details>

**B2.** ¿Por qué `USER pixelplay`?

<details markdown="1">
<summary>Ver solución</summary>

Para no ejecutar como root.

</details>

### Estándar

**E1.** ¿Por qué se copia `pom.xml` antes que `src`?

<details markdown="1">
<summary>Ver solución</summary>

Para que la capa de dependencias se reutilice cuando solo cambia el código.

</details>

### Reto (opcional)

Ejecuta la imagen sola con `docker run -p 8080:8080 pixelplay` y explica por qué usa el perfil memoria.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-3-1-1" data-grupo="spring-A3-3-1"><span>Sé leer un Dockerfile multietapa.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-1-2" data-grupo="spring-A3-3-1"><span>He construido la imagen.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-1-3" data-grupo="spring-A3-3-1"><span>He completado el TODO 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-1-4" data-grupo="spring-A3-3-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-1-5" data-grupo="spring-A3-3-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-3-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/03-contenedores/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/03-contenedores/02-compose-y-postgresql/' | relative_url }}">A3.3.2 · Docker Compose y PostgreSQL →</a>
</div>
