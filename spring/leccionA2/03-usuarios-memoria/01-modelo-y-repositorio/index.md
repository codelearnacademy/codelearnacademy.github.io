---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.3.1 · El modelo Usuario y su repositorio en memoria
search_title: Spring · A2.3.1 · El modelo Usuario y su repositorio en memoria
search_description: El modelo Usuario y su repositorio en memoria en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/03-usuarios-memoria/01-modelo-y-repositorio/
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

# El modelo Usuario y su repositorio en memoria

<div class="cla-badges"><span class="cla-badge">Nivel 3.1</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-02-basic.zip]({{ "/assets/proyectos/spring/A2-02-basic.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Spring nos ha proporcionado un usuario genérico. Queremos gestionar Ana y Admin de forma independiente de la persistencia de los videojuegos. ¿Qué datos necesitamos almacenar?

## Comprende el concepto
{: #comprende }

Un usuario tiene una identidad estable, una prueba de contraseña almacenada de forma segura y un rol. **No almacenaremos contraseñas en texto plano ni siquiera temporalmente en el repositorio.** El campo se llama `claveHash` desde el principio. En el modelo interno usamos `nombre`; el DTO REST de login utilizará `nombreUsuario` más adelante. Ambos siguen camelCase y sus responsabilidades son distintas. Un `Map` relaciona el nombre con su objeto `Usuario`; `ConcurrentHashMap` admite acceso concurrente; `Optional` representa que la búsqueda puede no encontrar datos.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-3-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-3-1.svg' | relative_url }}" alt="El repositorio de usuarios no es aún un proveedor de autenticación." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>El repositorio de usuarios no es aún un proveedor de autenticación.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Crea `model/Usuario.java`:

```java
package ies.puesto.juegos.model;

/** Un usuario de PIXEL PLAY. Se guarda el hash de la clave, nunca la clave. El rol es JUGADOR o ADMIN. */
public record Usuario(String nombre, String claveHash, String rol) {
}
```
2. Crea `repository/InMemoryUsuarioRepository.java`:

```java
package ies.puesto.juegos.repository;

import ies.puesto.juegos.model.Usuario;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Repository;

/** Guarda usuarios, hashes BCrypt y roles en memoria; no persiste credenciales. */
@Repository
public class InMemoryUsuarioRepository {
    private final Map<String, Usuario> usuarios = new ConcurrentHashMap<>();

    public Optional<Usuario> buscar(String nombre) {
        return Optional.ofNullable(usuarios.get(nombre));
    }

    public void guardar(Usuario usuario) {
        usuarios.put(usuario.nombre(), usuario);
    }
}
```
`@Repository` permite que Spring detecte e inyecte esta clase. `guardar` incorpora un objeto que ya contiene el hash; no tiene responsabilidad criptográfica. `buscar` recupera el registro por su nombre.

3. No escribas aún `new Usuario("ana", "ana123", ...)`. El campo exige un hash. Arranca y confirma que la aplicación sigue aceptando el usuario generado de la fase Basic.
4. Abre el depurador o lee el constructor: el mapa nace vacío. El repositorio de juegos no se modifica.

## Comprueba en Swagger
{: #comprueba }

Swagger sigue abierto y GET funciona con `user` y la contraseña generada. Si pruebas Ana, obtienes 401. **Crear un repositorio no lo conecta a Spring Security.** Todavía no hemos guardado ningún usuario ni configurado un adaptador.

## Reflexiona y justifica
{: #reflexiona }

¿Qué función tiene `Optional.ofNullable`? Evitar representar como usuario válido una búsqueda sin resultado. ¿Por qué el repositorio no debe recibir una contraseña en texto plano? Su función es almacenar datos preparados, no decidir cómo protegerlos.

## Hemos conseguido · siguiente paso
{: #siguiente }

Necesitamos crear las identidades iniciales y proteger las contraseñas antes de guardarlas.


---

[← Nivel anterior]({{ "/spring/leccionA2/02-spring-security/02-http-basic-sin-sesion/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/03-usuarios-memoria/02-claves-con-bcrypt/" | relative_url }})
