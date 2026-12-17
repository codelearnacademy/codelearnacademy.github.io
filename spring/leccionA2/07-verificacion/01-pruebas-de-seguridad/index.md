---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.7.1 · Verificamos con Swagger y construimos pruebas automáticas
search_title: Spring · A2.7.1 · Verificamos con Swagger y construimos pruebas automáticas
search_description: Verificamos con Swagger y construimos pruebas automáticas en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/07-verificacion/01-pruebas-de-seguridad/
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

# Verificamos con Swagger y construimos pruebas automáticas

<div class="cla-badges"><span class="cla-badge">Nivel 7.1</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-06-jwt-seguridad.zip]({{ "/assets/proyectos/spring/A2-06-jwt-seguridad.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

La API parece funcionar. ¿Cómo sabemos que una futura modificación no deja GET público o permite que Ana borre un juego? No basta con probar el camino feliz.

## Comprende el concepto
{: #comprende }

Una prueba positiva demuestra que una operación permitida funciona. Una **prueba negativa** intenta una operación que debe rechazarse y comprueba el código exacto. MockMvc ejecuta la cadena de filtros y controladores en el contexto de prueba sin necesitar un navegador ni un servidor externo. No desactives filtros en las pruebas que pretendan validar seguridad. Las pruebas unitarias del servicio pueden seguir aisladas porque no tienen ese objetivo.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-7-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-7-1.svg' | relative_url }}" alt="Las pruebas negativas son esenciales: el fallo de seguridad puede ser un 200." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Las pruebas negativas son esenciales: el fallo de seguridad puede ser un 200.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Antes de programar pruebas, registra en `politica-seguridad.md` los resultados de la matriz final:

{% include a2-matriz-permisos.md %}

2. Con perfil memoria, prueba desde Swagger: GET sin token, login correcto, contraseña incorrecta, GET con Ana, POST/PUT/DELETE con Ana y con Admin; después pega `no-es-un-jwt` en Authorize y prueba GET. Con perfil jpa comprueba la reseña y su autor. Para probar caducidad puedes reducir temporalmente `pixelplay.jwt.expiracionSegundos`, reiniciar, obtener token nuevo y esperar a que caduque **más el margen de reloj del validador**. Restaura 900 al terminar.
3. Crea `src/test/java/ies/puesto/juegos/comprobador/ComprobarSeguridad.java`. Empieza con la estructura que sigue, que utiliza el login real y comprueba GET sin token y con JWT:

```java
package ies.puesto.juegos.comprobador;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.http.MediaType;
import tools.jackson.databind.ObjectMapper;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = "spring.datasource.url=jdbc:sqlite::memory:")
@AutoConfigureMockMvc
@ActiveProfiles("memoria")
class ComprobarSeguridad {
    @Autowired MockMvc mvc;

    @Test void catalogoRequiereToken() throws Exception {
        mvc.perform(get("/api/juegos"))
            .andExpect(status().isUnauthorized());
        var respuesta = mvc.perform(post("/api/auth/login")
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"nombreUsuario\":\"ana\",\"contrasena\":\"ana123\"}"))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        var token = new ObjectMapper().readTree(respuesta).get("token").asString();
        mvc.perform(get("/api/juegos").header("Authorization", "Bearer " + token))
            .andExpect(status().isOk());
        mvc.perform(delete("/api/juegos/1").header("Authorization", "Bearer " + token))
            .andExpect(status().isForbidden());
    }
}
```
`@SpringBootTest` arranca el contexto, `@AutoConfigureMockMvc` configura el cliente de prueba con filtros, `@ActiveProfiles` selecciona el repositorio de juegos y `andExpect` expresa la condición esperada. Ejecuta `mvn test -Dtest=ComprobarSeguridad` desde la raíz.

4. Amplía la prueba: crea un juego de prueba como Admin, verifica 201, intenta modificarlo y borrarlo como Ana (403), hazlo como Admin (200/204). Comprueba login incorrecto y token alterado (401). No cambies las aserciones para ocultar un fallo.
5. En el punto final se incluye la versión ampliada de `ComprobarSeguridad.java` (nueve métodos de prueba) y `ResenasSeguridadTest.java`, además de los comprobadores de negocio y persistencia de v3. Descarga el punto final, revisa los archivos y compara tus casos. Si copias las pruebas finales a tu proyecto, **sustituye** la clase de ejemplo anterior, no mantengas dos clases con el mismo nombre. Reemplaza la prueba provisional `EtapaSeguridadTest` por la suite final o añade las pruebas a tu proyecto sin duplicarlas.
6. Ejecuta en la referencia final:

```bash
mvn clean test
mvn test
mvn test -Dtest=ComprobarSeguridad,ResenasSeguridadTest
```
La segunda ejecución comprueba que las pruebas no dependen de datos persistidos de la primera. El comprobador final usa bases SQLite temporales en los contextos que las necesitan; los tokens se crean durante cada ejecución.

## Comprueba en Swagger
{: #comprueba }

Esperamos que los casos de seguridad pasen en la implementación final. Los comprobadores de persistencia solo se incorporan al final para evitar pruebas JWT en proyectos aún sin JWT. Si una prueba falla, identifica si es 401 (autenticación), 403 (autorización/otra protección), 400 (validación), 404 (recurso/ruta) o un error de arranque. No reportes resultados verdes si no has ejecutado Maven.

**Reto:** escribe una prueba que firme un JWT con audiencia incorrecta usando el encoder de pruebas del servidor y comprueba 401. La clase final muestra cómo hacerlo con `JwtClaimsSet`; hazlo solo con claves de laboratorio, no con tokens de terceros.

## Reflexiona y justifica
{: #reflexiona }

¿Por qué probar solo un GET correcto no demuestra que la API está protegida? Puede devolver 200 incluso sin token si una regla fue demasiado permisiva. ¿Qué prueba detecta mejor un `permitAll` accidental? GET anónimo → 401.

## Hemos conseguido · siguiente paso
{: #siguiente }

La implementación cumple el contrato del aula. Veamos qué medidas faltan para una API que vaya a Internet.

**Punto de control:** [A2-07-final.zip]({{ "/assets/proyectos/spring/A2-07-final.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/06-jwt-seguridad/03-identidad-y-resenas/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/07-verificacion/02-buenas-practicas-y-reto/" | relative_url }})
