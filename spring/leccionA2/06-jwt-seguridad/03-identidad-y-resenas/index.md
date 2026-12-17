---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.6.3 · La identidad autenticada es el autor de la reseña
search_title: Spring · A2.6.3 · La identidad autenticada es el autor de la reseña
search_description: La identidad autenticada es el autor de la reseña en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/06-jwt-seguridad/03-identidad-y-resenas/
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

# La identidad autenticada es el autor de la reseña

<div class="cla-badges"><span class="cla-badge">Nivel 6.3</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-05-jwt-login.zip]({{ "/assets/proyectos/spring/A2-05-jwt-login.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

La versión inicial de PIXEL PLAY aceptaba un campo `autor` en el JSON de una reseña. ¿Qué ocurriría si Ana enviara `"autor":"admin"`? Un rol válido no evita por sí solo esta suplantación.

## Comprende el concepto
{: #comprende }

**No confíes en datos de identidad enviados por el cliente.** En una petición autenticada, Spring MVC puede inyectar `Principal`; `getName()` devuelve el nombre de la identidad establecida por Spring Security (en JWT, normalmente `sub`). El DTO de entrada de reseñas solo necesita puntuación y comentario. La salida puede contener el autor real. Las reseñas de PIXEL PLAY solo existen con el perfil `jpa`; el repositorio de usuarios sigue en memoria.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-6-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-6-3.svg' | relative_url }}" alt="La identidad se obtiene del servidor, nunca del JSON." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>La identidad se obtiene del servidor, nunca del JSON.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Sustituye `api/ResenaRequest.java` por:

```java
package ies.puesto.juegos.api;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;

/** El autor se obtiene del JWT, nunca del cuerpo de la petición. */
@JsonIgnoreProperties(ignoreUnknown = true)
public record ResenaRequest(@Min(1) @Max(5) int puntuacion, @Size(max = 280) String comentario) {}
```
La anotación ignora propiedades desconocidas; si un cliente incluye `autor`, no se usa. Alternativamente podría rechazarse con 400, pero aquí probaremos que se ignora y se asigna la identidad real.

2. En `controller/ResenaController.java`, cambia el método `escribir`: recibe `java.security.Principal identidad` y utiliza `identidad.getName()` en `ResenaApiMapper.aDominio`. Mantén `@Profile("jpa")`, `@Valid` y las rutas. Archivo completo:

```java
package ies.puesto.juegos.controller;

import ies.puesto.juegos.api.ResenaRequest;
import ies.puesto.juegos.api.ResenaResponse;
import ies.puesto.juegos.mapper.ResenaApiMapper;
import ies.puesto.juegos.model.Resena;
import ies.puesto.juegos.service.ResenaService;
import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.Positive;
import java.net.URI;
import java.util.List;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Reseñas de un juego. Solo existe con el perfil jpa, porque necesita tablas relacionadas. */
@Tag(name = "3. Reseñas")
@SecurityRequirement(name = "bearerAuth")
@RestController
@Profile("jpa")
@RequestMapping("/api/juegos/{juegoId}/resenas")
public class ResenaController {
    private final ResenaService servicio;

    public ResenaController(ResenaService servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    public List<ResenaResponse> listar(@PathVariable("juegoId") @Positive long juegoId) {
        return ResenaApiMapper.aRespuestas(servicio.listar(juegoId));
    }

    @GetMapping("/{resenaId}")
    public ResenaResponse buscar(@PathVariable("juegoId") @Positive long juegoId,
                                 @PathVariable("resenaId") @Positive long resenaId) {
        return ResenaApiMapper.aRespuesta(servicio.buscar(juegoId, resenaId));
    }

    @PostMapping
    public ResponseEntity<ResenaResponse> escribir(@PathVariable("juegoId") @Positive long juegoId,
                                                   @Valid @RequestBody ResenaRequest peticion, java.security.Principal identidad) {
        Resena creada = servicio.escribir(ResenaApiMapper.aDominio(juegoId, identidad.getName(), peticion));
        URI ubicacion = URI.create("/api/juegos/" + juegoId + "/resenas/" + creada.getId());
        return ResponseEntity.created(ubicacion).body(ResenaApiMapper.aRespuesta(creada));
    }
}
```
3. En `SecurityConfig.java` incorpora antes de `denyAll`:

```java
.requestMatchers(HttpMethod.POST, "/api/juegos/*/resenas")
    .hasAnyRole("JUGADOR", "ADMIN")
```
Esta es la configuración final del acceso, incluyendo los beans anteriores. Compara tu archivo con el punto de control:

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
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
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
    public JwtAuthenticationConverter jwtAuthenticationConverter() {
        var autoridades = new JwtGrantedAuthoritiesConverter();


        autoridades.setAuthoritiesClaimName("roles");
        autoridades.setAuthorityPrefix("");
        var conversor = new JwtAuthenticationConverter();
        conversor.setJwtGrantedAuthoritiesConverter(autoridades);
        return conversor;
    }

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

                //   GET juegos y reseñas ........ JUGADOR o ADMIN
                //   POST reseñas ................ JUGADOR o ADMIN
                //   POST, PUT y DELETE de juegos  solo ADMIN

                .requestMatchers(HttpMethod.GET, "/api/juegos", "/api/juegos/*", "/api/juegos/*/resenas", "/api/juegos/*/resenas/*").hasAnyRole("JUGADOR", "ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/juegos/*/resenas").hasAnyRole("JUGADOR", "ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/juegos").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/juegos/*").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/juegos/*").hasRole("ADMIN")
                .anyRequest().denyAll())
            .oauth2ResourceServer(o -> o.jwt(j -> j.jwtAuthenticationConverter(conversor)));
        return http.build();
    }
}
```
4. En `config/OpenApiConfig.java`, cambia la descripción provisional por la descripción final de la política, conservando el esquema `bearerAuth`. El archivo completo queda así:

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
                    "Consultar y escribir reseñas: JUGADOR o ADMIN. Crear, cambiar o borrar juegos: solo ADMIN."))

                .components(new Components().addSecuritySchemes("bearerAuth", new SecurityScheme()
                        .type(SecurityScheme.Type.HTTP).scheme("bearer").bearerFormat("JWT")));
    }
}
```

5. Detén el perfil memoria. Arranca con `mvn spring-boot:run -Dspring-boot.run.profiles=jpa` (o establece el perfil activo `jpa` en el IDE). No confundas el perfil de juegos/reseñas con el repositorio de usuarios. Utiliza una base local de práctica. Solicita un JWT nuevo después del reinicio.

## Comprueba en Swagger
{: #comprueba }

En Swagger, inicia sesión como Admin y crea un juego de prueba si lo necesitas. Cambia a Ana y publica una reseña sobre ese juego:

```json
{"autor":"admin","puntuacion":5,"comentario":"Prueba de identidad"}
```
Escribe ese JSON manualmente en el campo Try it out (el esquema ya no muestra `autor`). Espera 201 con `autor: "ana"`, no `admin`. GET de reseñas como Ana: 200. Sin token: 401. Con el perfil memoria, las rutas de reseñas no están implementadas; por eso una petición autorizada puede terminar en 404.

**Evidencia:** captura el cuerpo de respuesta con el autor real y el código, ocultando las credenciales.

## Reflexiona y justifica
{: #reflexiona }

¿Quién decide el autor? El servidor, a partir de la identidad autenticada. ¿Por qué autenticar no resuelve todos los problemas de autorización de negocio? Porque todavía hay que comprobar relaciones, pertenencia y permisos sobre cada recurso cuando la política lo exige.

## Hemos conseguido · siguiente paso
{: #siguiente }

La API ya cumple su política. Ahora vamos a demostrarlo con pruebas repetibles y a estudiar qué falta antes de desplegar.

**Punto de control:** [A2-06-jwt-seguridad.zip]({{ "/assets/proyectos/spring/A2-06-jwt-seguridad.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/06-jwt-seguridad/02-proteger-endpoints/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/07-verificacion/01-pruebas-de-seguridad/" | relative_url }})
