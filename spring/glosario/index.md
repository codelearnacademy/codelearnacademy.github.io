---
layout: lesson
route: spring
title: Glosario de la ruta Spring
search_title: Glosario de la ruta Spring
search_description: Definiciones breves, con un ejemplo de PIXEL PLAY, de las palabras técnicas de la ruta Spring.
permalink: /spring/glosario/
lessons:
  - id: leccion-01
    title: "Lección 01"
  - id: leccion-02
    title: "Lección 02"
  - id: leccion-03
    title: "Lección 03"
  - id: leccion-04
    title: "Lección 04"
  - id: leccion-05
    title: "Lección 05"
  - id: leccion-06
    title: "Lección 06"
  - id: leccion-07
    title: "Lección 07"
  - id: leccion-08
    title: "Lección 08"
  - id: leccion-09
    title: "Lección 09"
  - id: leccion-a1
    title: "Lección A1"
  - id: leccion-a2
    title: "Lección A2"
  - id: leccion-a3
    title: "Lección A3"
---

# Glosario

Cada palabra tiene una definición en una frase y un ejemplo de la plataforma PIXEL PLAY.

## Lección 01 · Del acoplamiento a la inyección
{: #leccion-01 }

### Acoplamiento
{: #acoplamiento }

Grado en que una clase depende de los detalles de otra. Mucho acoplamiento hace difícil cambiarla.

Ejemplo: `CatalogoService` creaba su `NotificadorEmail` con `new`.

### Colaborador
{: #colaborador }

Objeto que otra clase usa para hacer su trabajo.

Ejemplo: El notificador es el colaborador del catálogo.

### Interfaz
{: #interfaz-java }

Contrato que dice qué métodos tiene un tipo, sin decir cómo se hacen.

Ejemplo: `Notificador` con `enviar(destinatario, mensaje)`.

### Inyección de dependencias
{: #inyeccion-de-dependencias }

Dar a un objeto sus colaboradores desde fuera, en lugar de que los cree él.

Ejemplo: `new CatalogoService(new NotificadorEmail())`.

### Inversión de control
{: #inversion-de-control }

La decisión de qué objetos se crean y cómo se conectan sale de la clase y pasa a otro sitio.

Ejemplo: `AppPixelPlay` decide el notificador; en la lección 02, Spring.

### Principio de inversión de dependencias
{: #dip }

Las clases importantes dependen de abstracciones (interfaces), no de clases concretas.

Ejemplo: `CatalogoService` depende de `Notificador`.

### Doble de prueba
{: #doble-de-prueba }

Objeto falso que sustituye a un colaborador real en una prueba.

Ejemplo: `NotificadorDePrueba` guarda los mensajes en una lista.

## Lección 02 · El contenedor de Spring
{: #leccion-02 }

### Spring Framework
{: #spring-framework }

Conjunto de librerías para Java cuyo núcleo es un contenedor que crea y conecta objetos.

Ejemplo: `spring-context` en el `pom.xml`.

### Contenedor
{: #contenedor }

Parte de Spring que crea los beans, les inyecta sus dependencias y los cierra.

Ejemplo: `AnnotationConfigApplicationContext`.

### ApplicationContext
{: #applicationcontext }

Interfaz del contenedor de Spring; se le piden los beans con `getBean`.

Ejemplo: `contexto.getBean(CatalogoService.class)`.

### Bean
{: #bean }

Objeto creado y gestionado por el contenedor de Spring.

Ejemplo: El catálogo, los notificadores y el contador.

### Escaneo de componentes
{: #escaneo-de-componentes }

Búsqueda automática de clases marcadas como componentes en un paquete.

Ejemplo: `@ComponentScan` en `ConfiguracionPixelPlay`.

### Dependencia transitiva
{: #dependencia-transitiva }

Librería que llega al proyecto porque otra la necesita.

Ejemplo: `spring-context` trae `spring-core` y `spring-beans`.

### Ámbito de un bean
{: #ambito-de-un-bean }

Cuántos objetos crea Spring de un bean: uno (singleton) o uno por petición (prototype).

Ejemplo: `@Scope("prototype")` en `ContadorPartidas`.

### Ciclo de vida
{: #ciclo-de-vida }

Momentos de la vida de un bean en los que Spring puede llamar a tus métodos: al crearse y al destruirse.

Ejemplo: `@PostConstruct` y `@PreDestroy` en el catálogo.

## Lección 03 · Spring Boot: crear y arrancar la API
{: #leccion-03 }

### Spring Boot
{: #spring-boot }

Proyecto que arranca y configura Spring con valores razonables y un servidor embebido.

Ejemplo: El proyecto `juegos`.

### Spring Initializr
{: #spring-initializr }

Web (start.spring.io) que genera el esqueleto de un proyecto Spring Boot.

Ejemplo: Group `aula`, artifact `juegos`.

### Starter
{: #starter }

Dependencia que reúne las librerías necesarias para una tarea.

Ejemplo: `spring-boot-starter-webmvc`.

### BOM
{: #bom }

Lista de versiones que funcionan juntas; el parent de Spring Boot la incluye.

Ejemplo: Por eso las dependencias no llevan `<version>`.

### Autoconfiguración
{: #autoconfiguracion }

Beans que Spring Boot crea solo según las librerías que encuentra en el proyecto.

Ejemplo: Si está Spring MVC, configura Tomcat y Jackson.

### Tomcat embebido
{: #tomcat-embebido }

Servidor web que va dentro del JAR de la aplicación.

Ejemplo: `Tomcat started on port 8080`.

### Propiedad
{: #propiedad }

Par nombre=valor que configura la aplicación desde fuera del código.

Ejemplo: `server.port=8080`.

### Perfil
{: #perfil }

Conjunto de propiedades que se activa por su nombre.

Ejemplo: `application-dev.properties` y `application-test.yml`.

### YAML
{: #yaml }

Formato de configuración que usa sangría en lugar de repetir prefijos.

Ejemplo: `pixelplay:` y debajo `  entorno: pruebas`.

## Lección 04 · HTTP y REST: entender una API
{: #leccion-04 }

### HTTP
{: #http }

Protocolo de petición y respuesta entre un cliente y un servidor web.

Ejemplo: `GET /api/juegos HTTP/1.1`.

### Cabecera
{: #cabecera }

Línea `Nombre: valor` con información sobre el mensaje.

Ejemplo: `Content-Type: application/json`.

### Content-Type
{: #content-type }

Cabecera que indica el formato del cuerpo.

Ejemplo: `application/json` o `application/problem+json`.

### JSON
{: #json }

Formato de texto para datos con objetos `{}` y listas `[]`.

Ejemplo: `{"id":2,"titulo":"Castillo de Bits"}`.

### Recurso
{: #recurso }

Cosa de la API que tiene su propia URL.

Ejemplo: `/api/juegos/2`.

### Colección
{: #coleccion }

Conjunto de recursos del mismo tipo con una URL.

Ejemplo: `/api/juegos`.

### Verbo HTTP
{: #verbo-http }

Lo que se quiere hacer con el recurso: GET, POST, PUT, PATCH, DELETE.

Ejemplo: `DELETE /api/juegos/3`.

### Seguro
{: #seguro }

Verbo que no cambia nada en el servidor.

Ejemplo: GET.

### Idempotente
{: #idempotente }

Verbo que, repetido, deja el servidor igual que hacerlo una vez.

Ejemplo: PUT y DELETE.

### Código de estado
{: #codigo-de-estado }

Número de tres cifras que resume el resultado.

Ejemplo: 201, 400, 404.

### curl
{: #curl }

Programa de terminal que lanza peticiones HTTP.

Ejemplo: `curl -i http://localhost:8080/api/juegos`.

### Swagger UI
{: #swagger-ui }

Página web que muestra el contrato de la API y permite probarla.

Ejemplo: http://localhost:8080/swagger-ui/index.html.

## Lección 05 · El controlador REST: consultar
{: #leccion-05 }

### Controlador REST
{: #controlador-rest }

Clase que recibe peticiones HTTP y devuelve datos.

Ejemplo: `JuegoController`.

### @RestController
{: #restcontroller }

Marca un controlador cuyos métodos devuelven datos (JSON), no páginas.

Ejemplo: Encima de `JuegoController`.

### @RequestMapping
{: #requestmapping }

Asocia una ruta a un controlador o a un método.

Ejemplo: `@RequestMapping("/api/juegos")`.

### @GetMapping
{: #getmapping }

Asocia un método a peticiones GET.

Ejemplo: `@GetMapping("/{id}")`.

### @PathVariable
{: #pathvariable }

Lee una parte variable de la ruta.

Ejemplo: `{id}` en `/api/juegos/{id}`.

### @RequestParam
{: #requestparam }

Lee un parámetro de consulta.

Ejemplo: `?genero=Aventura`.

### Capa
{: #capa }

Grupo de clases con una sola responsabilidad.

Ejemplo: Controlador, servicio y repositorio.

### @ResponseStatus
{: #responsestatus }

Indica el código que responde Spring cuando se lanza una excepción.

Ejemplo: `@ResponseStatus(HttpStatus.NOT_FOUND)`.

## Lección 06 · Crear juegos: DTO, 201 y validación
{: #leccion-06 }

### @RequestBody
{: #requestbody }

Indica que un parámetro se lee del cuerpo de la petición.

Ejemplo: `@RequestBody JuegoRequest peticion`.

### DTO
{: #dto }

Objeto que solo transporta datos entre la API y el cliente.

Ejemplo: `JuegoRequest` y `JuegoResponse`.

### Record
{: #record }

Clase de Java con componentes privados y finales, constructor y accesores generados.

Ejemplo: `record JuegoResponse(long id, String titulo, …)`.

### Mapper
{: #mapper }

Clase que traduce entre DTO y modelo.

Ejemplo: `JuegoMapper.aDominio(peticion)`.

### ResponseEntity
{: #responseentity }

Respuesta completa: código, cabeceras y cuerpo.

Ejemplo: `ResponseEntity.created(uri).body(r)`.

### Location
{: #location }

Cabecera con la URL del recurso creado.

Ejemplo: `Location: /api/juegos/4`.

### Bean Validation
{: #bean-validation }

Anotaciones estándar para validar datos.

Ejemplo: `@NotBlank`, `@Size`, `@PositiveOrZero`.

### @Valid
{: #valid }

Pide que se validen las anotaciones de un objeto.

Ejemplo: `@Valid @RequestBody JuegoRequest`.

### Expresión regular
{: #expresion-regular }

Patrón que describe la forma de un texto.

Ejemplo: `^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$`.

### @Pattern
{: #pattern }

Valida que un texto cumple una expresión regular.

Ejemplo: En el componente `genero`.

## Lección 07 · Modificar, borrar y errores coherentes
{: #leccion-07 }

### PUT
{: #put }

Verbo que sustituye un recurso entero.

Ejemplo: `PUT /api/juegos/2` con los cuatro campos.

### PATCH
{: #patch }

Verbo que cambia solo algunos campos de un recurso.

Ejemplo: `PATCH /api/juegos/1` con `{"precio":7.50}`.

### DELETE
{: #delete }

Verbo que borra un recurso.

Ejemplo: `DELETE /api/juegos/3`.

### @RestControllerAdvice
{: #restcontrolleradvice }

Clase cuyos manejadores de excepciones se aplican a todos los controladores.

Ejemplo: `ErroresRest`.

### @ExceptionHandler
{: #exceptionhandler }

Método que convierte una excepción en una respuesta.

Ejemplo: `@ExceptionHandler(ConflictoException.class)`.

### ProblemDetail
{: #problemdetail }

Formato estándar (RFC 9457) para las respuestas de error.

Ejemplo: `title`, `status`, `detail`, `instance`.

### ResponseEntityExceptionHandler
{: #responseentityexceptionhandler }

Clase de Spring que convierte sus propias excepciones (400, 405, 415…) en ProblemDetail.

Ejemplo: `ErroresRest extends ResponseEntityExceptionHandler`.

### 409 Conflict
{: #409-conflict }

Código para una petición válida que choca con el estado actual.

Ejemplo: Un título que ya existe.

## Lección 08 · Documentar y probar el contrato
{: #leccion-08 }

### OpenAPI
{: #openapi }

Formato estándar (JSON o YAML) que describe rutas, parámetros, cuerpos y respuestas de una API.

Ejemplo: `/v3/api-docs`.

### Contrato
{: #contrato }

Descripción de lo que una API acepta y devuelve.

Ejemplo: `openapi.json`.

### springdoc
{: #springdoc }

Librería que genera el contrato OpenAPI de una aplicación Spring y sirve Swagger UI.

Ejemplo: `springdoc-openapi-starter-webmvc-ui`.

### @Tag
{: #tag }

Agrupa operaciones en Swagger UI.

Ejemplo: `@Tag(name = "Juegos")`.

### @Operation
{: #operation }

Describe una operación con un resumen.

Ejemplo: `@Operation(summary = "Crea un juego")`.

### @ApiResponse
{: #apiresponse }

Documenta un código de respuesta de una operación.

Ejemplo: `@ApiResponse(responseCode = "409", …)`.

### @Schema
{: #schema }

Añade ejemplo y descripción a un campo o a un tipo.

Ejemplo: `@Schema(example = "Torre de Cristal")`.

### MockMvc
{: #mockmvc }

Herramienta de pruebas que lanza peticiones a Spring MVC sin servidor real.

Ejemplo: `mvc.perform(get("/api/juegos"))`.

## Lección 09 · Persistencia: ficheros, JDBC y JPA
{: #leccion-09 }

### Interfaz de repositorio
{: #interfaz-de-repositorio }

Contrato con las operaciones de guardar y consultar, sin decir dónde.

Ejemplo: `IJuegoRepository`.

### Validación de entrada
{: #validacion-de-entrada }

Comprobar los datos que llegan antes de usarlos; si no son válidos, la API responde 400.

Ejemplo: `@Valid`, `@Pattern`, `@Positive`.

### Mapper static
{: #mapper-static }

Clase con constructor privado y métodos static que traducen un objeto en otro.

Ejemplo: `JuegoMapper.aDominio(peticion)`.

### Modelo de dominio
{: #modelo-de-dominio }

La clase que representa el concepto del negocio, sin HTTP ni almacenamiento.

Ejemplo: `Juego`.

### Caché en memoria
{: #cache-en-memoria }

Copia de los datos en una lista para no leer el fichero en cada consulta.

Ejemplo: `entities` en `AbstractFileRepository`.

### JdbcClient
{: #jdbcclient }

Cliente de Spring para ejecutar SQL con parámetros sin abrir ni cerrar conexiones.

Ejemplo: `jdbc.sql("…").param(id).query(…)`.

### RETURNING
{: #returning }

Cláusula SQL que devuelve las filas insertadas o cambiadas.

Ejemplo: `INSERT … RETURNING id`.

### Entidad JPA
{: #entidad-jpa }

Clase anotada con `@Entity` que corresponde a una tabla.

Ejemplo: `JuegoEntity` → `juegos`.

### Clave ajena
{: #clave-ajena }

Columna que apunta a la clave primaria de otra tabla.

Ejemplo: `juegos.desarrolladora_id`.

### Relación 1 a N
{: #relacion-1-a-n }

Una fila se relaciona con muchas de otra tabla.

Ejemplo: Una desarrolladora → muchos juegos.

### Transacción
{: #transaccion }

Grupo de operaciones que se guardan juntas o no se guarda ninguna.

Ejemplo: `@Transactional`.

### Consulta derivada
{: #consulta-derivada }

Método de Spring Data cuyo nombre se convierte en una consulta.

Ejemplo: `findByNombre(String nombre)`.

## Lección A1 · Pruebas automáticas
{: #leccion-a1 }

### Prueba unitaria
{: #prueba-unitaria }

Prueba de una clase sola, sin arrancar Spring.

Ejemplo: `JuegoServicioTest`.

### Mock
{: #mock }

Doble de prueba al que se le dice qué devolver con `when(…).thenReturn(…)`.

Ejemplo: `@MockitoBean JuegoServicio`.

### assertThrows
{: #assertthrows }

Comprueba que un código lanza una excepción.

Ejemplo: `assertThrows(ConflictoException.class, …)`.

### Prueba de capa
{: #prueba-de-capa }

Prueba en la que Spring crea solo una parte de la aplicación.

Ejemplo: `@WebMvcTest`, `@DataJpaTest`.

### Prueba de integración
{: #prueba-de-integracion }

Prueba con la aplicación entera funcionando.

Ejemplo: `ApiIntegracionTest`.

### Testcontainers
{: #testcontainers }

Librería que arranca servicios en Docker durante las pruebas.

Ejemplo: Un PostgreSQL 17 para `PostgresContenedorTest`.

## Lección A2 · Seguridad de la API
{: #leccion-a2 }

### Autenticación
{: #autenticacion }

Comprobar quién hace la petición.

Ejemplo: Usuario y clave por HTTP Basic.

### Autorización
{: #autorizacion }

Decidir si quien hace la petición puede hacerla.

Ejemplo: Solo ADMIN borra.

### Spring Security
{: #spring-security }

Proyecto de Spring que añade autenticación y autorización con una cadena de filtros.

Ejemplo: `spring-boot-starter-security`.

### Hash
{: #hash }

Resultado de una función de un solo sentido: no se puede volver a la clave.

Ejemplo: `$2a$10$…`.

### BCrypt
{: #bcrypt }

Algoritmo de hash para claves, lento a propósito y con sal.

Ejemplo: `new BCryptPasswordEncoder()`.

### HTTP Basic
{: #http-basic }

Autenticación que envía usuario y clave en la cabecera `Authorization` en cada petición.

Ejemplo: `curl -u ana:ana123`.

### Sin sesión
{: #sin-sesion }

La API no recuerda a nadie entre peticiones.

Ejemplo: `SessionCreationPolicy.STATELESS`.

### Rol
{: #rol }

Grupo de permisos de un usuario.

Ejemplo: `JUGADOR`, `ADMIN`.

### 401 Unauthorized
{: #401-unauthorized }

Código para una petición sin credenciales válidas.

Ejemplo: POST sin `-u`.

### 403 Forbidden
{: #403-forbidden }

Código para un usuario autenticado sin permiso.

Ejemplo: DELETE como ana.

## Lección A3 · Configurar, observar y desplegar
{: #leccion-a3 }

### Configuración externa
{: #configuracion-externa }

Valores que se dan a la aplicación desde fuera del JAR.

Ejemplo: Variables de entorno, argumentos.

### Variable de entorno
{: #variable-de-entorno }

Valor que el sistema operativo o Docker da a un programa.

Ejemplo: `PIXELPLAY_ADMIN_CLAVE`.

### Secreto
{: #secreto }

Valor que no puede aparecer en el código ni en el repositorio.

Ejemplo: Claves de usuarios y de la base de datos.

### @ConfigurationProperties
{: #configurationproperties }

Enlaza un grupo de propiedades con un record o una clase.

Ejemplo: `UsuariosProperties`.

### Actuator
{: #actuator }

Módulo de Spring Boot que publica información de la aplicación en `/actuator`.

Ejemplo: `/actuator/health`.

### Micrometer
{: #micrometer }

Librería de métricas que usa Spring Boot.

Ejemplo: El Gauge `pixelplay.juegos`.

### Imagen Docker
{: #imagen-docker }

Paquete con el sistema mínimo, Java y la aplicación, listo para ejecutarse.

Ejemplo: `docker compose up --build`.

### Docker Compose
{: #docker-compose }

Herramienta que arranca varios contenedores juntos desde un archivo.

Ejemplo: `compose.yaml` con db y api.

### Healthcheck
{: #healthcheck }

Orden que Docker ejecuta para saber si un contenedor está listo.

Ejemplo: `pg_isready`.

### Integración continua
{: #integracion-continua }

Compilar y probar automáticamente cada cambio que se sube.

Ejemplo: GitHub Actions con `mvn -B test`.
