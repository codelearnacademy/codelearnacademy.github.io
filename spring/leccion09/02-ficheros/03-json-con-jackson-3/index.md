---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "JSON con Jackson 3"
search_title: "Spring · Nivel 09.2.3 · JSON con Jackson 3"
search_description: "JSON y XML usan el mismo record JuegoArchivo y el mismo mapper static; solo cambia el mapper de Jackson."
permalink: /spring/leccion09/02-ficheros/03-json-con-jackson-3/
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

# JSON con Jackson 3

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 4</span><span class="cla-badge">50 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.2 · Ficheros</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Completar `JuegoArchivoMapper` y el repositorio JSON (TODO 7 a 10).
- Explicar por qué se guarda `JuegoArchivo` y no `Juego`.
- Adaptar a Jackson 3 el código de la ruta de ficheros.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.2.2 terminado.

<div class="cla-note"><strong>En una frase</strong><p>JSON y XML usan el mismo record <code>JuegoArchivo</code> y el mismo mapper static; solo cambia el mapper de Jackson.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>Ya usaste <a href="{{ '/ficheros/leccion18/' | relative_url }}">Jackson Databind</a>, <a href="{{ '/ficheros/leccion19/' | relative_url }}">deserializaste</a> y <a href="{{ '/ficheros/leccion20/' | relative_url }}">serializaste</a> JSON, y lo mismo con <a href="{{ '/ficheros/leccion24/' | relative_url }}">Jackson XML</a>. Spring Boot 4 trae <strong>Jackson 3</strong>: mira la tabla de cambios en «Más detalle».</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-2-3.svg' | relative_url }}" alt="A la izquierda, el juego Rally Nebulosa en data/juegos.json; a la derecha, el mismo juego en data/juegos.xml. En el centro, el record JuegoArchivo que Jackson lee y escribe en los dos formatos con JsonMapper y XmlMapper. Debajo, lo que cambia respecto a la ruta de ficheros con Jackson 3: JsonMapper.builder en lugar de new ObjectMapper, el paquete tools.jackson y JacksonException en lugar de una IOException obligatoria." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>A la izquierda, el juego Rally Nebulosa en data/juegos.json; a la derecha, el mismo juego en data/juegos.xml. En el centro, el record JuegoArchivo que Jackson lee y escribe en los dos formatos con JsonMapper y XmlMapper. Debajo, lo que cambia respecto a la ruta de ficheros con Jackson 3: JsonMapper.builder en lugar de new ObjectMapper, el paquete tools.jackson y JacksonException en lugar de una IOException obligatoria.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Un record para el fichero</strong><p><code>JuegoArchivo</code> es la forma del juego dentro del fichero. Jackson lo lee y lo escribe sin anotaciones.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Un mapper para los dos formatos</strong><p><code>JuegoArchivoMapper</code> convierte <code>JuegoArchivo</code> ↔ <code>Juego</code>. Sirve igual para JSON que para XML.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Jackson 3 en Spring Boot 4</strong><p>Cambian los paquetes (<code>tools.jackson</code>) y el mapper se crea con un <em>builder</em>. Lo demás es lo que ya sabes.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> JSON y XML son el mismo repositorio con otro mapper de Jackson.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/fichero/JuegoArchivo.java**

```java
/**
 * Cómo se escribe un juego en los ficheros JSON y XML. Es un record, como Producto en la ruta de ficheros,
 * y Jackson lo lee y lo escribe sin anotaciones. El modelo Juego no sabe nada de Jackson.
 */
public record JuegoArchivo(long id, String titulo, String genero, BigDecimal precio, String desarrolladora) {
}
```

**…/juegos/persistencia/fichero/JuegoArchivoMapper.java**

