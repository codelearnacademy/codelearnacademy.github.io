---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.5.2 · Configuramos la firma y construimos JwtService
search_title: Spring · A2.5.2 · Configuramos la firma y construimos JwtService
search_description: Configuramos la firma y construimos JwtService en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/05-jwt-login/02-configurar-y-emitir-jwt/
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

# Configuramos la firma y construimos JwtService

<div class="cla-badges"><span class="cla-badge">Nivel 5.2</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-04-autenticacion.zip]({{ "/assets/proyectos/spring/A2-04-autenticacion.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Conocemos la estructura del JWT, pero todavía no tenemos ninguna clase capaz de generarlo. No vamos a construir manualmente Base64, HMAC o un filtro.

## Comprende el concepto
{: #comprende }

`JwtEncoder` construye la representación firmada a partir de claims y cabecera. `JwtConfig` define la clave y el encoder como beans; `JwtService` usa ese encoder para emitir tokens. La identidad y el rol se obtienen del `Authentication` verificado, **no de los datos enviados por el cliente**. Una clave HS256 debe ser suficientemente aleatoria y tener al menos 32 bytes. La clave efímera se genera solo para el laboratorio y cambia al reiniciar.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-5-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-5-2.svg' | relative_url }}" alt="Emitir un token no significa haber habilitado su validación." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Emitir un token no significa haber habilitado su validación.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Añade al `pom.xml` el starter de Resource Server y JOSE (conserva el starter-security):

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId>
</dependency>
```
2. Añade a `src/main/resources/application.properties`:

```properties
pixelplay.jwt.secreto=${JWT_SECRET_BASE64:}
pixelplay.jwt.claveEfimera=${JWT_CLAVE_EFIMERA:true}
pixelplay.jwt.expiracionSegundos=900
```
`secreto` admite una clave externa codificada en Base64. Si está vacía y la clave efímera está permitida, se generan 32 bytes con `SecureRandom`; si está desactivada, el arranque falla. No pongas un secreto en Git. `expiracionSegundos` controla la vida del token.

3. Crea `config/JwtConfig.java` con la parte de emisión (el decoder se incorpora más tarde):

```java
package ies.puesto.juegos.config;

import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.core.*;

/** Una misma clave HS256 firma y verifica los tokens de esta API. */
@Configuration
public class JwtConfig {
    public static final String EMISOR = "pixel-play";
    public static final String AUDIENCIA = "pixel-play-api";
    private static final Logger log = LoggerFactory.getLogger(JwtConfig.class);

    @Bean
    SecretKey jwtClave(@Value("${pixelplay.jwt.secreto:}") String secreto,
                       @Value("${pixelplay.jwt.claveEfimera:false}") boolean claveEfimera) {
        byte[] bytes;
        if (secreto.isBlank()) {
            if (!claveEfimera) {
                // Fallo cerrado: sin secreto configurado no se arranca fuera del aula.
                throw new IllegalStateException("Falta JWT_SECRET_BASE64 y la clave efímera está desactivada");
            }
            bytes = new byte[32];
            new SecureRandom().nextBytes(bytes);
            log.warn("Clave JWT efímera generada al arrancar: solo para el aula. Los tokens no sobreviven a un reinicio.");
        } else {
            bytes = Base64.getDecoder().decode(secreto);
            if (bytes.length < 32) throw new IllegalArgumentException("JWT_SECRET_BASE64 debe contener al menos 32 bytes");
        }
        return new SecretKeySpec(bytes, "HmacSHA256");
    }

    @Bean
    JwtEncoder jwtEncoder(SecretKey jwtClave) {
        return NimbusJwtEncoder.withSecretKey(jwtClave).algorithm(MacAlgorithm.HS256).build();
    }
}
```
4. Crea `api/TokenResponse.java`, el DTO que transporta exclusivamente la respuesta:

```java
package ies.puesto.juegos.api;

public record TokenResponse(String token, String tipoToken, long expiraEnSegundos) {}
```
5. Crea `service/JwtService.java`:

```java
package ies.puesto.juegos.service; 

import ies.puesto.juegos.config.JwtConfig;

import ies.puesto.juegos.api.TokenResponse;
import java.time.Instant;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

@Service
public class JwtService {
    private final JwtEncoder encoder;
    private final long segundos;

    public JwtService(JwtEncoder encoder, @Value("${pixelplay.jwt.expiracionSegundos:900}") long segundos) {
        if (segundos <= 0) throw new IllegalArgumentException("La duración JWT debe ser positiva");
        this.encoder = encoder;
        this.segundos = segundos;
    }

    public TokenResponse emitir(Authentication autenticacion) {



        Instant ahora = Instant.now();
        List<String> roles = autenticacion.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority).filter(a -> a.startsWith("ROLE_")).toList();
        var claims = JwtClaimsSet.builder().issuer(JwtConfig.EMISOR)
                .audience(List.of(JwtConfig.AUDIENCIA)).subject(autenticacion.getName())
                .issuedAt(ahora).expiresAt(ahora.plusSeconds(segundos)).claim("roles", roles).build();
        var cabecera = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = encoder.encode(JwtEncoderParameters.from(cabecera, claims)).getTokenValue();
        return new TokenResponse(token, "Bearer", segundos);
    }
}
```
`Instant.now()` obtiene la hora, `plusSeconds` calcula la caducidad; `getAuthorities` recoge autoridades verificadas y filtra `ROLE_*` para no incluir otras autoridades internas. `JwtClaimsSet` reúne los claims; `JwsHeader` fija HS256; `encoder.encode` produce el JWT. `TokenResponse` devuelve token, tipo y duración.

6. Arranca la aplicación. La configuración Basic anterior sigue activa; no añadas aún `oauth2ResourceServer`. El servicio de emisión existe pero todavía ningún endpoint lo invoca.

## Comprueba en Swagger
{: #comprueba }

El arranque debe mostrar el aviso de clave efímera si no configuraste `JWT_SECRET_BASE64`. Swagger sigue permitiendo GET con Basic; no aparece un endpoint de login todavía. **No es un fallo: acabamos de preparar las piezas de emisión.** Si el IDE no reconoce `JwtEncoder`, recarga Maven y verifica la dependencia.

## Reflexiona y justifica
{: #reflexiona }

¿De dónde obtiene `JwtService` el rol? Del objeto `Authentication` devuelto por el manager. ¿Por qué un secreto aleatorio al reiniciar invalida los tokens antiguos? Porque no se pueden verificar con la nueva clave.

## Hemos conseguido · siguiente paso
{: #siguiente }

Ya podemos firmar tokens; falta un controlador que solicite autenticación y llame a JwtService.


---

[← Nivel anterior]({{ "/spring/leccionA2/05-jwt-login/01-que-es-jwt/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/05-jwt-login/03-emitir-token-y-login/" | relative_url }})
