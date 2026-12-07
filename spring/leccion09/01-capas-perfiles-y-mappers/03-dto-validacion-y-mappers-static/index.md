---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "DTO, validación y mappers static"
search_title: "Spring · Nivel 09.1.3 · DTO, validación y mappers static"
search_description: "El controlador valida lo que entra (@Valid, @Pattern, @Positive) y un mapper static lo traduce al modelo de dominio."
permalink: /spring/leccion09/01-capas-perfiles-y-mappers/03-dto-validacion-y-mappers-static/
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

# DTO, validación y mappers static

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">35 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.1 · Capas, perfiles y mappers</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Validar los datos de entrada en el controlador: el cuerpo con `@Valid`, los textos con expresiones regulares (`@Pattern`) y los ids con `@Positive`.
- Explicar `JuegoMapper`, el ejemplo resuelto, y completar `ResenaMapper` con la misma forma (TODO 1 y 2).
- Comprobar los mappers con `ComprobarMappers` y la validación con las peticiones 5, 11 y 12.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.1.1 terminado.

<div class="cla-note"><strong>En una frase</strong><p>El controlador <strong>valida</strong> lo que entra (<code>@Valid</code>, <code>@Pattern</code>, <code>@Positive</code>) y un <strong>mapper static</strong> lo traduce al modelo de dominio.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>En la ruta de ficheros, el record <code>Producto</code> servía para todo: leer, guardar y mostrar. En una API con varios almacenamientos, cada capa necesita su propia forma, y los mappers las conectan.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-1-3.svg' | relative_url }}" alt="Un juego viaja en cinco formas: JSON, JuegoRequest, Juego, lo guardado y el almacén. JuegoMapper.aDominio convierte la petición en un Juego y el mapper del almacenamiento lo convierte en lo que se guarda. De vuelta, JuegoMapper.aRespuesta crea el JuegoResponse. La tabla lista los cinco mappers static: JuegoMapper, JuegoCsvMapper, JuegoArchivoMapper, JuegoJdbcMapper y JuegoEntityMapper." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Un juego viaja en cinco formas: JSON, JuegoRequest, Juego, lo guardado y el almacén. JuegoMapper.aDominio convierte la petición en un Juego y el mapper del almacenamiento lo convierte en lo que se guarda. De vuelta, JuegoMapper.aRespuesta crea el JuegoResponse. La tabla lista los cinco mappers static: JuegoMapper, JuegoCsvMapper, JuegoArchivoMapper, JuegoJdbcMapper y JuegoEntityMapper.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Cada capa, su forma</strong><p>La API recibe un <code>JuegoRequest</code>, el servicio trabaja con <code>Juego</code> y el almacenamiento guarda su propia forma (línea, fila, entidad).</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Un traductor en cada frontera</strong><p>Un <em>mapper</em> convierte de una forma a otra. Solo copia datos: no decide nada.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>¿Por qué static?</strong><p>El mapper no guarda estado. Con métodos <code>static</code> se usa así: <code>JuegoMapper.aDominio(peticion)</code>, sin <code>new</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> un mapper static es una clase con constructor privado y métodos que traducen un objeto en otro.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/dto/JuegoRequest.java**

```java
/**
 * Datos que el cliente envía para crear o cambiar un juego (JSON → Java).
 * Las anotaciones van en los componentes del record y se comprueban con @Valid en el controlador.
 */
public record JuegoRequest(
        @NotBlank @Size(max = 80) String titulo,
        // Expresión regular: empieza por mayúscula y solo lleva letras y espacios sueltos («Rol de acción»)
        @NotBlank
        @Pattern(regexp = "^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$",
                 message = "debe empezar por mayúscula y llevar solo letras y espacios sueltos")
        @Size(max = 30) String genero,
        @NotNull @PositiveOrZero @Digits(integer = 5, fraction = 2) BigDecimal precio,
        @NotBlank @Size(max = 60) String desarrolladora) {
}
```

**…/juegos/controlador/JuegoController.java**

```java
@GetMapping("/{id}")
```

**…/juegos/mapper/JuegoMapper.java**

