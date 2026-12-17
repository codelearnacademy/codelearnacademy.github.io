---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.5.1 · De enviar contraseñas a utilizar JWT
search_title: Spring · A2.5.1 · De enviar contraseñas a utilizar JWT
search_description: De enviar contraseñas a utilizar JWT en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/05-jwt-login/01-que-es-jwt/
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

# De enviar contraseñas a utilizar JWT

<div class="cla-badges"><span class="cla-badge">Nivel 5.1</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-04-autenticacion.zip]({{ "/assets/proyectos/spring/A2-04-autenticacion.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Con HTTP Basic, cada GET incluye la contraseña del usuario. ¿Podemos comprobarla una sola vez y entregar una credencial de vida corta para las siguientes peticiones?

## Comprende el concepto
{: #comprende }

Un JWT firmado en formato JWS compacto tiene tres segmentos separados por puntos: **header.payload.signature**. La cabecera indica el algoritmo; el payload contiene claims (datos); la firma permite verificar autenticidad e integridad. Base64URL no cifra, así que **no incluyas contraseñas, hashes ni secretos en el payload**.

| Claim | Función |
|---|---|
| `sub` | Identidad, por ejemplo `ana` |
| `iss` | Emisor, `pixel-play` |
| `aud` | Audiencia, `pixel-play-api` |
| `iat` | Momento de emisión |
| `exp` | Caducidad |
| `roles` | Autoridades `ROLE_*` asignadas por el servidor |

Usaremos HS256: la misma clave secreta firma y verifica. Quien roba esa clave puede fabricar tokens, por lo que debe mantenerse fuera del código. JWT no es una sesión ni sustituye HTTPS. Es una credencial Bearer: quien la posee puede presentarla hasta que expire, salvo mecanismos adicionales de revocación.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-5-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-5-1.svg' | relative_url }}" alt="JWT firmado: autenticidad e integridad, no confidencialidad." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>JWT firmado: autenticidad e integridad, no confidencialidad.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Sin modificar código, ejecuta dos GET con Basic en Swagger. Observa en el panel Network de las herramientas del navegador que las peticiones envían una cabecera `Authorization: Basic ...`. No compartas el valor: contiene credenciales reversibles.
2. En tu `politica-seguridad.md` dibuja el nuevo contrato: `POST /api/auth/login` recibe usuario y contraseña; responde con token; los recursos reciben `Authorization: Bearer <JWT>`.
3. Escribe este payload ficticio de ejemplo (no es un token utilizable):

```json
{"sub":"ana","iss":"pixel-play","aud":["pixel-play-api"],"roles":["ROLE_JUGADOR"],"iat":1800000000,"exp":1800000900}
```
4. Calcula la duración: `exp - iat = 900` segundos. No utilices decodificadores web con tokens reales.

## Comprueba en Swagger
{: #comprueba }

Todavía obtienes 200 con Basic. No existe `/api/auth/login` ni un token emitido. Explica qué parte del JWT sería visible y qué parte permite detectar cambios. **Decodificar no equivale a verificar una firma.**

## Reflexiona y justifica
{: #reflexiona }

Si el cliente cambia `ROLE_JUGADOR` a `ROLE_ADMIN` en el payload, ¿qué debe ocurrir? La firma deja de coincidir y la API final debe rechazar el token. ¿Qué pasa si el token se roba sin cambiarlo? Puede reutilizarse hasta caducar, por eso se protege y se usa HTTPS.

## Hemos conseguido · siguiente paso
{: #siguiente }

Necesitamos dos componentes: una configuración que proporcione la clave y el encoder, y un servicio que construya el token.


---

[← Nivel anterior]({{ "/spring/leccionA2/04-autenticacion/02-authentication-manager/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/05-jwt-login/02-configurar-y-emitir-jwt/" | relative_url }})
