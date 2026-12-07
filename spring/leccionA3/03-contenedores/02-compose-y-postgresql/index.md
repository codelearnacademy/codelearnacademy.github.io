---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Docker Compose y PostgreSQL"
search_title: "Spring · Nivel A3.3.2 · Docker Compose y PostgreSQL"
search_description: "compose.yaml arranca dos contenedores, db (PostgreSQL) y api, y les pasa la configuración por variables de entorno; la API usa el perfil postgres."
permalink: /spring/leccionA3/03-contenedores/02-compose-y-postgresql/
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

# Docker Compose y PostgreSQL

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.3 · Contenedores</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer `compose.yaml`.
- Usar el perfil `postgres`.
- Levantar la API con PostgreSQL.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>compose.yaml</code></strong> arranca dos contenedores, <strong>db</strong> (PostgreSQL) y <strong>api</strong>, y les pasa la configuración por variables de entorno; la API usa el perfil <code>postgres</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de compose.yaml. En el centro, qué pasa en tres pasos: 1, Dos servicios: db y api; 2, Red: Se llaman por su nombre; 3, Volumen: Los datos se quedan. A la derecha, la salida: docker compose up --bui…;  ✔ Container juegos-db-…;  ✔ Container juegos-api…; api-1 | The following 1…; api-1 | Tomcat started …. Debajo: el mismo código, ahora con la base de datos de producción." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de compose.yaml. En el centro, qué pasa en tres pasos: 1, Dos servicios: db y api; 2, Red: Se llaman por su nombre; 3, Volumen: Los datos se quedan. A la derecha, la salida: docker compose up --bui…;  ✔ Container juegos-db-…;  ✔ Container juegos-api…; api-1 | The following 1…; api-1 | Tomcat started …. Debajo: el mismo código, ahora con la base de datos de producción.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>db:5432</code>: dentro de Compose, cada servicio se llama por su nombre.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>db y api. Se llaman por su nombre. Los datos se quedan.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>docker compose up --build</code>, <code>✔ Container juegos-db-1   Healthy</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el mismo código, ahora con la base de datos de producción.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**compose.yaml**

```yaml
services:
db:
  image: postgres:17
  environment:
    POSTGRES_DB: pixelplay
    POSTGRES_USER: ${POSTGRES_USER}
    POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
  volumes:
    - datos:/var/lib/postgresql/data
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d pixelplay"]
    interval: 5s
    retries: 10
  api:
    build: .
    environment:
      SPRING_PROFILES_ACTIVE: postgres
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/pixelplay
      …
```

**src/main/resources/application-postgres.properties**

```properties
# Perfil postgres: los repositorios JPA sobre PostgreSQL (en Docker Compose).
# La conexión llega de variables de entorno: SPRING_DATASOURCE_URL, SPRING_DATASOURCE_USERNAME y SPRING_DATASOURCE_PASSWORD
spring.datasource.url=${SPRING_DATASOURCE_URL:jdbc:postgresql://localhost:5432/pixelplay}
spring.datasource.driver-class-name=org.postgresql.Driver
spring.datasource.hikari.maximum-pool-size=10
# Sustituye al PRAGMA de SQLite, que PostgreSQL no entiende
spring.datasource.hikari.connection-init-sql=SELECT 1
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.sql.init.mode=always
spring.sql.init.schema-locations=classpath:sql/postgres-esquema.sql
spring.sql.init.data-locations=classpath:sql/postgres-datos.sql
```

Copia `.env.ejemplo` como `.env`, cambia las claves y levanta todo:

```sh
docker compose up --build
curl http://localhost:8080/api/juegos
```

**Resultado esperado**

```text
docker compose up --build
 ✔ Container juegos-db-1   Healthy
 ✔ Container juegos-api-1  Started
api-1 | The following 1 profile is active: "postgres"
api-1 | Tomcat started on port 8080 (http)
```

### Línea a línea

1. `db:5432`: dentro de Compose, cada servicio se llama por su nombre.
2. `volumes: datos`: los datos sobreviven a `docker compose down`.
3. `SPRING_PROFILES_ACTIVE: postgres`: los repositorios JPA, ahora sobre PostgreSQL.
4. `postgres-esquema.sql`: las mismas tablas con tipos de PostgreSQL (`IDENTITY`, `NUMERIC(7,2)`).

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>Connection refused</code> a <code>localhost:5432</code> desde la API</strong><p>Dentro del contenedor, <code>localhost</code> es la propia API.</p><p><strong>Solución:</strong> Usa <code>db:5432</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Variables vacías en Compose</strong><p>No existe el archivo <code>.env</code>.</p><p><strong>Solución:</strong> Copia <code>.env.ejemplo</code> como <code>.env</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `docker compose up --build`

<details markdown="1">
<summary>Ver respuesta</summary>

docker compose up --build
 ✔ Container juegos-db-1   Healthy
 ✔ Container juegos-api-1  Started
api-1 | The following 1 profile is active: "postgres"
api-1 | Tomcat started on port 8080 (http)

</details>

**2.** `GET /api/juegos`

<details markdown="1">
<summary>Ver respuesta</summary>

Los tres juegos, ahora desde PostgreSQL

</details>

**3.** `docker compose down` y otra vez `up`

<details markdown="1">
<summary>Ver respuesta</summary>

Los juegos creados siguen: están en el volumen

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Cómo se llama el servidor de base de datos para la API?

<details markdown="1">
<summary>Ver solución</summary>

`db`.

</details>

**B2.** ¿Qué perfil usa la API en Compose?

<details markdown="1">
<summary>Ver solución</summary>

`postgres`.

</details>

### Estándar

**E1.** ¿Qué orden borra también los datos?

<details markdown="1">
<summary>Ver solución</summary>

docker compose down -v (borra el volumen).

</details>

### Reto (opcional)

Conéctate a la base de datos con `docker compose exec db psql -U pixelplay -d pixelplay` y lista las tablas con `\dt`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-3-2-1" data-grupo="spring-A3-3-2"><span>Sé leer <code>compose.yaml</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-2-2" data-grupo="spring-A3-3-2"><span>Sé qué hace el perfil postgres.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-2-3" data-grupo="spring-A3-3-2"><span>He levantado la API con PostgreSQL.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-2-4" data-grupo="spring-A3-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-3-2-5" data-grupo="spring-A3-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/03-contenedores/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/03-contenedores/03-healthcheck/' | relative_url }}">A3.3.3 · Healthchecks: arrancar en orden →</a>
</div>
