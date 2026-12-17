---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.2.1 · Spring Security por defecto
search_title: Spring · A2.2.1 · Spring Security por defecto
search_description: Spring Security por defecto en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/02-spring-security/01-spring-security-por-defecto/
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

# Spring Security por defecto

<div class="cla-badges"><span class="cla-badge">Nivel 2.1</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-00-inicio.zip]({{ "/assets/proyectos/spring/A2-00-inicio.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Nuestra política aún no se cumple. ¿Podemos añadir una barrera común sin repetir un `if` en cada controlador?

## Comprende el concepto
{: #comprende }

Spring Security funciona con una **cadena de filtros** que procesa las peticiones antes de Spring MVC. Spring Boot configura una seguridad predeterminada si encuentra la dependencia y no has definido tu propia configuración. Normalmente crea el usuario `user` con contraseña generada y permite autenticación por formulario o HTTP Basic según la negociación de contenido. **No es todavía el contrato REST final.**

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-2-1.svg' | relative_url }}" alt="La seguridad se incorpora antes de los controladores." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>La seguridad se incorpora antes de los controladores.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Detén la aplicación. Abre `pom.xml` y añade esta dependencia dentro de `<dependencies>` (no dentro de `<build>`):

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>
```
2. Recarga Maven en el IDE. No crees clases Java nuevas. Arranca otra vez.
3. Abre Swagger en una ventana privada nueva. Busca en la consola `Using generated security password:`. Usa `user` y la contraseña de esa ejecución en la pantalla de login o diálogo que aparezca. **No copies esa contraseña a los apuntes ni al repositorio Git.**
4. Observa que, sin tocar `JuegoController`, ya existe una barrera. La contraseña puede cambiar al reiniciar.

La dependencia activa la infraestructura de filtros y el proveedor de usuarios por defecto. Tu aplicación no está implementando manualmente esos filtros.

## Comprueba en Swagger
{: #comprueba }

Sin credenciales, el navegador puede redirigir a `/login` (302), mientras una petición que negocia JSON puede obtener 401. Al autenticarte, podrás consultar Swagger y GET. Las escrituras pueden quedar bloqueadas por CSRF. **No desactives CSRF para resolver esta primera observación.**

Si no aparece el login, abre otra ventana privada y asegúrate de que estás en la etapa 01, no en la 00.

## Reflexiona y justifica
{: #reflexiona }

¿Qué clase del CRUD hemos modificado? Ninguna. ¿Por qué cambia el acceso? La petición atraviesa filtros registrados por Spring Boot antes de llegar al controlador.

## Hemos conseguido · siguiente paso
{: #siguiente }

La documentación está protegida y el mecanismo de login por defecto no se ajusta a nuestro laboratorio REST. Vamos a controlar qué rutas son públicas.

**Punto de control:** [A2-01-security.zip]({{ "/assets/proyectos/spring/A2-01-security.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/01-conceptos/01-autenticacion-y-autorizacion/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/02-spring-security/02-http-basic-sin-sesion/" | relative_url }})
