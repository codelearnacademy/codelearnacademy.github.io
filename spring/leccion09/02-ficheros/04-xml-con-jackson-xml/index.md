---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "XML con Jackson XML"
search_title: "Spring · Nivel 09.2.4 · XML con Jackson XML"
search_description: "El repositorio XML es el JSON con XmlMapper y una clase envoltorio que nombra <juegos> y cada <juego>."
permalink: /spring/leccion09/02-ficheros/04-xml-con-jackson-xml/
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

# XML con Jackson XML

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 4</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.2 · Ficheros</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Completar el repositorio XML (TODO 11 y 12).
- Leer las anotaciones de la clase envoltorio.
- Comprobar que el cliente sigue recibiendo JSON.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.2.3 terminado.

<div class="cla-note"><strong>En una frase</strong><p>El repositorio XML es el JSON con <strong><code>XmlMapper</code></strong> y una clase envoltorio que nombra <code>&lt;juegos&gt;</code> y cada <code>&lt;juego&gt;</code>.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>Ya usaste <a href="{{ '/ficheros/leccion24/' | relative_url }}">Jackson XML</a> con <code>ProductosXml</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-2-4.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-2-4.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoXmlRepository.java. En el centro, qué pasa en tres pasos: 1, Envoltorio: JuegosXml con la lista de JuegoArchivo; 2, Nombres: Las anotaciones dan &lt;juegos&gt; y &lt;juego&gt;; 3, Mismo mapper: JuegoArchivoMapper traduce igual. A la derecha, qué comprobar: Perfil xml: ./peticiones.sh 3 y abre data/juegos.xml → 201; Perfil xml: ./peticiones.sh 2 1 → 200 con el mismo JSON que en…. Debajo: XML es JSON con otro mapper de Jackson y una clase envoltorio." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoXmlRepository.java. En el centro, qué pasa en tres pasos: 1, Envoltorio: JuegosXml con la lista de JuegoArchivo; 2, Nombres: Las anotaciones dan &lt;juegos&gt; y &lt;juego&gt;; 3, Mismo mapper: JuegoArchivoMapper traduce igual. A la derecha, qué comprobar: Perfil xml: ./peticiones.sh 3 y abre data/juegos.xml → 201; Perfil xml: ./peticiones.sh 2 1 → 200 con el mismo JSON que en…. Debajo: XML es JSON con otro mapper de Jackson y una clase envoltorio.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>@JacksonXmlRootElement(localName = "juegos")</code>: el elemento raíz del fichero.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>JuegosXml</code> con la lista de <code>JuegoArchivo</code>. Las anotaciones dan <code>&lt;juegos&gt;</code> y <code>&lt;juego&gt;</code>. <code>JuegoArchivoMapper</code> traduce igual.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Perfil <code>xml</code>: <code>./peticiones.sh 3</code> y abre <code>data/juegos.xml</code>: <code>201</code> y un cuarto <code>&lt;juego&gt;</code> dentro de <code>&lt;juegos&gt;</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> XML es JSON con otro mapper de Jackson y una clase envoltorio.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/fichero/JuegoXmlRepository.java**