```java
/**
 * Traduce entre los DTO de la API y el modelo de dominio.
 * Solo tiene métodos static: no guarda estado y no hace falta crear objetos.
 */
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

Abre `ResenaMapper.java` junto a `JuegoMapper.java`, completa los TODO 1 y 2 y comprueba los mappers. Después arranca y prueba la validación:

```sh
mvn test -Dtest=ComprobarMappers
mvn spring-boot:run
./peticiones.sh 11      # género en minúsculas
./peticiones.sh 12      # id negativo
```

### Línea a línea

1. `public final class` + constructor `private`: nadie puede heredar de la clase ni hacer `new JuegoMapper()`: solo se usan sus métodos.
2. `aDominio(JuegoRequest)`: crea un `Juego` **sin id** (`null`): todavía no está guardado. `strip()` quita los espacios de los extremos.
3. `aRespuesta(Juego)`: copia los cinco datos del juego en el record `JuegoResponse` usando los getters.
4. `JuegoMapper::aRespuesta`: referencia a método: aplica `aRespuesta` a cada juego de la lista.
5. `record JuegoRequest(...)` con anotaciones en los componentes: la validación va en el DTO de entrada, que es un record. El modelo `Juego` no sabe nada de HTTP.
6. `@Pattern(regexp = "^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$")`: expresión regular: el género empieza por mayúscula y solo lleva letras y espacios sueltos. `message` es el texto que verá el cliente.
7. `@PathVariable("id") @Positive long id`: el id de la URL tiene que ser mayor que 0. Desde Spring 6.1, un id negativo responde `400` sin añadir `@Validated`.
8. `@Valid @RequestBody`: sin `@Valid`, las anotaciones del record no se comprueban y entraría cualquier dato.

<details markdown="1">
<summary>Más detalle</summary>

**Cómo se lee una expresión regular.** Con `@Pattern` el texto tiene que encajar **entero** en la expresión (los `^` y `$` lo recuerdan, aunque Java ya compara el texto completo).

| Trozo | Significa |
|---|---|
| `^` y `$` | Principio y final del texto |
| `[A-ZÁÉÍÓÚÑ]` | Un carácter de esa lista: una mayúscula, con o sin tilde |
| `[a-záéíóúñü]+` | Uno o más caracteres de esa lista |
| `{3,20}` | Entre 3 y 20 veces lo anterior |
| `( …)*` | Lo de dentro, cero o más veces |
| `\d` | Un dígito. Dentro de las comillas de Java se escribe con dos barras: `"\\d"` |
| `(3\|7\|12)` | Una de las opciones |

**Más ejemplos para la plataforma** (todos probados con válidos e inválidos):

| Dato | Expresión | Válido | No válido |
|---|---|---|---|
| Género | `^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$` | `Rol de acción` | `puzle`, `3D`, `Rol-acción` |
| Autor (gamertag) | `^[A-Za-z0-9_]{3,20}$` | `pixel_rider` | `Marta Pérez`, `Al` |
| Código de canje | `^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$` | `AB12-CD34-EF56-GH78` | `ab12-cd34-ef56-gh78` |
| Versión del juego | `^\d+\.\d+\.\d+$` | `2.14.3` | `v1.0.0`, `1.0` |
| Clasificación PEGI | `^(3\|7\|12\|16\|18)$` | `16` | `6`, `18+` |

**Cuándo no usar una expresión regular:** para números (`@Positive`, `@Min`, `@Max`) y longitudes (`@Size`) hay anotaciones más claras.

</details>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>[FALLO] … comentario que llega a null</code></pre><p>Has llamado a <code>strip()</code> sobre un comentario <code>null</code>.</p><p><strong>Solución:</strong> Comprueba primero <code>peticion.comentario() == null</code> y usa <code>""</code> en ese caso.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>UnsupportedOperationException: TODO 1 sin hacer</code></pre><p>El hueco sigue con su <code>throw</code>.</p><p><strong>Solución:</strong> Borra la línea <code>throw</code> y escribe el <code>return</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: No compila: «cannot find symbol: method getAutor()» en <code>ResenaRequest</code></strong><p><code>ResenaRequest</code> es un record: su accesor es <code>autor()</code>.</p><p><strong>Solución:</strong> Los records usan el nombre del componente, sin <code>get</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Un género válido como «Rol de acción» da <code>400</code></strong><p>La expresión es demasiado estricta (por ejemplo, no admite espacios).</p><p><strong>Solución:</strong> Pruébala con varios valores válidos e inválidos antes de usarla.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>/api/juegos/-5</code> da <code>404</code> en lugar de <code>400</code></strong><p>Falta <code>@Positive</code> en el <code>@PathVariable</code>.</p><p><strong>Solución:</strong> Añádelo; el error lo convierte <code>ErroresRest</code> en un ProblemDetail.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `ComprobarMappers` antes de empezar

<details markdown="1">
<summary>Ver respuesta</summary>

2 `[ OK ]` (JuegoMapper) y 3 `[FALLO]` con su pista: `PRUEBAS SUPERADAS: 2 / 5`

</details>

**2.** `ComprobarMappers` con los TODO hechos

<details markdown="1">
<summary>Ver respuesta</summary>

`PRUEBAS SUPERADAS: 5 / 5`

</details>

**3.** `./peticiones.sh 5` (título vacío y precio negativo)

<details markdown="1">
<summary>Ver respuesta</summary>

`400` con dos entradas en `errores`: `titulo` y `precio`

</details>

**4.** `./peticiones.sh 11` (género `puzle`)

<details markdown="1">
<summary>Ver respuesta</summary>

`400` con `"campo":"genero"` y el mensaje «debe empezar por mayúscula…»

</details>

**5.** `./peticiones.sh 12` (`/api/juegos/-5`)

<details markdown="1">
<summary>Ver respuesta</summary>

`400`: el id tiene que ser positivo

</details>

**6.** `./peticiones.sh 3`

<details markdown="1">
<summary>Ver respuesta</summary>

`201`: «Puzle» sí cumple el patrón

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el TODO 1: `ResenaMapper.aDominio`.

<details markdown="1">
<summary>Ver solución</summary>

```java
String comentario = peticion.comentario() == null ? "" : peticion.comentario().strip();
return new Resena(null, juegoId, peticion.autor().strip(), peticion.puntuacion(), comentario);
```

</details>

**B2.** Completa el TODO 2: `ResenaMapper.aRespuesta`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new ResenaResponse(resena.getId(), resena.getJuegoId(), resena.getAutor(),
        resena.getPuntuacion(), resena.getComentario());
```