```java
/** Traduce entre JuegoArchivo (lo que hay en el fichero JSON o XML) y Juego. Sirve para los dos formatos. */
public final class JuegoArchivoMapper {

    private JuegoArchivoMapper() {
    }

    public static Juego aDominio(JuegoArchivo archivo) {
        return new Juego(archivo.id(), archivo.titulo(), archivo.genero(), archivo.precio(), archivo.desarrolladora());
    }

    public static JuegoArchivo aArchivo(Juego juego) {
        return new JuegoArchivo(juego.getId(), juego.getTitulo(), juego.getGenero(), juego.getPrecio(), juego.getDesarrolladora());
    }

    public static List<Juego> aDominios(List<JuegoArchivo> archivos) {
        return archivos.stream().map(JuegoArchivoMapper::aDominio).toList();
    }

    public static List<JuegoArchivo> aArchivos(List<Juego> juegos) {
        return juegos.stream().map(JuegoArchivoMapper::aArchivo).toList();
    }
}
```

**…/juegos/persistencia/fichero/JuegoJsonRepository.java**

```java
private final JsonMapper mapper = JsonMapper.builder()
        .enable(SerializationFeature.INDENT_OUTPUT)
        .build();

public JuegoJsonRepository(@Value("${repository.juegos.path}") String ruta) {
    super(Path.of(ruta), Juego::getId);
    entities = readAll();
}

@Override
protected List<Juego> readAll() {
    if (Files.notExists(path)) {
        return new ArrayList<>();
    }
    try {
        if (Files.size(path) == 0) {
            return new ArrayList<>();
        }
        List<JuegoArchivo> archivos = mapper.readValue(path.toFile(), new TypeReference<List<JuegoArchivo>>() { });
        return new ArrayList<>(JuegoArchivoMapper.aDominios(archivos));
    } catch (IOException | RuntimeException e) {
        throw new RepositoryException("Error leyendo juegos desde JSON: " + path, e);
    }
}

@Override
protected void writeAll(List<Juego> juegos) {
    try {
        createParentDirectories();
        mapper.writeValue(path.toFile(), JuegoArchivoMapper.aArchivos(juegos));
    } catch (IOException | RuntimeException e) {
        throw new RepositoryException("Error escribiendo juegos en JSON: " + path, e);
    }
}

@Override
protected Juego assignId(Juego juego, List<Juego> actuales) {
    return juego.conId(Identificadores.siguiente(actuales));
}
```

Completa los TODO 7 a 10 y prueba el perfil `json`:

```sh
mvn test -Dtest=ComprobarJson
mvn spring-boot:run -Dspring-boot.run.profiles=json
```

### Línea a línea

1. `record JuegoArchivo(...)`: un record, como `Producto` en la ruta de ficheros: Jackson lo construye con su constructor.
2. ¿Por qué no guardar `Juego`?: `Juego` no tiene constructor vacío ni setters, y el modelo de dominio no debe depender de Jackson.
3. `JsonMapper.builder().enable(SerializationFeature.INDENT_OUTPUT).build()`: Jackson 3: el mapper se configura al crearlo y ya no cambia.
4. `new TypeReference<List<JuegoArchivo>>() { }`: le dice a Jackson el tipo de los elementos de la lista. Sin él, cada elemento sería un `LinkedHashMap`.
5. `JuegosXml` con `@JacksonXmlElementWrapper(useWrapping = false)`: igual que `ProductosXml`: `<juegos>` con un `<juego>` por juego, sin envoltorio extra.
6. `catch (IOException | RuntimeException e)`: Jackson 3 lanza `JacksonException`, que es `RuntimeException`. La `IOException` sigue viniendo de `Files.size`.

<details markdown="1">
<summary>Más detalle</summary>

