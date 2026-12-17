---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.5.3 · Creamos el endpoint REST de login
search_title: Spring · A2.5.3 · Creamos el endpoint REST de login
search_description: Creamos el endpoint REST de login en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/05-jwt-login/03-emitir-token-y-login/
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

# Creamos el endpoint REST de login

<div class="cla-badges"><span class="cla-badge">Nivel 5.3</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-04-autenticacion.zip]({{ "/assets/proyectos/spring/A2-04-autenticacion.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

El servicio puede firmar un token, pero nadie le ha entregado una identidad verificada. Queremos solicitar el JWT desde Swagger, sin un formulario web ni una sesión.

## Comprende el concepto
{: #comprende }

`AuthController` recibe un DTO, llama a `AuthenticationManager` y, **solo si la autenticación es correcta**, solicita un token a `JwtService`. Una clave errónea debe producir 401, un JSON inválido 400. La respuesta con token no se debe almacenar en caché (`Cache-Control: no-store`). El login será público para que un usuario pueda solicitar la credencial; el catálogo quedará cerrado hasta incorporar la validación Bearer. No se usa Basic, formulario, cookie de autenticación ni sesión en esta fase.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-5-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-5-3.svg' | relative_url }}" alt="El login público no significa que el catálogo sea público." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>El login público no significa que el catálogo sea público.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Crea `api/LoginRequest.java`:

```java
package ies.puesto.juegos.api;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import io.swagger.v3.oas.annotations.media.Schema;

public record LoginRequest(
    @NotBlank @Size(max = 40) @Schema(example = "ana") String nombreUsuario,
    @NotBlank @Size(max = 72) @Schema(example = "ana123", format = "password") String contrasena
) {}
```
`@NotBlank` y `@Size` validan el DTO; `@Schema` aporta ejemplos en Swagger. No aceptamos un campo `rol` en este DTO.

2. Crea `controller/AuthController.java`:

```java
package ies.puesto.juegos.controller;

import ies.puesto.juegos.api.LoginRequest;
import ies.puesto.juegos.api.TokenResponse;
import ies.puesto.juegos.service.JwtService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.security.authentication.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "1. Autenticación", description = "Obtén un JWT. El catálogo seguirá cerrado hasta configurar Bearer.")
public class AuthController {
    private final AuthenticationManager manager;
    private final JwtService jwt;

    public AuthController(AuthenticationManager manager, JwtService jwt) {
        this.manager = manager;
        this.jwt = jwt;
    }

    @PostMapping("/login")
    @Operation(summary = "Iniciar sesión y obtener JWT")
    @ApiResponse(responseCode = "401", description = "Credenciales incorrectas")
    public ResponseEntity<TokenResponse> login(@Valid @RequestBody LoginRequest peticion) {


        if (peticion.contrasena().getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Contraseña demasiado larga");
        }
        try {
            var identidad = manager.authenticate(UsernamePasswordAuthenticationToken.unauthenticated(
                    peticion.nombreUsuario(), peticion.contrasena()));
            return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(jwt.emitir(identidad));
        } catch (BadCredentialsException | AccountStatusException e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales incorrectas");
        }
    }
}
```
`@RestController` expone HTTP; `@RequestMapping` y `@PostMapping` forman la ruta; `@Valid` activa la validación; `unauthenticated` representa las credenciales todavía sin verificar; `manager.authenticate` las comprueba; la identidad autenticada llega a `jwt.emitir`. El control de 72 bytes UTF-8 evita entradas que excedan la capacidad de BCrypt. El mensaje de error es genérico para no revelar qué cuenta existe.

3. **Sustituye** `config/SecurityConfig.java` por la configuración de login-only. Conserva los beans de BCrypt y el manager. Eliminamos Basic y dejamos el catálogo denegado:

```java
package ies.puesto.juegos.config; 

import ies.puesto.juegos.service.UsuarioDetailsService;

import jakarta.servlet.DispatcherType;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
    @Bean
    public PasswordEncoder codificador() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(UsuarioDetailsService usuarios, PasswordEncoder codificador) {
        var proveedor = new DaoAuthenticationProvider(usuarios);
        proveedor.setPasswordEncoder(codificador);
        return new ProviderManager(proveedor);
    }

    @Bean
    public SecurityFilterChain cadenaDeSeguridad(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .formLogin(AbstractHttpConfigurer::disable)
            .httpBasic(AbstractHttpConfigurer::disable)
            .logout(AbstractHttpConfigurer::disable)
            .requestCache(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .exceptionHandling(e -> e.authenticationEntryPoint(
                new org.springframework.security.web.authentication.HttpStatusEntryPoint(
                    org.springframework.http.HttpStatus.UNAUTHORIZED)))
            .authorizeHttpRequests(p -> p
                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                .requestMatchers("/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs", "/v3/api-docs/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()
                .anyRequest().denyAll());
        return http.build();
    }
}
```
`STATELESS` evita guardar la identidad en sesión; `HttpStatusEntryPoint` devuelve 401 en peticiones sin autenticación. Solo en este escenario sin credenciales automáticas se desactiva CSRF; si más adelante se usan cookies o Basic, vuelve a estudiar esa decisión. No habilites GET todavía ni actives Resource Server sin decoder.

4. Sustituye `config/OpenApiConfig.java` por:

```java
package ies.puesto.juegos.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI pixelPlayOpenApi() {
        return new OpenAPI().info(new Info().title("PIXEL PLAY · Emisión de JWT (catálogo cerrado)").version("4.0"));
    }
}
```
5. Retira `@SecurityRequirement(name = "basicAuth")` y su import de `JuegoController` y `ResenaController`. No modifiques sus métodos. Detén y arranca de nuevo; recarga Swagger en ventana privada.

## Comprueba en Swagger
{: #comprueba }

En Swagger, expande **POST /api/auth/login → Try it out**. Envia:

```json
{
  "nombreUsuario": "ana",
  "contrasena": "ana123"
}
```
Respuesta esperada 200 (token abreviado):

```json
{
  "token": "eyJ... (ejemplo abreviado)",
  "tipoToken": "Bearer",
  "expiraEnSegundos": 900
}
```
Prueba Ana con contraseña incorrecta y un usuario inexistente: 401. JSON `{}`: 400. GET /api/juegos sin token: 401. **Todavía no hay botón Bearer y el catálogo permanece cerrado aunque ya obtengamos un token.** No es un error de emisión; falta enseñar a Spring a aceptar el token. Guarda solo el código de respuesta y oculta el JWT de las capturas.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-2-login.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-2-login.svg' | relative_url }}" alt="El AuthController llama al manager; el proveedor recupera UserDetails y verifica BCrypt; solo después retorna la identidad y JwtService firma el JWT." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>El AuthController llama al manager; el proveedor recupera UserDetails y verifica BCrypt; solo después retorna la identidad y JwtService firma el JWT.</p></details>
</figure>


## Reflexiona y justifica
{: #reflexiona }

¿Quién genera el token? JwtService. ¿Quién comprueba la contraseña? DaoAuthenticationProvider mediante PasswordEncoder. ¿Por qué no se debe generar el JWT antes de `authenticate`? Porque el atacante podría obtener una identidad que nunca demostró.

## Hemos conseguido · siguiente paso
{: #siguiente }

Ya tenemos un JWT. Ahora vamos a configurar el servidor para reconocerlo y autorizar las operaciones.

**Punto de control:** [A2-05-jwt-login.zip]({{ "/assets/proyectos/spring/A2-05-jwt-login.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/05-jwt-login/02-configurar-y-emitir-jwt/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/06-jwt-seguridad/01-validar-jwt/" | relative_url }})
