---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.6.1 · Validamos el token y recuperamos sus roles
search_title: Spring · A2.6.1 · Validamos el token y recuperamos sus roles
search_description: Validamos el token y recuperamos sus roles en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/06-jwt-seguridad/01-validar-jwt/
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

# Validamos el token y recuperamos sus roles

<div class="cla-badges"><span class="cla-badge">Nivel 6.1</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-05-jwt-login.zip]({{ "/assets/proyectos/spring/A2-05-jwt-login.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Ya podemos obtener un JWT, pero ninguna petición al catálogo es aceptada. ¿Cómo sabe Spring que un token pertenece a esta API y no ha sido manipulado?

## Comprende el concepto
{: #comprende }

Spring Security Resource Server dispone de `BearerTokenAuthenticationFilter` y `JwtAuthenticationProvider`: extraen y autentican la credencial. `JwtDecoder` verifica la firma y valida claims; `JwtAuthenticationConverter` transforma el JWT válido en una autenticación con autoridades. La firma por sí sola no basta: comprobamos algoritmo, emisor, audiencia, caducidad y sujeto no vacío. `JwtValidators.createDefaultWithIssuer` incorpora validación temporal (incluido `nbf` si existe) y un margen de reloj; `exp` debe ser obligatorio mediante validación adicional. No se consulta el repositorio de usuarios en cada petición JWT de esta implementación.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-6-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-6-1.svg' | relative_url }}" alt="Primero autenticación JWT; después autorización." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Primero autenticación JWT; después autorización.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. En `config/JwtConfig.java` conserva la clave y el encoder; añade el bean `jwtDecoder` antes de cerrar la clase:

```java
@Bean
    JwtDecoder jwtDecoder(SecretKey jwtClave) {
        // El algoritmo queda fijado: un token con "alg":"none" u otro algoritmo se rechaza.
        var decoder = NimbusJwtDecoder.withSecretKey(jwtClave).macAlgorithm(MacAlgorithm.HS256).build();
        OAuth2TokenValidator<Jwt> claims = jwt -> {


            if (jwt.getExpiresAt() != null && jwt.getSubject() != null && !jwt.getSubject().isBlank()
                    && jwt.getAudience() != null && jwt.getAudience().contains(AUDIENCIA)) {
                return OAuth2TokenValidatorResult.success();
            }
            return OAuth2TokenValidatorResult.failure(new OAuth2Error("invalid_token", "Claims obligatorios inválidos", null));
        };
        decoder.setJwtValidator(new DelegatingOAuth2TokenValidator<>(JwtValidators.createDefaultWithIssuer(EMISOR), claims));
        return decoder;
    }
```
El algoritmo fijado es HS256. `claims` comprueba `exp`, `sub` y `aud`; el validador delegado añade emisor y tiempos. Solo el éxito conjunto permite autenticar. Un valor de audiencia incorrecto debe fallar aunque la firma sea válida.

2. En `SecurityConfig.java` incorpora los imports `org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter` y `JwtGrantedAuthoritiesConverter` del mismo paquete, y el bean:

```java
@Bean
    public JwtAuthenticationConverter jwtAuthenticationConverter() {
        var autoridades = new JwtGrantedAuthoritiesConverter();


        autoridades.setAuthoritiesClaimName("roles");
        autoridades.setAuthorityPrefix("");
        var conversor = new JwtAuthenticationConverter();
        conversor.setJwtGrantedAuthoritiesConverter(autoridades);
        return conversor;
    }
```
El servicio emite roles ya prefijados (`ROLE_JUGADOR`), así que indicamos el claim `roles` y prefijo vacío. Si añadiéramos `ROLE_` de nuevo, obtendríamos `ROLE_ROLE_JUGADOR` y las reglas no coincidirían.

3. En `SecurityConfig.java`, sustituye **solo el método** `cadenaDeSeguridad` por esta versión intermedia. Conserva los tres beans (`codificador`, `authenticationManager` y `jwtAuthenticationConverter`) y los imports. No copies todavía las reglas de negocio finales:

```java
    @Bean
    public SecurityFilterChain cadenaDeSeguridad(HttpSecurity http, JwtAuthenticationConverter conversor) throws Exception {
        http
            // Solo Bearer explícito en Authorization; no cookies ni Basic.
            .csrf(AbstractHttpConfigurer::disable)
            .formLogin(AbstractHttpConfigurer::disable)
            .httpBasic(AbstractHttpConfigurer::disable)
            .logout(AbstractHttpConfigurer::disable)
            .requestCache(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(p -> p
                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                .requestMatchers("/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs", "/v3/api-docs/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()
                .anyRequest().denyAll())
            .oauth2ResourceServer(o -> o.jwt(j -> j.jwtAuthenticationConverter(conversor)));
        return http.build();
    }
```
Hemos añadido el parámetro `conversor`, retirado el entry point provisional y conectado Resource Server a la cadena, **sin un punto y coma entre los métodos encadenados**. Conserva por ahora `anyRequest().denyAll()` y las excepciones para Swagger y POST login. Resource Server aporta sus mecanismos de respuesta 401 Bearer.

4. Prepara Swagger para observar el cambio: sustituye `config/OpenApiConfig.java` por un esquema Bearer, con una descripción provisional del estado actual:

```java
package ies.puesto.juegos.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI pixelPlayOpenApi() {
        return new OpenAPI().info(new Info().title("PIXEL PLAY · API REST con JWT")
                .version("4.0").description("1. POST /api/auth/login. 2. Copia token. 3. Authorize. " +
                    "Validación Bearer activa; las operaciones de negocio aún están denegadas."))

                .components(new Components().addSecuritySchemes("bearerAuth", new SecurityScheme()
                        .type(SecurityScheme.Type.HTTP).scheme("bearer").bearerFormat("JWT")));
    }
}
```
En ambos controladores de negocio añade `@SecurityRequirement(name = "bearerAuth")` y el import correspondiente. **No lo añadas a AuthController**, cuyo login es público. Esta anotación indica qué credencial Swagger debe enviar; la seguridad real la aplica la cadena de filtros.
5. En `AuthController`, ajusta la descripción del `@Tag` para indicar que el token se pega en Authorize sin el prefijo `Bearer`, como en la referencia final. Reinicia y solicita un token nuevo (si la clave es efímera, el anterior no vale).

## Comprueba en Swagger
{: #comprueba }

En Swagger: ejecuta login; copia solo `token`; pulsa **Authorize**, pega el valor completo sin escribir `Bearer`, pulsa Authorize y Close. GET /api/juegos con token válido debe devolver **403** porque el catálogo sigue en `denyAll`. Sin token o con un valor `no-es-un-jwt`, debe devolver **401**. Hemos pasado de no reconocer una credencial a reconocerla pero todavía no permitir operaciones. Para probar login público otra vez, elimina primero el token inválido de Authorize.

## Reflexiona y justifica
{: #reflexiona }

¿Cómo distingues un token válido sin permiso de un token que no supera la validación? 403 frente a 401. ¿Por qué validar `aud`? Para no aceptar un token de otro servicio aunque comparta emisor y clave.

## Hemos conseguido · siguiente paso
{: #siguiente }

La identidad ya puede autenticarse con JWT; vamos a conceder las operaciones de negocio de forma explícita.


---

[← Nivel anterior]({{ "/spring/leccionA2/05-jwt-login/03-emitir-token-y-login/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/06-jwt-seguridad/02-proteger-endpoints/" | relative_url }})
