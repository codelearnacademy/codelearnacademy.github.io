---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: 'Seguridad de la API: construcción progresiva'
search_title: 'Spring · Seguridad de la API: construcción progresiva'
search_description: Construye la seguridad de PIXEL PLAY paso a paso, desde una API abierta hasta JWT.
permalink: /spring/leccionA2/
lessons:
- id: que-vas-a-conseguir
  title: Qué vas a conseguir
- id: metodo
  title: Cómo vamos a aprender
- id: mapa-visual
  title: Mapa visual
- id: sublecciones
  title: Sublecciones
- id: practica-guiada
  title: Proyectos de referencia
- id: politica
  title: Política final de acceso
- id: arquitectura
  title: Arquitectura de seguridad
- id: evaluacion
  title: Evaluación
- id: fuentes
  title: Documentación de referencia
---

<section class="cla-lesson-overview" markdown="0">
<div class="cla-lesson-kicker">Lección A2 · Ampliación · Seguridad de PIXEL PLAY</div>
<h1>Seguridad de la API REST: construimos paso a paso</h1>
<p class="cla-lesson-intro">Comenzamos con una API que funciona pero no es segura. Observamos cada problema y añadimos el componente que lo resuelve hasta disponer de una API JWT protegida.</p>
<div class="cla-lesson-stats"><div class="cla-lesson-stat"><strong>7 sublecciones</strong><span>16 niveles</span></div><div class="cla-lesson-stat"><strong>8 puntos de control</strong><span>Proyectos de referencia</span></div><div class="cla-lesson-stat"><strong>Swagger</strong><span>Cliente REST del aula</span></div></div></section>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

Aprenderás a diferenciar autenticación de autorización, crear usuarios propios, almacenar hashes BCrypt, emitir y verificar JWT, aplicar mínimo privilegio, proteger incluso las consultas GET y demostrarlo con pruebas. **No empezarás con todas las clases de seguridad creadas.** Las irás construyendo al descubrir por qué las necesitas.

**Requisitos:** lección 09 completada y A1 recomendable, Java 21 y Maven 3.9. Utiliza el proyecto inicial de esta lección (adaptado a los mismos paquetes de v3). Todos los perfiles de persistencia del catálogo se conservan; las reseñas requieren `jpa`. La aplicación de aula está ligada a localhost.