```java
@Override
    protected List<Juego> readAll() {
        if (Files.notExists(path)) {
            return new ArrayList<>();
        }
        try {
            if (Files.size(path) == 0) {
                return new ArrayList<>();
            }
            JuegosXml data = mapper.readValue(path.toFile(), JuegosXml.class);
            return data.getJuegos() == null
                    ? new ArrayList<>()
                    : new ArrayList<>(JuegoArchivoMapper.aDominios(data.getJuegos()));
        } catch (IOException | RuntimeException e) {
            throw new RepositoryException("Error leyendo juegos desde XML: " + path, e);
        }
    }

    @Override
    protected void writeAll(List<Juego> juegos) {
        try {
            createParentDirectories();
            mapper.writerWithDefaultPrettyPrinter()
                    .writeValue(path.toFile(), new JuegosXml(JuegoArchivoMapper.aArchivos(juegos)));
        } catch (IOException | RuntimeException e) {
            throw new RepositoryException("Error escribiendo juegos en XML: " + path, e);
        }
    }

    @Override
    protected Juego assignId(Juego juego, List<Juego> actuales) {
        return juego.conId(Identificadores.siguiente(actuales));
    }

    /** Raíz del XML: igual que ProductosXml en la ruta de ficheros. */
    @JacksonXmlRootElement(localName = "juegos")
    public static class JuegosXml {
        @JacksonXmlElementWrapper(useWrapping = false)
        @JacksonXmlProperty(localName = "juego")
        private List<JuegoArchivo> juegos = new ArrayList<>();

        public JuegosXml() {
        }

        public JuegosXml(List<JuegoArchivo> juegos) {
            this.juegos = juegos;
        }

        public List<JuegoArchivo> getJuegos() {
            return juegos;
        }

        public void setJuegos(List<JuegoArchivo> juegos) {
            this.juegos = juegos;
        }
    }
}
```

Completa los TODO 11 y 12 y prueba el perfil `xml`:

```sh
mvn test -Dtest=ComprobarXml
mvn spring-boot:run -Dspring-boot.run.profiles=xml
```

### Línea a línea

1. `@JacksonXmlRootElement(localName = "juegos")`: el elemento raíz del fichero.
2. `@JacksonXmlElementWrapper(useWrapping = false)`: sin envoltorio extra alrededor de la lista.
3. `@JacksonXmlProperty(localName = "juego")`: cada elemento de la lista se llama `<juego>`.
4. Mismo `JuegoArchivoMapper`: el mapper del JSON sirve igual para el XML.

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

<div class="cla-note cla-note--warning"><strong>Error habitual: No compila: <code>package com.fasterxml.jackson.databind does not exist</code></strong><p>Has copiado los imports de Jackson 2.</p><p><strong>Solución:</strong> Cambia <code>com.fasterxml.jackson</code> por <code>tools.jackson</code> (salvo las anotaciones generales).</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: El XML sale con <code>&lt;juegos&gt;&lt;juegos&gt;…</code></strong><p>Falta <code>@JacksonXmlElementWrapper(useWrapping = false)</code> en la lista.</p><p><strong>Solución:</strong> Copia las anotaciones de <code>ProductosXml</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Perfil `xml`: `./peticiones.sh 3` y abre `data/juegos.xml`

<details markdown="1">
<summary>Ver respuesta</summary>

`201` y un cuarto `<juego>` dentro de `<juegos>`

</details>

**2.** Perfil `xml`: `./peticiones.sh 2 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con el mismo JSON que en los demás perfiles: el cliente no ve el XML

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué anotación evita `<juegos><juegos>`?

<details markdown="1">
<summary>Ver solución</summary>

`@JacksonXmlElementWrapper(useWrapping = false)`.

</details>

**B2.** ¿Qué mapper de dominio usa el XML?

<details markdown="1">
<summary>Ver solución</summary>

`JuegoArchivoMapper`, el mismo que el JSON.

</details>

### Estándar

**E1.** Ejecuta `mvn test -Dtest=ComprobarXml` y copia la última línea.

<details markdown="1">
<summary>Ver solución</summary>

PRUEBAS SUPERADAS: 11 / 11

</details>

### Reto (opcional)

Cambia `localName = "juego"` por `"videojuego"`, crea un juego y abre el fichero. ¿Puede leer la aplicación el XML antiguo?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-2-4-1" data-grupo="spring-09-2-4"><span>He completado los TODO 11 y 12.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-4-2" data-grupo="spring-09-2-4"><span>Sé qué hacen las anotaciones XML.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-4-3" data-grupo="spring-09-2-4"><span>Sé que el cliente no ve el formato del fichero.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-4-4" data-grupo="spring-09-2-4"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-4-5" data-grupo="spring-09-2-4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-2-4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/02-ficheros/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/03-jdbc/' | relative_url }}">09.3 · JDBC →</a>
</div>
