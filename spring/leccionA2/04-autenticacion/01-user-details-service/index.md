---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.4.1 · Adaptamos Usuario a UserDetails
search_title: Spring · A2.4.1 · Adaptamos Usuario a UserDetails
search_description: Adaptamos Usuario a UserDetails en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/04-autenticacion/01-user-details-service/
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

# Adaptamos Usuario a UserDetails

<div class="cla-badges"><span class="cla-badge">Nivel 4.1</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-03-usuarios.zip]({{ "/assets/proyectos/spring/A2-03-usuarios.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Ana está en nuestro mapa, pero `user` sigue siendo el único usuario aceptado. Spring Security no conoce el formato de nuestro objeto `Usuario`.

## Comprende el concepto
{: #comprende }

**UserDetailsService** es una interfaz de Spring que carga los datos de una identidad por nombre. `UserDetails` es la representación que entiende el proveedor de autenticación. El adaptador no comprueba la contraseña ni genera tokens. Devuelve el hash almacenado y las autoridades. `User.withUsername(...).roles("JUGADOR")` convierte el rol en la autoridad `ROLE_JUGADOR`; no debes anteponer `ROLE_` al valor pasado a `roles()`.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-4-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-4-1.svg' | relative_url }}" alt="El adaptador no autentica por sí mismo: suministra datos al proveedor." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>El adaptador no autentica por sí mismo: suministra datos al proveedor.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Crea `service/UsuarioDetailsService.java`:

```java
package ies.puesto.juegos.service; 

import ies.puesto.juegos.repository.InMemoryUsuarioRepository;

import ies.puesto.juegos.model.Usuario;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

/** Spring Security le pide el usuario por su nombre y compara la clave recibida con el hash guardado. */
@Service
public class UsuarioDetailsService implements UserDetailsService {
    private final InMemoryUsuarioRepository usuarios;

    public UsuarioDetailsService(InMemoryUsuarioRepository usuarios) {
        this.usuarios = usuarios;
    }

    @Override
    public UserDetails loadUserByUsername(String nombre) {
        Usuario usuario = usuarios.buscar(nombre)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado"));

        return User.withUsername(usuario.nombre()).password(usuario.claveHash()).roles(usuario.rol()).build();
    }
}
```
2. En `config/SecurityConfig.java` **elimina por completo** el método `usuarioTemporal` y los imports `User`, `UserDetailsService` e `InMemoryUserDetailsManager` que solo usaba ese método. Mantén el bean BCrypt. No declares dos servicios de usuarios simultáneamente.
3. Reinicia. Con un único `UserDetailsService` propio y el `PasswordEncoder`, Spring Security puede construir el proveedor DAO de la autenticación Basic. En el nivel siguiente lo configuraremos explícitamente para reutilizarlo en el login REST.
4. Pon un punto de interrupción en `loadUserByUsername`. En Swagger usa Authorize con `ana / ana123` y ejecuta un GET. El adaptador recibe el nombre, busca el objeto y devuelve un `UserDetails` con el hash, no la contraseña introducida.

## Comprueba en Swagger
{: #comprueba }

| Prueba | Esperado |
|---|---|
| Ana + contraseña correcta | 200 GET |
| Ana + contraseña incorrecta | 401 GET |
| Usuario inexistente | 401 GET |
| `user / temporal123` | 401 GET |

Si no se autentica nadie, confirma que `UsuariosIniciales` se ejecutó y que no queda el servicio temporal. Si recibes 403 al escribir, recuerda que aún cerramos todas las escrituras.

## Reflexiona y justifica
{: #reflexiona }

¿Por qué no llamamos a `matches` dentro de `loadUserByUsername`? El adaptador solo recibe un nombre; el proveedor recibe y comprueba la contraseña presentada. ¿Por qué no devolvemos `Usuario` directamente? Porque Spring utiliza `UserDetails`.

## Hemos conseguido · siguiente paso
{: #siguiente }

Vamos a hacer explícito quién gestiona la autenticación y quién compara las credenciales.


---

[← Nivel anterior]({{ "/spring/leccionA2/03-usuarios-memoria/02-claves-con-bcrypt/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/04-autenticacion/02-authentication-manager/" | relative_url }})
