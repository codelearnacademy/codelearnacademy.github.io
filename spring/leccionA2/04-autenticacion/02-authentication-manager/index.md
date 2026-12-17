---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.4.2 · AuthenticationManager y DaoAuthenticationProvider
search_title: Spring · A2.4.2 · AuthenticationManager y DaoAuthenticationProvider
search_description: AuthenticationManager y DaoAuthenticationProvider en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/04-autenticacion/02-authentication-manager/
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

# AuthenticationManager y DaoAuthenticationProvider

<div class="cla-badges"><span class="cla-badge">Nivel 4.2</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-03-usuarios.zip]({{ "/assets/proyectos/spring/A2-03-usuarios.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Spring ya puede reconocer a Ana, pero la comprobación sigue pareciendo una caja negra. Queremos reutilizar la misma autenticación en un futuro endpoint de login REST. ¿Qué componente podemos invocar?

## Comprende el concepto
{: #comprende }

`AuthenticationManager` define la operación `authenticate`. `ProviderManager` es una implementación que delega en proveedores. `DaoAuthenticationProvider` carga el usuario mediante `UserDetailsService` y comprueba la contraseña con `PasswordEncoder.matches`. Si las credenciales son válidas, devuelve un objeto `Authentication` autenticado con identidad y autoridades; si no, lanza una excepción de autenticación. **El proveedor, no el controlador, decide si la contraseña es válida.**

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-4-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-4-2.svg' | relative_url }}" alt="El manager no es el repositorio: orquesta la autenticación." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>El manager no es el repositorio: orquesta la autenticación.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. En `config/SecurityConfig.java` añade estos imports:

```java
import ies.puesto.juegos.service.UsuarioDetailsService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
```
2. Añade el bean que reutilizaremos en el login:

```java
@Bean
    public AuthenticationManager authenticationManager(UsuarioDetailsService usuarios, PasswordEncoder codificador) {
        var proveedor = new DaoAuthenticationProvider(usuarios);
        proveedor.setPasswordEncoder(codificador);
        return new ProviderManager(proveedor);
    }
```
3. Modifica la firma de `cadenaDeSeguridad` para recibir `AuthenticationManager manager`; después de `sessionManagement` añade `.authenticationManager(manager)`. Cambia `.authenticated()` de GET a `.hasAnyRole("JUGADOR", "ADMIN")`. Conserva las escrituras cerradas. Esta es la clase completa del punto de control:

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
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import ies.puesto.juegos.service.UsuarioDetailsService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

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
    public SecurityFilterChain cadenaDeSeguridad(HttpSecurity http, AuthenticationManager manager) throws Exception {
        http
            // CSRF se mantiene activo. Esta fase solo permite lecturas.
            .formLogin(AbstractHttpConfigurer::disable)
            .logout(AbstractHttpConfigurer::disable)
            .requestCache(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authenticationManager(manager)
            .httpBasic(Customizer.withDefaults())
            .authorizeHttpRequests(p -> p
                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                .requestMatchers("/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs", "/v3/api-docs/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/juegos", "/api/juegos/*", "/api/juegos/*/resenas", "/api/juegos/*/resenas/*").hasAnyRole("JUGADOR", "ADMIN")
                .anyRequest().denyAll());
        return http.build();
    }
}
```
4. Ejecuta GET con Ana y Admin desde Swagger. Puedes poner un punto de interrupción en el adaptador y seguir la pila de llamadas. **No llames al repositorio desde el controlador para comprobar la clave.**

## Comprueba en Swagger
{: #comprueba }

Las lecturas de Ana y Admin deben seguir devolviendo 200 con Basic; credenciales falsas 401. Las escrituras siguen cerradas. Cierra Authorize, abre otra ventana privada si es necesario y verifica GET anónimo 401. El usuario temporal ya no debe funcionar.

## Reflexiona y justifica
{: #reflexiona }

Dibuja el recorrido de una contraseña: filtro Basic → manager → proveedor → adaptador → repositorio → retorno del hash → comparación BCrypt. ¿Qué devuelve el manager? Una autenticación, no el hash ni un JWT.

## Hemos conseguido · siguiente paso
{: #siguiente }

Ahora que sabemos autenticar, vamos a evitar enviar la contraseña en cada petición.

**Punto de control:** [A2-04-autenticacion.zip]({{ "/assets/proyectos/spring/A2-04-autenticacion.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/04-autenticacion/01-user-details-service/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/05-jwt-login/01-que-es-jwt/" | relative_url }})
