---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: 'A2.3.2 · BCrypt: inicializamos usuarios sin almacenar contraseñas'
search_title: 'Spring · A2.3.2 · BCrypt: inicializamos usuarios sin almacenar contraseñas'
search_description: 'BCrypt: inicializamos usuarios sin almacenar contraseñas en PIXEL PLAY, con observación, código y comprobación.'
permalink: /spring/leccionA2/03-usuarios-memoria/02-claves-con-bcrypt/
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

# BCrypt: inicializamos usuarios sin almacenar contraseñas

<div class="cla-badges"><span class="cla-badge">Nivel 3.2</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-02-basic.zip]({{ "/assets/proyectos/spring/A2-02-basic.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Ya tenemos un modelo y un repositorio, pero no podemos guardar `ana123` directamente. ¿Qué ocurre si alguien obtiene una copia del almacenamiento o un volcado de memoria?

## Comprende el concepto
{: #comprende }

Un hash de contraseña es un valor de verificación, no una contraseña cifrada que podamos descifrar. BCrypt incorpora una **sal aleatoria** y un coste computacional. La sal evita que contraseñas iguales produzcan normalmente el mismo resultado. No es secreta y BCrypt la incluye en el hash. `encode()` genera el hash; `matches()` compara la contraseña presentada con el hash existente. No uses `encode(clave).equals(hashGuardado)`, porque se generaría otra sal. BCrypt tiene un límite de entrada de 72 **bytes**; más adelante validaremos UTF-8 en el login.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-3-2.svg' | relative_url }}" alt="BCrypt gestiona la sal automáticamente. No la confundas con la clave JWT." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>BCrypt gestiona la sal automáticamente. No la confundas con la clave JWT.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. En `config/SecurityConfig.java` incorpora el bean y sus imports:

```java
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

// Dentro de SecurityConfig:
@Bean
public PasswordEncoder codificador() {
    return new BCryptPasswordEncoder();
}
```
2. Para poder mantener operativa esta etapa, añade un usuario de **transición**, no un tercer usuario de PIXEL PLAY. Sustituye la clase por la configuración exacta de este punto (conserva las reglas Basic):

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
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

@Configuration
public class SecurityConfig {
    @Bean
    public PasswordEncoder codificador() {
        return new BCryptPasswordEncoder();
    }

    // Puente docente temporal: se elimina al crear UsuarioDetailsService.
    @Bean
    public UserDetailsService usuarioTemporal(PasswordEncoder codificador) {
        return new InMemoryUserDetailsManager(User.withUsername("user")
                .password(codificador.encode("temporal123")).roles("TEMPORAL").build());
    }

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
El bean `usuarioTemporal` configura un `UserDetailsService` de Spring con un único usuario `user` cuya contraseña de aula es `temporal123`; desaparece en el siguiente nivel. Al declarar nuestro `PasswordEncoder` dejamos de depender de cómo el autoconfigurador representa la contraseña predeterminada.

3. Añade a `src/main/resources/application.properties` las propiedades propias:

```properties
pixelplay.usuarios.adminClave=${ADMIN_PASSWORD:admin123}
pixelplay.usuarios.jugadorClave=${JUGADOR_PASSWORD:ana123}
```
Las propiedades usan camelCase. Las credenciales de demostración se permiten únicamente en localhost; en producción no deben existir estos valores por defecto.

4. Crea `config/UsuariosIniciales.java`:

```java
package ies.puesto.juegos.config; 

import ies.puesto.juegos.repository.InMemoryUsuarioRepository;

import ies.puesto.juegos.model.Usuario;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Al arrancar, inicializa en memoria los dos usuarios de PIXEL PLAY con las claves de la configuración. */
@Component
public class UsuariosIniciales implements CommandLineRunner {
    private final InMemoryUsuarioRepository usuarios;
    private final PasswordEncoder codificador;
    private final String adminClave;
    private final String jugadorClave;

    public UsuariosIniciales(InMemoryUsuarioRepository usuarios, PasswordEncoder codificador,
                             @Value("${pixelplay.usuarios.adminClave}") String adminClave,
                             @Value("${pixelplay.usuarios.jugadorClave}") String jugadorClave) {
        this.usuarios = usuarios;
        this.codificador = codificador;
        this.adminClave = adminClave;
        this.jugadorClave = jugadorClave;
    }

    @Override
    public void run(String... args) {
        guardar("admin", adminClave, "ADMIN");
        guardar("ana", jugadorClave, "JUGADOR");
    }

    private void guardar(String nombre, String clave, String rol) {
        usuarios.guardar(new Usuario(nombre, codificador.encode(clave), rol));
    }
}
```
`CommandLineRunner.run` se ejecuta al arrancar. Spring inyecta el repositorio y el encoder; `guardar` codifica antes de almacenar. El repositorio contiene el hash y el rol, no la contraseña original.

5. Para experimentar sin imprimir contraseñas o hashes completos, crea opcionalmente una prueba JUnit en `src/test/java/ies/puesto/juegos/pruebas/BCryptTest.java`:

```java
package ies.puesto.juegos.pruebas;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import static org.junit.jupiter.api.Assertions.*;
class BCryptTest {
    @Test void mismaClaveDistintoHash() {
        var encoder = new BCryptPasswordEncoder();
        var a = encoder.encode("ana123");
        var b = encoder.encode("ana123");
        assertNotEquals(a, b);
        assertTrue(encoder.matches("ana123", a));
        assertTrue(encoder.matches("ana123", b));
        assertFalse(encoder.matches("incorrecta", a));
    }
}
```
Puedes ejecutar la prueba desde el IDE. No necesitas SQL ni guardar la sal por separado.

## Comprueba en Swagger
{: #comprueba }

Reinicia y observa `UsuariosIniciales.guardar` con un punto de interrupción, sin capturar el hash completo. El mapa contiene `admin` y `ana`; ambos valores `claveHash` comienzan habitualmente por `$2`. En Swagger, `user / temporal123` sigue dando 200 en GET; **Ana y Admin aún devuelven 401**. Esto es esperado: Spring todavía no consulta el mapa.

## Reflexiona y justifica
{: #reflexiona }

¿Por qué dos hashes de una misma contraseña difieren? Por la sal aleatoria. ¿Quién comprueba la contraseña? Aún no hemos conectado nuestro repositorio al proveedor; BCrypt permite la comparación pero no realiza todo el proceso de autenticación.

## Hemos conseguido · siguiente paso
{: #siguiente }

El servidor guarda Ana y Admin de forma segura, pero no sabe utilizarlos para autenticar peticiones. Crearemos un adaptador.

**Punto de control:** [A2-03-usuarios.zip]({{ "/assets/proyectos/spring/A2-03-usuarios.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/03-usuarios-memoria/01-modelo-y-repositorio/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/04-autenticacion/01-user-details-service/" | relative_url }})