| Ruta de ficheros (Jackson 2) | Spring Boot 4 (Jackson 3) |
|---|---|
| `new ObjectMapper().enable(SerializationFeature.INDENT_OUTPUT)` | `JsonMapper.builder().enable(SerializationFeature.INDENT_OUTPUT).build()` |
| `com.fasterxml.jackson.databind.*` | `tools.jackson.databind.*` |
| `com.fasterxml.jackson.core.type.TypeReference` | `tools.jackson.core.type.TypeReference` |
| `com.fasterxml.jackson.dataformat.xml.annotation.*` | `tools.jackson.dataformat.xml.annotation.*` |
| `JsonProcessingException` (comprobada) | `JacksonException` (no comprobada) |
| Dependencia `com.fasterxml.jackson.dataformat:jackson-dataformat-xml` | `tools.jackson.dataformat:jackson-dataformat-xml` (sin versión: la gestiona Spring Boot) |

Las anotaciones generales como `@JsonProperty` siguen en `com.fasterxml.jackson.annotation`.

</details>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>ClassCastException</code>: «class java.util.LinkedHashMap cannot be cast to class …JuegoArchivo»</strong><p>Has leído con <code>List.class</code> en lugar de un <code>TypeReference</code>.</p><p><strong>Solución:</strong> Usa <code>new TypeReference&lt;List&lt;JuegoArchivo&gt;&gt;() { }</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: No compila: <code>package com.fasterxml.jackson.databind does not exist</code></strong><p>Has copiado los imports de Jackson 2.</p><p><strong>Solución:</strong> Cambia <code>com.fasterxml.jackson</code> por <code>tools.jackson</code> (salvo las anotaciones generales).</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: El XML sale con <code>&lt;juegos&gt;&lt;juegos&gt;…</code></strong><p>Falta <code>@JacksonXmlElementWrapper(useWrapping = false)</code> en la lista.</p><p><strong>Solución:</strong> Copia las anotaciones de <code>ProductosXml</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Perfil `json`: `./peticiones.sh 3` y abre `data/juegos.json`

<details markdown="1">
<summary>Ver respuesta</summary>

`201` y un cuarto objeto en el array, con sangría

</details>

**2.** Reinicia y lanza `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con cuatro juegos

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa los TODO 7 y 8 de `JuegoArchivoMapper`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new Juego(archivo.id(), archivo.titulo(), archivo.genero(), archivo.precio(), archivo.desarrolladora());
// y
return new JuegoArchivo(juego.getId(), juego.getTitulo(), juego.getGenero(), juego.getPrecio(), juego.getDesarrolladora());
```

</details>

**B2.** Completa los TODO 9 y 10 del repositorio JSON.

<details markdown="1">
<summary>Ver solución</summary>

```java
List<JuegoArchivo> archivos = mapper.readValue(path.toFile(), new TypeReference<List<JuegoArchivo>>() { });
return new ArrayList<>(JuegoArchivoMapper.aDominios(archivos));
// y
mapper.writeValue(path.toFile(), JuegoArchivoMapper.aArchivos(juegos));
```

</details>

**B3.** ¿Por qué el accesor del record es `archivo.titulo()` y no `getTitulo()`?

<details markdown="1">
<summary>Ver solución</summary>

Porque los records generan accesores con el mismo nombre que el componente.

</details>

### Estándar

**E1.** Ejecuta `mvn test -Dtest=ComprobarJson` y copia la última línea.

<details markdown="1">
<summary>Ver solución</summary>

PRUEBAS SUPERADAS: 11 / 11

</details>

### Reto (opcional)

Borra todo el contenido de `data/juegos.json` (deja el fichero vacío) y arranca con el perfil `json`. ¿Qué línea de `readAll()` evita el error?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-2-3-1" data-grupo="spring-09-2-3"><span>He completado los TODO 7 a 10.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-3-2" data-grupo="spring-09-2-3"><span>Sé por qué se guarda <code>JuegoArchivo</code> y no <code>Juego</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-3-3" data-grupo="spring-09-2-3"><span>Sé qué cambia de Jackson 2 a Jackson 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-3-4" data-grupo="spring-09-2-3"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-3-5" data-grupo="spring-09-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/02-ficheros/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/02-ficheros/04-xml-con-jackson-xml/' | relative_url }}">09.2.4 · XML con Jackson XML →</a>
</div>
