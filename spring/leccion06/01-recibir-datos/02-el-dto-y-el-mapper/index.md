---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "El DTO y el mapper"
search_title: "Spring · Nivel 06.1.2 · El DTO y el mapper"
search_description: "Un DTO es el contrato de la red; el mapper static traduce entre ese contrato y el modelo de la aplicación."
permalink: /spring/leccion06/01-recibir-datos/02-el-dto-y-el-mapper/
lessons:
  - id: que-vas-a-conseguir
    title: "Qué vas a conseguir"
  - id: punto-de-partida
    title: "Punto de partida"
  - id: mapa-visual
    title: "Mapa visual"
  - id: ejemplo-guiado
    title: "Ejemplo guiado"
  - id: comprobacion-y-errores-habituales
    title: "Comprobación y errores habituales"
  - id: ejercicios-propuestos
    title: "Ejercicios propuestos"
  - id: que-debes-recordar
    title: "Qué debes recordar"
---

# El DTO y el mapper

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.1 · Recibir datos</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué es un DTO.
- Explicar por qué no se usa el modelo en la API.
- Escribir `JuegoMapper.aDominio`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Un <strong>DTO</strong> es el contrato de la red; el <strong>mapper</strong> static traduce entre ese contrato y el modelo de la aplicación.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de De la red al modelo y vuelta. En el centro, qué pasa en tres pasos: 1, Entrada: JuegoRequest, sin id; 2, Modelo: Juego, el de la aplicación; 3, Salida: JuegoResponse, con id. A la derecha, qué comprobar: POST con &quot;titulo&quot;:&quot;  Torre de Cristal  &quot; → En la respuesta; ¿Puede el cliente elegir el id? → No: JuegoRequest no tiene id. Debajo: el mapper es la aduana entre la red y la aplicación." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de De la red al modelo y vuelta. En el centro, qué pasa en tres pasos: 1, Entrada: JuegoRequest, sin id; 2, Modelo: Juego, el de la aplicación; 3, Salida: JuegoResponse, con id. A la derecha, qué comprobar: POST con &quot;titulo&quot;:&quot;  Torre de Cristal  &quot; → En la respuesta; ¿Puede el cliente elegir el id? → No: JuegoRequest no tiene id. Debajo: el mapper es la aduana entre la red y la aplicación.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>JuegoRequest</code>: lo que el cliente envía: sin <code>id</code>, porque lo asigna la API.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>JuegoRequest</code>, sin id. <code>Juego</code>, el de la aplicación. <code>JuegoResponse</code>, con id.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>POST con <code>"titulo":"  Torre de Cristal  "</code>: en la respuesta, <code>"Torre de Cristal"</code> sin espacios.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el mapper es la aduana entre la red y la aplicación.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**De la red al modelo y vuelta**

```text
JSON del cliente
   │  Jackson (@RequestBody)
   ▼
JuegoRequest (record)      ← @Valid comprueba las anotaciones
   │  JuegoMapper.aDominio
   ▼
Juego (modelo)  → servicio.crear → repositorio
   │  JuegoMapper.aRespuesta
   ▼
JuegoResponse (record)
   │  Jackson
   ▼
201 + Location + JSON
```

**src/main/java/aula/juegos/mapper/JuegoMapper.java**

```java
public final class JuegoMapper {

    private JuegoMapper() {
        // Constructor privado: nadie puede hacer new JuegoMapper()
    }

    /** JuegoRequest → Juego nuevo (todavía sin id). */
    public static Juego aDominio(JuegoRequest peticion) {
        return new Juego(null,
                peticion.titulo().strip(),
                peticion.genero().strip(),
                peticion.precio(),
                peticion.desarrolladora().strip());
    }

    /** Juego → JuegoResponse. */
    public static JuegoResponse aRespuesta(Juego juego) {
        return new JuegoResponse(
                juego.getId(),
                juego.getTitulo(),
                juego.getGenero(),
                juego.getPrecio(),
                juego.getDesarrolladora());
    }

    /** Lista de juegos → lista de respuestas, aplicando aRespuesta a cada uno. */
    public static List<JuegoResponse> aRespuestas(List<Juego> juegos) {
        return juegos.stream().map(JuegoMapper::aRespuesta).toList();
    }
}
```

Completa el TODO 2.

### Línea a línea

1. `JuegoRequest`: lo que el cliente envía: sin `id`, porque lo asigna la API.
2. `JuegoResponse`: lo que la API devuelve: con `id`.
3. Métodos static y constructor privado: el mapper no guarda estado: se usa sin crear objetos.
4. `strip()`: limpia espacios de los extremos al entrar.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Usar <code>Juego</code> como parámetro del controlador</strong><p>El cliente podría enviar el id y el contrato cambia si cambia el modelo.</p><p><strong>Solución:</strong> Usa un DTO.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Poner la traducción en el controlador</strong><p>El controlador crece y repite código.</p><p><strong>Solución:</strong> Llévala al mapper.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** POST con `"titulo":"  Torre de Cristal  "`

<details markdown="1">
<summary>Ver respuesta</summary>

En la respuesta, `"Torre de Cristal"` sin espacios

</details>

**2.** ¿Puede el cliente elegir el id?

<details markdown="1">
<summary>Ver respuesta</summary>

No: `JuegoRequest` no tiene `id`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe `aDominio`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new Juego(null,
        peticion.titulo().strip(),
        peticion.genero().strip(),
        peticion.precio(),
        peticion.desarrolladora().strip());
```

</details>

**B2.** ¿Por qué el id es `null`?

<details markdown="1">
<summary>Ver solución</summary>

Porque lo asigna el repositorio al guardar.

</details>

### Estándar

**E1.** ¿Qué método del mapper usa `listar()`?

<details markdown="1">
<summary>Ver solución</summary>

`aRespuestas`, que aplica `aRespuesta` a cada juego.

</details>

### Reto (opcional)

Añade a `JuegoResponse` un campo `precioConIva` calculado en el mapper. ¿Hace falta cambiar el modelo?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-1-2-1" data-grupo="spring-06-1-2"><span>Sé qué es un DTO.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-2-2" data-grupo="spring-06-1-2"><span>Sé por qué separarlo del modelo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-2-3" data-grupo="spring-06-1-2"><span>He completado el TODO 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-2-4" data-grupo="spring-06-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-1-2-5" data-grupo="spring-06-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/01-recibir-datos/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/01-recibir-datos/03-records-como-dto/' | relative_url }}">06.1.3 · Records como DTO →</a>
</div>
