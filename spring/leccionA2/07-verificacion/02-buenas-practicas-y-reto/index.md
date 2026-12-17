---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: 'A2.7.2 · Del laboratorio a producción: defensa de las decisiones'
search_title: 'Spring · A2.7.2 · Del laboratorio a producción: defensa de las decisiones'
search_description: 'Del laboratorio a producción: defensa de las decisiones en PIXEL PLAY, con observación, código y comprobación.'
permalink: /spring/leccionA2/07-verificacion/02-buenas-practicas-y-reto/
lessons:
- id: problema
  title: Observa · el problema
- id: comprende
  title: Comprende el concepto
- id: mapa-visual
  title: Mapa visual
- id: construye
  title: Construye paso a paso
- id: comprueba
  title: Comprueba en Swagger
- id: reflexiona
  title: Reflexiona y justifica
- id: siguiente
  title: Hemos conseguido · siguiente paso
---

# Del laboratorio a producción: defensa de las decisiones

<div class="cla-badges"><span class="cla-badge">Nivel 7.2</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-07-final.zip]({{ "/assets/proyectos/spring/A2-07-final.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Hemos terminado una API JWT de aula. ¿Es suficiente para publicar PIXEL PLAY en Internet? No. Debemos reconocer qué protege nuestra implementación y qué amenazas requieren mecanismos adicionales.

## Comprende el concepto
{: #comprende }

El proyecto utiliza cuentas fijas y una clave efímera por defecto para practicar en localhost. **No es una arquitectura de identidad de producción.** Los tokens firmados siguen siendo utilizables hasta caducar aunque Swagger olvide el token o cambie un rol; no hay revocación inmediata ni gestión de sesiones de dispositivos. Una API real necesita políticas de contraseñas, limitación de intentos, registro de eventos sin secretos, HTTPS, gestión y rotación de claves, tratamiento de CORS según orígenes permitidos, actualización de dependencias y controles sobre cada recurso. OAuth2 Resource Server valida tokens: nuestro endpoint de emisión local no es un servidor OAuth2 completo ni implementa OIDC.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-7-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-7-2.svg' | relative_url }}" alt="La seguridad es una propiedad que se verifica y se mantiene." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>La seguridad es una propiedad que se verifica y se mantiene.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Revisa `application.properties`. Comprueba que las propiedades propias son camelCase y que se mantiene `server.address=127.0.0.1`. Explica por qué `JWT_SECRET_BASE64` debe proceder de un almacén de secretos o de configuración externa.
2. Desde Swagger, obtén un token y realiza un GET. Pulsa Logout en Authorize: GET sin token debe dar 401. Vuelve a pegar el token anterior mientras no haya caducado; si sigue siendo válido, GET vuelve a dar 200. **Logout de Swagger no revoca el JWT.** No guardes ese token en el README.
3. Revisa los tres diagramas de arquitectura:

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-1-arranque.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-1-arranque.svg' | relative_url }}" alt="Spring registra beans según dependencias y UsuariosIniciales guarda hashes; no hay orden rígido de clases." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Spring registra beans según dependencias y UsuariosIniciales guarda hashes; no hay orden rígido de clases.</p></details>
</figure>

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-2-login.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-2-login.svg' | relative_url }}" alt="El login autentica con el proveedor DAO y emite JWT después de comprobar BCrypt." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>El login autentica con el proveedor DAO y emite JWT después de comprobar BCrypt.</p></details>
</figure>

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-3-acceso-jwt.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-3-acceso-jwt.svg' | relative_url }}" alt="Cada recurso protegido valida Bearer y aplica autorización antes de llegar al controlador." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Cada recurso protegido valida Bearer y aplica autorización antes de llegar al controlador.</p></details>
</figure>

4. En `politica-seguridad.md` escribe tres medidas que incorporarías antes de desplegar y justifica qué amenaza reduce cada una. Distingue las medidas ya implementadas de las propuestas.
5. Reto opcional: añade un rol EDITOR que pueda crear y actualizar juegos pero no borrarlos. Cambia únicamente las reglas necesarias y añade usuarios de prueba y casos de autorización positivos y negativos. Conserva la política de Ana y la denegación por defecto. No concedas ADMIN a todos para que pasen las pruebas.

## Comprueba en Swagger
{: #comprueba }

Entrega el proyecto sin `target/`, archivos SQLite personales, claves ni tokens; matriz de resultados; pruebas ejecutadas con resultados reales; y una explicación de los flujos. Si tu configuración de producción propuesta usa cookies, explica por qué debes reconsiderar CSRF. Si se usa un emisor externo, explica cómo se valida su clave pública y emisor/audiencia.

## Reflexiona y justifica
{: #reflexiona }

Defensa oral: ¿qué clase se ejecuta al arrancar y cuál por cada petición? ¿Qué clase obtiene usuarios? ¿Quién verifica BCrypt? ¿Qué verifica el decoder? ¿Por qué GET está protegido? ¿Qué diferencia hay entre 401 y 403? ¿Por qué Swagger no revoca tokens?

## Hemos conseguido · siguiente paso
{: #siguiente }

Has construido la seguridad de forma incremental, observado problemas reales y justificado sus soluciones. La lección A3 amplía configuración externa, observabilidad y despliegue.

**Punto de control:** [A2-07-final.zip]({{ "/assets/proyectos/spring/A2-07-final.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/07-verificacion/01-pruebas-de-seguridad/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Continuar a A3 →]({{ "/spring/leccionA3/" | relative_url }})
