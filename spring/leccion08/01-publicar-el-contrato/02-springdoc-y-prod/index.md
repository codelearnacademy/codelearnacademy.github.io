---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "springdoc y el perfil de producción"
search_title: "Spring · Nivel 08.1.2 · springdoc y el perfil de producción"
search_description: "Con la dependencia springdoc el contrato aparece solo; en el perfil prod se desactiva para no publicar la API interna."
permalink: /spring/leccion08/01-publicar-el-contrato/02-springdoc-y-prod/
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

# springdoc y el perfil de producción

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.1 · Publicar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Añadir la dependencia springdoc.
- Dar título al contrato con `OpenApiConfig`.
- Desactivar el contrato en producción.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con la dependencia <strong>springdoc</strong> el contrato aparece solo; en el perfil <strong>prod</strong> se desactiva para no publicar la API interna.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de pom.xml. En el centro, qué pasa en tres pasos: 1, Dependencia: springdoc genera el contrato; 2, Configuración: OpenApiConfig le da título; 3, Producción: El perfil prod lo apaga. A la derecha, qué comprobar: /v3/api-docs con el perfil dev → 200 con el título «PIXEL PLAY…; Con el perfil prod → 404; /api/juegos con el perfil prod → 200: la API sigue funcionando. Debajo: contrato visible al programar; oculto en producción." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de pom.xml. En el centro, qué pasa en tres pasos: 1, Dependencia: springdoc genera el contrato; 2, Configuración: OpenApiConfig le da título; 3, Producción: El perfil prod lo apaga. A la derecha, qué comprobar: /v3/api-docs con el perfil dev → 200 con el título «PIXEL PLAY…; Con el perfil prod → 404; /api/juegos con el perfil prod → 200: la API sigue funcionando. Debajo: contrato visible al programar; oculto en producción.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>springdoc-openapi-starter-webmvc-ui</code>: genera <code>/v3/api-docs</code> y sirve Swagger UI.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>springdoc genera el contrato. <code>OpenApiConfig</code> le da título. El perfil prod lo apaga.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>/v3/api-docs</code> con el perfil dev: <code>200</code> con el título «PIXEL PLAY · API de juegos».</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> contrato visible al programar; oculto en producción.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**pom.xml**

```xml
<!-- OpenAPI y Swagger UI: el contrato de la API, generado a partir del código -->
<dependency>
  <groupId>org.springdoc</groupId>
  <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
  <version>3.2.0</version>
</dependency>
```

**src/main/java/aula/juegos/config/OpenApiConfig.java**

```java
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI pixelPlayOpenApi() {
        return new OpenAPI().info(new Info()
                .title("PIXEL PLAY · API de juegos")
                .version("1.0")
                .description("Catálogo de juegos de la plataforma PIXEL PLAY."));
    }
}
```

**src/main/resources/application-prod.properties**

```properties
# Perfil prod: el servidor de verdad. El contrato no se publica en producción.
pixelplay.entorno=producción
springdoc.api-docs.enabled=false
springdoc.swagger-ui.enabled=false
```

Arranca con el perfil prod y pide el contrato:

```sh
mvn spring-boot:run -Dspring-boot.run.profiles=prod
curl -i http://localhost:8080/v3/api-docs
```

### Línea a línea

1. `springdoc-openapi-starter-webmvc-ui`: genera `/v3/api-docs` y sirve Swagger UI.
2. `@Bean OpenAPI`: título, versión y descripción del contrato.
3. `springdoc.api-docs.enabled=false`: en prod no se publica el contrato.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>/v3/api-docs</code> da 404 en dev</strong><p>Falta la dependencia o la versión no es compatible con Spring Boot 4.</p><p><strong>Solución:</strong> Usa springdoc 3.x.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Publicar el contrato en producción</strong><p>Cualquiera ve todas las rutas, incluidas las internas.</p><p><strong>Solución:</strong> Desactívalo en el perfil prod.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `/v3/api-docs` con el perfil dev

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con el título «PIXEL PLAY · API de juegos»

</details>

**2.** Con el perfil prod

<details markdown="1">
<summary>Ver respuesta</summary>

`404`

</details>

**3.** `/api/juegos` con el perfil prod

<details markdown="1">
<summary>Ver respuesta</summary>

`200`: la API sigue funcionando

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué propiedad apaga Swagger UI?

<details markdown="1">
<summary>Ver solución</summary>

`springdoc.swagger-ui.enabled=false`.

</details>

**B2.** ¿Dónde se escribe el título del contrato?

<details markdown="1">
<summary>Ver solución</summary>

En `OpenApiConfig`.

</details>

### Estándar

**E1.** ¿Qué responde `/swagger-ui/index.html` con el perfil prod?

<details markdown="1">
<summary>Ver solución</summary>

404.

</details>

### Reto (opcional)

Añade a `Info` un contacto con `.contact(new Contact().name("PIXEL PLAY"))` y búscalo en Swagger UI.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-1-2-1" data-grupo="spring-08-1-2"><span>Sé añadir springdoc.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-2-2" data-grupo="spring-08-1-2"><span>Sé dar título al contrato.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-2-3" data-grupo="spring-08-1-2"><span>Sé desactivarlo en prod.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-2-4" data-grupo="spring-08-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-1-2-5" data-grupo="spring-08-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/01-publicar-el-contrato/03-tag-y-operation/' | relative_url }}">08.1.3 · <code>@Tag</code> y <code>@Operation</code> →</a>
</div>