</details>

**B3.** ¿Por qué `aDominio` pone el id a `null`?

<details markdown="1">
<summary>Ver solución</summary>

Porque el dato todavía no existe en ningún almacenamiento. El id lo asigna `create()` al guardarlo.

</details>

### Estándar

**E1.** Ejecuta `mvn test -Dtest=ComprobarMappers` y copia la última línea.

<details markdown="1">
<summary>Ver solución</summary>

PRUEBAS SUPERADAS: 5 / 5

</details>

**E2.** Escribe una expresión regular para la versión del juego (tres números separados por puntos) y di si acepta `2.14.3`, `v1.0.0` y `1.0`.

<details markdown="1">
<summary>Ver solución</summary>

```text
^\d+\.\d+\.\d+$    (en Java: "^\\d+\\.\\d+\\.\\d+$")
2.14.3 → sí · v1.0.0 → no · 1.0 → no
```

</details>

### Reto (opcional)

Añade a `JuegoRequest` un componente `String codigoCanje` opcional que, si llega, cumpla `^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$`. Pista: `@Pattern` acepta `null`; solo comprueba los textos que llegan.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-1-3-1" data-grupo="spring-09-1-3"><span>Sé validar un DTO con <code>@Valid</code>, <code>@Pattern</code> y <code>@Positive</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-3-2" data-grupo="spring-09-1-3"><span>Sé qué es un mapper static y he completado los TODO 1 y 2 de <code>ResenaMapper</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-3-3" data-grupo="spring-09-1-3"><span><code>ComprobarMappers</code> me da 5 / 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-3-4" data-grupo="spring-09-1-3"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-1-3-5" data-grupo="spring-09-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/01-capas-perfiles-y-mappers/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/02-ficheros/' | relative_url }}">09.2 · Ficheros →</a>
</div>
