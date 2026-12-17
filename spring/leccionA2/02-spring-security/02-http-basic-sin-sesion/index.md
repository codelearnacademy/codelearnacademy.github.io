---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.2.2 · Configuramos HTTP Basic y Swagger
search_title: Spring · A2.2.2 · Configuramos HTTP Basic y Swagger
search_description: Configuramos HTTP Basic y Swagger en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/02-spring-security/02-http-basic-sin-sesion/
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

# Configuramos HTTP Basic y Swagger

<div class="cla-badges"><span class="cla-badge">Nivel 2.2</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-01-security.zip]({{ "/assets/proyectos/spring/A2-01-security.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

El usuario generado funciona, pero no queremos que Swagger quede oculto detrás del formulario de login. Queremos abrir la documentación y proteger los datos.

## Comprende el concepto
{: #comprende }

**HTTP Basic** envía usuario y contraseña en cada petición, codificados en Base64 (no cifrados). `STATELESS` indica que no usaremos una sesión HTTP para conservar el contexto de seguridad. **No equivale a protección frente a CSRF**: un navegador puede enviar credenciales Basic automáticamente. Por eso en este paso conservamos CSRF y permitimos solo lecturas. El esquema Swagger facilita el envío de la cabecera; no aplica permisos.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-2-2.svg' | relative_url }}" alt="Basic es una etapa de aprendizaje, no el mecanismo final." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Basic es una etapa de aprendizaje, no el mecanismo final.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Crea `src/main/java/ies/puesto/juegos/config/SecurityConfig.java` (la carpeta `config` ya existe). Añade el siguiente archivo completo:

```java
package ies.puesto.juegos.config;

import jakarta.servlet.DispatcherType;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
    @Bean
    public SecurityFilterChain cadenaDeSeguridad(HttpSecurity http) throws Exception {
        http
            // CSRF se mantiene activo. Esta fase solo permite lecturas.
            .formLogin(AbstractHttpConfigurer::disable)
            .logout(AbstractHttpConfigurer::disable)
            .requestCache(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .httpBasic(Customizer.withDefaults())
            .authorizeHttpRequests(p -> p
                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                .requestMatchers("/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs", "/v3/api-docs/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/juegos", "/api/juegos/*", "/api/juegos/*/resenas", "/api/juegos/*/resenas/*").authenticated()
                .anyRequest().denyAll());
        return http.build();
    }
}
```
**Función de cada parte:** `@Bean` entrega la cadena a Spring; `formLogin` desactiva el formulario; `requestCache` evita guardar la petición; `httpBasic` activa el mecanismo; `requestMatchers` selecciona rutas y métodos; `permitAll` abre documentación; `authenticated` exige identidad; `denyAll` cierra el resto. El orden de coincidencia importa. `DispatcherType.ERROR` permite procesar respuestas de error internas, no abre los recursos de negocio.

2. Sustituye `config/OpenApiConfig.java` por:

```java
package ies.puesto.juegos.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI pixelPlayOpenApi() {
        return new OpenAPI().info(new Info().title("PIXEL PLAY · API REST").version("4.0"))
            .components(new Components().addSecuritySchemes("basicAuth",
                new SecurityScheme().type(SecurityScheme.Type.HTTP).scheme("basic")));
    }
}
```
3. En `controller/JuegoController.java` y `controller/ResenaController.java`, importa `io.swagger.v3.oas.annotations.security.SecurityRequirement` y añade `@SecurityRequirement(name = "basicAuth")` encima de cada clase, junto a `@Tag`. El segundo controlador solo existe con perfil `jpa`.
4. Reinicia. En Swagger pulsa **Authorize** e introduce `user` y la contraseña generada que aparece ahora en consola.

**No cambies los usuarios aún.** Este punto utiliza el usuario predeterminado de Spring.

## Comprueba en Swagger
{: #comprueba }

| Prueba | Esperado |
|---|---|
| Swagger sin credenciales | Abre la documentación |
| GET /api/juegos sin credenciales | 401 |
| GET con `user` y clave generada | 200 |
| POST con Basic y JSON válido | 403; escrituras cerradas y CSRF activo |

Para volver a probar sin credenciales, elimina Authorize y usa una ventana privada nueva si el navegador conserva Basic. No tomes un 403 de CSRF como prueba de que los roles funcionan: aquí aún no hay roles de negocio.

## Reflexiona y justifica
{: #reflexiona }

¿Por qué `permitAll()` de Swagger no convierte el catálogo en público? Porque las reglas solo coinciden con las rutas de documentación. ¿Por qué no desactivamos CSRF? Basic puede viajar automáticamente en el navegador; `STATELESS` no elimina ese riesgo.

## Hemos conseguido · siguiente paso
{: #siguiente }

El usuario `user` no es Ana ni Admin. Necesitamos nuestro propio modelo de identidades.

**Punto de control:** [A2-02-basic.zip]({{ "/assets/proyectos/spring/A2-02-basic.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/02-spring-security/01-spring-security-por-defecto/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/03-usuarios-memoria/01-modelo-y-repositorio/" | relative_url }})
