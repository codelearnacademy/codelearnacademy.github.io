---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.1.1 · Una API que funciona, pero no es segura
search_title: Spring · A2.1.1 · Una API que funciona, pero no es segura
search_description: Una API que funciona, pero no es segura en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/01-conceptos/01-api-sin-seguridad/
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

# Una API que funciona, pero no es segura

<div class="cla-badges"><span class="cla-badge">Nivel 1.1</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-00-inicio.zip]({{ "/assets/proyectos/spring/A2-00-inicio.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Tenemos una aplicación capaz de gestionar videojuegos. **Funcionar no significa ser segura.** ¿Qué impide que un cliente desconocido elimine un juego? Antes de leer ninguna clase de seguridad, vamos a comprobarlo con datos de prueba.

## Comprende el concepto
{: #comprende }

Una API REST recibe peticiones HTTP. El controlador traduce la petición al servicio; el repositorio guarda los datos. En el proyecto inicial no hay una barrera de autenticación. **La validación de datos no es control de acceso:** un JSON válido puede proceder de cualquiera. Que GET sea de lectura tampoco significa que sea público.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-1-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-1-1.svg' | relative_url }}" alt="Una API funcional puede estar completamente abierta." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Una API funcional puede estar completamente abierta.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Descarga el punto inicial [A2-00-inicio.zip]({{ "/assets/proyectos/spring/A2-00-inicio.zip" | relative_url }}). Es una copia del CRUD de PIXEL PLAY adaptada a la arquitectura `ies.puesto.juegos`, sin componentes de seguridad. No abras los puntos posteriores para trabajar.
2. Desde la raíz del proyecto ejecuta `mvn spring-boot:run` o arranca `JuegosApplication` en el IDE. Abre `http://localhost:8080/swagger-ui/index.html`. El perfil por defecto es `memoria`.
3. En Swagger expande **GET /api/juegos**, pulsa **Try it out → Execute**. Observa el código y el cuerpo.
4. Crea un juego de prueba con POST:

```json
{
  "titulo": "Torre de Cristal A2",
  "genero": "Puzle",
  "precio": 4.99,
  "desarrolladora": "Lumen Games"
}
```
5. Guarda el id o la cabecera `Location` de la respuesta. Utiliza ese id en DELETE. **No borres datos de otros proyectos ni pruebes una API externa.** Reinicia el perfil memoria si quieres recuperar los datos de ejemplo.
6. Abre `controller/JuegoController.java`: localiza `listar`, `crear` y `eliminar`. Observa que delegan al servicio sin conocer la identidad del cliente. No modifiques todavía estos métodos.

## Comprueba en Swagger
{: #comprueba }

| Petición | Sin credenciales, resultado esperado |
|---|---|
| GET /api/juegos | 200 con JSON |
| POST /api/juegos (datos válidos, título nuevo) | 201 |
| DELETE /api/juegos/{id creado} | 204 |

**Evidencia:** captura los códigos de respuesta y anota quién podía ejecutar esas operaciones. Si obtienes 409, cambia el título; si obtienes 404, verifica el id. Si Swagger exige credenciales, has abierto una etapa posterior.

## Reflexiona y justifica
{: #reflexiona }

¿Qué diferencia hay entre rechazar un juego con precio negativo y rechazar un juego creado por un usuario sin permiso? **Solución orientativa:** lo primero valida datos; lo segundo autoriza una acción.

## Hemos conseguido · siguiente paso
{: #siguiente }

Necesitamos distinguir a las personas que llaman a la API y decidir qué se permite a cada una.


---

[Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/01-conceptos/01-autenticacion-y-autorizacion/" | relative_url }})
