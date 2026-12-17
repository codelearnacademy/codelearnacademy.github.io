---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: A2
title: A2.1.2 · Autenticación, autorización y mínimo privilegio
search_title: Spring · A2.1.2 · Autenticación, autorización y mínimo privilegio
search_description: Autenticación, autorización y mínimo privilegio en PIXEL PLAY, con observación, código y comprobación.
permalink: /spring/leccionA2/01-conceptos/01-autenticacion-y-autorizacion/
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

# Autenticación, autorización y mínimo privilegio

<div class="cla-badges"><span class="cla-badge">Nivel 1.2</span><span class="cla-badge cla-badge--strong">Construcción guiada</span></div>

**Punto de partida:** continúa tu proyecto acumulado. Si necesitas recuperarlo, descarga [A2-00-inicio.zip]({{ "/assets/proyectos/spring/A2-00-inicio.zip" | relative_url }}); en niveles intermedios repite las modificaciones anteriores de la misma fase. **No sustituyas tu trabajo por una solución posterior antes de entenderlo.**

## Observa · el problema
{: #problema }

Acabamos de comprobar que cualquier cliente puede gestionar el catálogo. ¿Debería un jugador tener las mismas capacidades que el administrador?

## Comprende el concepto
{: #comprende }

**Identificación**: dices que eres Ana. **Autenticación**: demuestras esa identidad con una credencial. **Autorización**: el servidor decide si la identidad autenticada puede ejecutar una operación.

Piensa en una entrada a un evento: dices tu nombre, muestras una acreditación y el personal decide a qué zona puedes acceder. Una tarjeta válida no abre todas las puertas.

**401 Unauthorized** indica que falta una autenticación válida; **403 Forbidden** puede indicar que estás autenticado pero careces de permiso (también puede deberse a otras protecciones, como CSRF). **Mínimo privilegio**: solo se conceden permisos necesarios. **Denegación por defecto**: lo no permitido expresamente queda cerrado.

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-1-2.svg' | relative_url }}" alt="Diseña primero la política; después implementa las reglas." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Diseña primero la política; después implementa las reglas.</p></details>
</figure>

## Construye paso a paso
{: #construye }

1. Crea `politica-seguridad.md` en la raíz de tu proyecto, junto a `pom.xml`.
2. Copia la matriz de permisos final y explica dos decisiones: por qué GET también necesita autenticación y por qué solo ADMIN puede modificar juegos.

{% include a2-matriz-permisos.md %}

3. Identifica los roles **JUGADOR** y **ADMIN**. En nuestras pruebas Ana será JUGADOR; Admin será ADMIN.
4. No añadas todavía reglas al controlador. La matriz es el contrato que implementaremos después.

## Comprueba en Swagger
{: #comprueba }

Vuelve a ejecutar un GET anónimo en la aplicación inicial. Devuelve 200: **la política está diseñada, pero todavía no se aplica**. En tu tabla de predicciones escribe 401 como resultado deseado y 200 como resultado observado. Guarda la discrepancia.

## Reflexiona y justifica
{: #reflexiona }

¿Un token válido implica acceso a DELETE? No: primero se autentica la identidad y después se comprueba el rol. ¿Qué pasa con una ruta nueva? Debe denegarse hasta que tenga una regla explícita.

## Hemos conseguido · siguiente paso
{: #siguiente }

Vamos a añadir el vigilante de la API sin modificar sus controladores.

**Punto de control:** [A2-00-inicio.zip]({{ "/assets/proyectos/spring/A2-00-inicio.zip" | relative_url }}). Compara con tu proyecto únicamente después de completar las comprobaciones.


---

[← Nivel anterior]({{ "/spring/leccionA2/01-conceptos/01-api-sin-seguridad/" | relative_url }}) · [Portada A2]({{ "/spring/leccionA2/" | relative_url }}) · [Siguiente nivel →]({{ "/spring/leccionA2/02-spring-security/01-spring-security-por-defecto/" | relative_url }})
