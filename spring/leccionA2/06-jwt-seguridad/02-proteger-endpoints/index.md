---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.6.2 · Reglas de autorización y pruebas con Swagger
search_title: Spring · A2.6.2 · Reglas de autorización y pruebas con Swagger
search_description: Reglas de autorización y pruebas con Swagger en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/06-jwt-seguridad/02-proteger-endpoints/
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

# Reglas de autorización y pruebas con Swagger

<div class="cla-badges"><span class="cla-badge">Nivel 6.2</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-05-jwt-login.zip]({{ "/assets/proyectos/spring/A2-05-jwt-login.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Con un token válido obtenemos 403. No es un fallo: el catálogo aún está cerrado por la última regla. ¿Cómo conceder solo los permisos necesarios?

## Comprende el concepto
{: #comprende }

Cada regla HTTP combina un método y una ruta con una condición de autorización. `hasRole("ADMIN")` exige `ROLE_ADMIN`; `hasAnyRole` acepta cualquiera de los indicados. Las reglas se evalúan en orden; una regla demasiado amplia puede ocultar otra más específica. **Mantén `anyRequest().denyAll()`** para cerrar operaciones futuras. `401` no autenticado, `403` autenticado sin permiso; los códigos del CRUD se generan únicamente después de superar la seguridad.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-6-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-6-2.svg' | relative_url }}" alt="Un JWT válido no concede todas las operaciones." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Un JWT válido no concede todas las operaciones.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. En `config/SecurityConfig.java`, dentro de `.authorizeHttpRequests`, añade las reglas por método **antes** de `anyRequest().denyAll()`. En este nivel deja pendiente el POST de reseñas para no exponer aún el campo de autor enviado por el cliente:

```java
.requestMatchers(HttpMethod.GET,
        "/api/juegos", "/api/juegos/*",
        "/api/juegos/*/resenas", "/api/juegos/*/resenas/*")
    .hasAnyRole("JUGADOR", "ADMIN")
.requestMatchers(HttpMethod.POST, "/api/juegos").hasRole("ADMIN")
.requestMatchers(HttpMethod.PUT, "/api/juegos/*").hasRole("ADMIN")
.requestMatchers(HttpMethod.DELETE, "/api/juegos/*").hasRole("ADMIN")
.anyRequest().denyAll()
```
La primera regla permite lecturas; las tres siguientes reservan el catálogo a ADMIN. El permiso de reseñas se añade en el siguiente nivel, después de obtener la identidad real. No uses `permitAll()` para GET, ni `/api/**` como permiso genérico.

2. Reinicia, abre Swagger, obtiene un token de Ana. Pégalo en Authorize sin `Bearer`. Ejecuta GET, POST y DELETE (usa un id de prueba). Cambia al token de Admin tras cerrar Authorize; nunca utilices un token de otro usuario sin su permiso.
3. Como Admin crea un juego con este JSON y usa su `Location` para PUT y DELETE:

```json
{
  "titulo": "Torre de Cristal A2",
  "genero": "Puzle",
  "precio": 4.99,
  "desarrolladora": "Lumen Games"
}
```
4. Deja por escrito la diferencia entre rechazar por seguridad y obtener 400/404 tras llegar al controlador.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-3-acceso-jwt.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-3-acceso-jwt.svg' | relative_url }}" alt="El filtro Bearer extrae el token; el proveedor usa decoder y conversor; AuthorizationFilter aplica reglas y solo deja llegar al controlador si corresponde." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>El filtro Bearer extrae el token; el proveedor usa decoder y conversor; AuthorizationFilter aplica reglas y solo deja llegar al controlador si corresponde.</p></details>
</figure>


## Comprueba en Swagger
{: #comprueba }

| Operación | Sin JWT | Ana | Admin |
|---|---:|---:|---:|
| GET /api/juegos | 401 | 200 | 200 |
| POST /api/juegos | 401 | 403 | 201 |
| PUT /api/juegos/{id de prueba} | 401 | 403 | 200 |
| DELETE /api/juegos/{id de prueba} | 401 | 403 | 204 |

Usa datos válidos y un id que exista. Para repetir cada fila, utiliza un juego de prueba distinto cuando sea necesario. Un token inválido o caducado debe producir 401. Basic ya no es aceptado. Si GET con un token válido devuelve 403, comprueba los roles del conversor y el orden de las reglas. Si devuelve 401, revisa la caducidad, la clave (reinicios) y el valor pegado en Swagger.

## Reflexiona y justifica
{: #reflexiona }

¿Por qué no permitimos todas las rutas bajo `/api/juegos/**` a ADMIN? Una ruta futura podría quedar abierta sin revisar su autorización. ¿Por qué el botón Authorize no determina los permisos? Solo envía la cabecera; el servidor decide.

## Hemos conseguido · siguiente paso
{: #siguiente }

Falta una protección de negocio: una reseña no puede atribuirse a la identidad que indique el cliente.


---

[← Nivel anterior]({{ "/spring/leccionA2/06-jwt-seguridad/01-validar-jwt/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/06-jwt-seguridad/03-identidad-y-resenas/" | relative_url }})
