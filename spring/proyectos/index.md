---
layout: route
route: spring
title: Proyectos de aula de Spring
permalink: /spring/proyectos/
---

# Proyectos de aula

Cada lección trae su proyecto de inicio, con huecos `TODO` numerados y un comprobador que dice qué falta y dónde mirar. Las sublecciones traen además un ZIP de partida para reengancharse.

| Lección | Práctica | Proyecto de inicio | Cómo se comprueba |
|---|---|---|---|
| [01 · Del acoplamiento a la inyección]({{ '/spring/leccion01/' | relative_url }}) | Avisos de lanzamiento | [01-avisos-inicio.zip]({{ '/assets/proyectos/spring/01-avisos-inicio.zip' | relative_url }}) | java comprobar/ComprobarInyeccion.java |
| [02 · El contenedor de Spring]({{ '/spring/leccion02/' | relative_url }}) | Contexto de avisos | [02-contexto-inicio.zip]({{ '/assets/proyectos/spring/02-contexto-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarContexto |
| [03 · Spring Boot: crear y arrancar la API]({{ '/spring/leccion03/' | relative_url }}) | Arranque de la API de juegos | [03-juegos-inicio.zip]({{ '/assets/proyectos/spring/03-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarArranque |
| [04 · HTTP y REST: entender una API]({{ '/spring/leccion04/' | relative_url }}) | Cuaderno de predicciones | [04-api-completa.zip]({{ '/assets/proyectos/spring/04-api-completa.zip' | relative_url }}) | ./peticiones.sh |
| [05 · El controlador REST: consultar]({{ '/spring/leccion05/' | relative_url }}) | Consultar juegos | [05-juegos-inicio.zip]({{ '/assets/proyectos/spring/05-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarLeccion05 |
| [06 · Crear juegos: DTO, 201 y validación]({{ '/spring/leccion06/' | relative_url }}) | Crear y validar juegos | [06-juegos-inicio.zip]({{ '/assets/proyectos/spring/06-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarLeccion06 |
| [07 · Modificar, borrar y errores coherentes]({{ '/spring/leccion07/' | relative_url }}) | CRUD y errores | [07-juegos-inicio.zip]({{ '/assets/proyectos/spring/07-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarLeccion07 |
| [08 · Documentar y probar el contrato]({{ '/spring/leccion08/' | relative_url }}) | Contrato de la API | [08-juegos-inicio.zip]({{ '/assets/proyectos/spring/08-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarLeccion08 |
| [09 · Persistencia: ficheros, JDBC y JPA]({{ '/spring/leccion09/' | relative_url }}) | Seis almacenamientos | [09-juegos-inicio.zip]({{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }}) | mvn test |
| [A1 · Pruebas automáticas]({{ '/spring/leccionA1/' | relative_url }}) | Tus pruebas | [A1-juegos-inicio.zip]({{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest='JuegoServicioTest,JuegoControllerWebTest,JuegoJpaRepositoryTest,ApiIntegracionTest' |
| [A2 · Seguridad de la API]({{ '/spring/leccionA2/' | relative_url }}) | API protegida | [A2-juegos-inicio.zip]({{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarSeguridad |
| [A3 · Configurar, observar y desplegar]({{ '/spring/leccionA3/' | relative_url }}) | Lista para desplegar | [A3-juegos-inicio.zip]({{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }}) | mvn test -Dtest=ComprobarDespliegue |

## ZIP de partida de las sublecciones

- [01.2 · Interfaces e inyección a mano]({{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/' | relative_url }}): [01-avisos-inicio.zip]({{ '/assets/proyectos/spring/01-avisos-inicio.zip' | relative_url }})
- [02.2 · Declarar beans]({{ '/spring/leccion02/02-declarar-beans/' | relative_url }}): [02-contexto-inicio.zip]({{ '/assets/proyectos/spring/02-contexto-inicio.zip' | relative_url }})
- [02.3 · Elegir y gestionar beans]({{ '/spring/leccion02/03-elegir-y-gestionar-beans/' | relative_url }}): [02-contexto-inicio.zip]({{ '/assets/proyectos/spring/02-contexto-inicio.zip' | relative_url }})
- [03.2 · Cómo arranca]({{ '/spring/leccion03/02-como-arranca/' | relative_url }}): [03-juegos-inicio.zip]({{ '/assets/proyectos/spring/03-juegos-inicio.zip' | relative_url }})
- [03.3 · Configuración y perfiles]({{ '/spring/leccion03/03-configuracion-y-perfiles/' | relative_url }}): [03-juegos-inicio.zip]({{ '/assets/proyectos/spring/03-juegos-inicio.zip' | relative_url }})
- [04.3 · Probar una API]({{ '/spring/leccion04/03-probar-una-api/' | relative_url }}): [04-api-completa.zip]({{ '/assets/proyectos/spring/04-api-completa.zip' | relative_url }})
- [05.2 · Consultar]({{ '/spring/leccion05/02-consultar/' | relative_url }}): [05-juegos-inicio.zip]({{ '/assets/proyectos/spring/05-juegos-inicio.zip' | relative_url }})
- [06.2 · Responder bien]({{ '/spring/leccion06/02-responder-bien/' | relative_url }}): [06-juegos-inicio.zip]({{ '/assets/proyectos/spring/06-juegos-inicio.zip' | relative_url }})
- [06.3 · Validar]({{ '/spring/leccion06/03-validar/' | relative_url }}): [06-juegos-inicio.zip]({{ '/assets/proyectos/spring/06-juegos-inicio.zip' | relative_url }})
- [07.2 · Errores coherentes]({{ '/spring/leccion07/02-errores-coherentes/' | relative_url }}): [07-juegos-inicio.zip]({{ '/assets/proyectos/spring/07-juegos-inicio.zip' | relative_url }})
- [07.3 · Errores del cliente y reglas]({{ '/spring/leccion07/03-errores-del-cliente-y-reglas/' | relative_url }}): [07-juegos-inicio.zip]({{ '/assets/proyectos/spring/07-juegos-inicio.zip' | relative_url }})
- [08.2 · Detallar el contrato]({{ '/spring/leccion08/02-detallar-el-contrato/' | relative_url }}): [08-juegos-inicio.zip]({{ '/assets/proyectos/spring/08-juegos-inicio.zip' | relative_url }})
- [08.3 · Probar el contrato]({{ '/spring/leccion08/03-probar-el-contrato/' | relative_url }}): [08-juegos-inicio.zip]({{ '/assets/proyectos/spring/08-juegos-inicio.zip' | relative_url }})
- [09.1 · Capas, perfiles y mappers]({{ '/spring/leccion09/01-capas-perfiles-y-mappers/' | relative_url }}): [09-juegos-inicio.zip]({{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }})
- [09.2 · Ficheros]({{ '/spring/leccion09/02-ficheros/' | relative_url }}): [09-juegos-inicio.zip]({{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }})
- [09.3 · JDBC]({{ '/spring/leccion09/03-jdbc/' | relative_url }}): [09-juegos-inicio.zip]({{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }})
- [09.4 · JPA con tres tablas]({{ '/spring/leccion09/04-jpa-con-tres-tablas/' | relative_url }}): [09-juegos-inicio.zip]({{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }})
- [09.5 · Comparar y elegir]({{ '/spring/leccion09/05-comparar-y-elegir/' | relative_url }}): [09-juegos-inicio.zip]({{ '/assets/proyectos/spring/09-juegos-inicio.zip' | relative_url }})
- [A1.1 · Probar el servicio]({{ '/spring/leccionA1/01-probar-el-servicio/' | relative_url }}): [A1-juegos-inicio.zip]({{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }})
- [A1.2 · Probar con Spring]({{ '/spring/leccionA1/02-probar-con-spring/' | relative_url }}): [A1-juegos-inicio.zip]({{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }})
- [A1.3 · Integración]({{ '/spring/leccionA1/03-integracion/' | relative_url }}): [A1-juegos-inicio.zip]({{ '/assets/proyectos/spring/A1-juegos-inicio.zip' | relative_url }})
- [A2.1 · Conceptos]({{ '/spring/leccionA2/01-conceptos/' | relative_url }}): [A2-juegos-inicio.zip]({{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }})
- [A2.2 · Usuarios]({{ '/spring/leccionA2/02-usuarios/' | relative_url }}): [A2-juegos-inicio.zip]({{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }})
- [A2.3 · Seguridad para APIs]({{ '/spring/leccionA2/03-seguridad-para-apis/' | relative_url }}): [A2-juegos-inicio.zip]({{ '/assets/proyectos/spring/A2-juegos-inicio.zip' | relative_url }})
- [A3.1 · Configuración externa]({{ '/spring/leccionA3/01-configuracion-externa/' | relative_url }}): [A3-juegos-inicio.zip]({{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }})
- [A3.2 · Observar]({{ '/spring/leccionA3/02-observar/' | relative_url }}): [A3-juegos-inicio.zip]({{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }})
- [A3.3 · Contenedores]({{ '/spring/leccionA3/03-contenedores/' | relative_url }}): [A3-juegos-inicio.zip]({{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }})
- [A3.4 · CI/CD]({{ '/spring/leccionA3/04-ci-cd/' | relative_url }}): [A3-juegos-inicio.zip]({{ '/assets/proyectos/spring/A3-juegos-inicio.zip' | relative_url }})