## Cómo vamos a aprender
{: #metodo }

1. **Observa** qué sucede al ejecutar la API.
2. **Reflexiona** sobre el problema.
3. **Comprende** el concepto que lo resuelve.
4. **Construye** el archivo o fragmento indicado.
5. **Visualiza** el flujo y la responsabilidad de las clases.
6. **Comprueba** en Swagger; predice antes de ejecutar.
7. **Avanza** cuando puedas explicar el resultado.

Trabaja en **una copia acumulativa** de `A2-00-inicio`. Los proyectos siguientes son puntos de recuperación y referencia, no tareas para copiar en bloque. Las etapas intermedias no son aplicaciones aptas para producción. No pruebes APIs ajenas ni utilices datos reales.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/mapa.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/mapa.svg' | relative_url }}" alt="Siete etapas de aprendizaje: API abierta, filtros, usuarios, autenticación, emisión de JWT, validación y autorización, verificación." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Siete etapas de aprendizaje: API abierta, filtros, usuarios, autenticación, emisión de JWT, validación y autorización, verificación.</p></details>
</figure>

## Sublecciones
{: #sublecciones }

<div class="cla-content-map">
<a href="{{ '/spring/leccionA2/01-conceptos/' | relative_url }}"><span aria-hidden="true">1</span><strong>Nuestra API no es segura</strong><em>2 niveles</em></a>
<a href="{{ '/spring/leccionA2/02-spring-security/' | relative_url }}"><span aria-hidden="true">2</span><strong>Incorporamos Spring Security</strong><em>2 niveles</em></a>
<a href="{{ '/spring/leccionA2/03-usuarios-memoria/' | relative_url }}"><span aria-hidden="true">3</span><strong>Creamos nuestros usuarios</strong><em>2 niveles</em></a>
<a href="{{ '/spring/leccionA2/04-autenticacion/' | relative_url }}"><span aria-hidden="true">4</span><strong>Enseñamos a Spring a autenticar</strong><em>2 niveles</em></a>
<a href="{{ '/spring/leccionA2/05-jwt-login/' | relative_url }}"><span aria-hidden="true">5</span><strong>Obtenemos una credencial temporal</strong><em>3 niveles</em></a>
<a href="{{ '/spring/leccionA2/06-jwt-seguridad/' | relative_url }}"><span aria-hidden="true">6</span><strong>Protegemos la API con JWT</strong><em>3 niveles</em></a>
<a href="{{ '/spring/leccionA2/07-verificacion/' | relative_url }}"><span aria-hidden="true">7</span><strong>Demostramos la seguridad</strong><em>2 niveles</em></a>
</div>

## Proyectos de referencia
{: #practica-guiada }

**Descarga primero:** [A2-00-inicio.zip]({{ "/assets/proyectos/spring/A2-00-inicio.zip" | relative_url }}).

| Punto | Proyecto | Qué hemos construido | Qué observar |
|---|---|---|---|
| 00 | [A2-00-inicio.zip]({{ "/assets/proyectos/spring/A2-00-inicio.zip" | relative_url }}) | API abierta | GET anónimo 200 |
| 01 | [A2-01-security.zip]({{ "/assets/proyectos/spring/A2-01-security.zip" | relative_url }}) | Autoconfiguración | Login o 401 sin credenciales |
| 02 | [A2-02-basic.zip]({{ "/assets/proyectos/spring/A2-02-basic.zip" | relative_url }}) | Swagger público; solo lecturas | GET Basic 200 |
| 03 | [A2-03-usuarios.zip]({{ "/assets/proyectos/spring/A2-03-usuarios.zip" | relative_url }}) | Hashes BCrypt; usuario temporal | Ana aún 401 |
| 04 | [A2-04-autenticacion.zip]({{ "/assets/proyectos/spring/A2-04-autenticacion.zip" | relative_url }}) | Adaptador y proveedor | Ana / Admin GET 200 |
| 05 | [A2-05-jwt-login.zip]({{ "/assets/proyectos/spring/A2-05-jwt-login.zip" | relative_url }}) | Emisión; catálogo cerrado | Login 200, GET 401 |
| 06 | [A2-06-jwt-seguridad.zip]({{ "/assets/proyectos/spring/A2-06-jwt-seguridad.zip" | relative_url }}) | Decoder, reglas y Swagger | GET 200 con JWT; Ana no gestiona catálogo |
| 07 | [A2-07-final.zip]({{ "/assets/proyectos/spring/A2-07-final.zip" | relative_url }}) | Pruebas y buenas prácticas | Matriz de seguridad completa |

Descomprime el punto que corresponda en un directorio distinto. Desde la raíz ejecuta `mvn spring-boot:run`. Entra en [Swagger local](http://localhost:8080/swagger-ui/index.html). Detén la aplicación anterior antes de arrancar otra. Usa `Ctrl+C` y limpia Authorize al cambiar de etapa.

**Credenciales de aula desde el punto 04:** `ana / ana123` (JUGADOR) y `admin / admin123` (ADMIN). Antes, consulta el nivel correspondiente. Las contraseñas de demostración no deben usarse en producción.

## Política final de acceso
{: #politica }

{% include a2-matriz-permisos.md %}

Durante Basic las escrituras están deliberadamente cerradas y CSRF permanece activo. Tras el login-only, el catálogo se mantiene cerrado hasta activar Bearer. Esta progresión evita permisos accidentales.

## Arquitectura de seguridad
{: #arquitectura }

En el proyecto final distinguimos tres momentos. No existe una única secuencia global de llamadas entre todas las clases:

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-1-arranque.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-1-arranque.svg' | relative_url }}" alt="Inicialización conceptual de beans y usuarios en memoria." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Inicialización conceptual de beans y usuarios en memoria.</p></details>
</figure>

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-2-login.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-2-login.svg' | relative_url }}" alt="Autenticación con credenciales y emisión JWT." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Autenticación con credenciales y emisión JWT.</p></details>
</figure>

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/fase-3-acceso-jwt.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/fase-3-acceso-jwt.svg' | relative_url }}" alt="Validación y autorización de una petición con JWT." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Validación y autorización de una petición con JWT.</p></details>
</figure>

| Clase propia | Cuándo actúa | Función |
|---|---|---|
| `Usuario`, `InMemoryUsuarioRepository` | Al guardar y buscar usuarios | Modelo y almacenamiento |
| `UsuariosIniciales` | Arranque | Crea las cuentas con hash BCrypt |
| `SecurityConfig` | Configuración de beans | Registra encoder de contraseñas, manager, conversor y cadena |
| `UsuarioDetailsService` | Autenticación con contraseña | Adapta el usuario a UserDetails |
| `JwtConfig` | Configuración de beans | Clave, JwtEncoder y JwtDecoder |
| `JwtService` | Login válido | Firma token con claims |
| `AuthController` | POST login | Autentica y devuelve TokenResponse |
| `JuegoController`, `ResenaController` | Petición autorizada | Ejecutan negocio; reseñas usan Principal |
| `OpenApiConfig` | Documentación | Declara Basic primero, Bearer al final |

Los filtros y proveedores de Spring Security se encargan de la seguridad en tiempo de petición; los controladores no validan JWT a mano.

## Evaluación
{: #evaluacion }

**Entrega:** código construido, matriz de resultados, capturas sin credenciales, pruebas ejecutadas y explicación de las tres fases.

| Criterio | Peso | Evidencia |
|---|---:|---|
| Descubrimiento y seguridad inicial | 15 % | Explica API abierta, filtros, Basic y CSRF |
| Usuarios y autenticación | 20 % | Hash BCrypt, repositorio, adaptador y proveedor |
| JWT y login | 20 % | Claims, firma, login 200/401/400, no-store |
| Validación y autorización | 25 % | Matriz, fallo cerrado, reseñas sin suplantación |
| Verificación y defensa | 20 % | Pruebas positivas y negativas; justifica medidas de producción |

La evaluación no consiste en memorizar nombres de clases. Debes poder explicar **qué problema resolviste, qué cambiaste, cómo lo comprobaste y qué ocurriría si eliminaras esa protección**. Si una comprobación no se ejecutó, indícalo expresamente.

## Documentación de referencia
{: #fuentes }

Consulta la referencia oficial para profundizar, manteniendo las versiones del `pom.xml` del proyecto:

- [Spring Boot · seguridad web](https://docs.spring.io/spring-boot/reference/web/spring-security.html)
- [Spring Security · DaoAuthenticationProvider](https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/dao-authentication-provider.html)
- [Spring Security · almacenamiento de contraseñas](https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html)
- [Spring Security · Resource Server JWT](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html)
- [Spring Security · autorización de peticiones](https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html)
- [Spring Security · CSRF](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html)
- [OWASP API Security Top 10](https://owasp.org/API-Security/)
