---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "CSV con Apache Commons CSV"
search_title: "Spring · Nivel 09.2.2 · CSV con Apache Commons CSV"
search_description: "El repositorio CSV es el de la ruta de ficheros dentro de Spring: tú escribes readAll, writeAll y un mapper static; el CRUD lo pone la clase abstracta."
permalink: /spring/leccion09/02-ficheros/02-csv-con-commons-csv/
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

# CSV con Apache Commons CSV

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 4</span><span class="cla-badge">50 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.2 · Ficheros</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Completar `JuegoCsvMapper` y `JuegoCsvRepository` (TODO 3 a 6).
- Reutilizar `AbstractFileRepository` de la ruta de ficheros con sus dos cambios.
- Comprobar que los juegos sobreviven al reinicio con el perfil `csv`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 09.1.3 terminado.

<div class="cla-note"><strong>En una frase</strong><p>El repositorio CSV es el de la ruta de ficheros dentro de Spring: tú escribes <code>readAll</code>, <code>writeAll</code> y un <strong>mapper static</strong>; el CRUD lo pone la clase abstracta.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>Ya usaste <a href="{{ '/ficheros/leccion08/' | relative_url }}">Apache Commons CSV</a>, <a href="{{ '/ficheros/leccion09/' | relative_url }}">leíste CSV a objetos</a>, <a href="{{ '/ficheros/leccion10/' | relative_url }}">escribiste objetos a CSV</a> y creaste <a href="{{ '/ficheros/leccion14/' | relative_url }}"><code>AbstractFileRepository</code></a>. Aquí cambian dos cosas: <code>create</code> asigna el id y los métodos son <code>synchronized</code>, porque a una API llegan varias peticiones a la vez.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-2-2.svg' | relative_url }}" alt="El fichero data/juegos.csv tiene una cabecera y una línea por juego. CSVParser de Apache Commons CSV convierte cada línea en un CSVRecord, que se lee por nombre de columna, y JuegoCsvMapper.desdeRegistro crea el Juego. Debajo, los cuatro momentos de AbstractFileRepository: al arrancar readAll llena la lista entities; al consultar se lee de la lista; al cambiar se llama a writeAll; y si la escritura falla se lanza RepositoryException y la lista no cambia." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>El fichero data/juegos.csv tiene una cabecera y una línea por juego. CSVParser de Apache Commons CSV convierte cada línea en un CSVRecord, que se lee por nombre de columna, y JuegoCsvMapper.desdeRegistro crea el Juego. Debajo, los cuatro momentos de AbstractFileRepository: al arrancar readAll llena la lista entities; al consultar se lee de la lista; al cambiar se llama a writeAll; y si la escritura falla se lanza RepositoryException y la lista no cambia.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El fichero se lee una vez</strong><p>Al arrancar, <code>readAll()</code> lee el CSV y guarda los juegos en la lista <code>entities</code>. Las consultas leen de esa lista.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Cada cambio se escribe entero</strong><p><code>create</code>, <code>update</code> y <code>delete</code> preparan una lista nueva y llaman a <code>writeAll()</code>, que reescribe todo el fichero.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Tú solo escribes el formato</strong><p><code>AbstractFileRepository</code> ya trae el CRUD. Tú escribes cómo leer, cómo escribir y cómo poner el id.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el CSV funciona igual que en la ruta de ficheros; Spring solo añade <code>@Repository</code>, <code>@Profile</code> y la ruta con <code>@Value</code>.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**…/juegos/persistencia/fichero/JuegoCsvMapper.java**

```java
/** Traduce entre un registro del CSV y un Juego. Columnas: id,titulo,genero,precio,desarrolladora */
public final class JuegoCsvMapper {
    public static final String[] CABECERA = {"id", "titulo", "genero", "precio", "desarrolladora"};

    private JuegoCsvMapper() {
        // Solo métodos static: no se crean objetos de esta clase
    }

    /** Registro del CSV → Juego. Las columnas se leen por su nombre de la cabecera. */
    public static Juego desdeRegistro(CSVRecord registro) {
        return new Juego(
                Long.parseLong(registro.get("id")),
                registro.get("titulo"),
                registro.get("genero"),
                new BigDecimal(registro.get("precio")),
                registro.get("desarrolladora"));
    }

    /** Juego → valores de una fila, en el mismo orden que la cabecera. */
    public static Object[] aValores(Juego juego) {
        return new Object[] {
                juego.getId(),
                juego.getTitulo(),
                juego.getGenero(),
                juego.getPrecio().toPlainString(),
                juego.getDesarrolladora()
        };
    }
}
```

**…/juegos/persistencia/fichero/JuegoCsvRepository.java**

```java
public JuegoCsvRepository(@Value("${repository.juegos.path}") String ruta) {
    super(Path.of(ruta), Juego::getId);
    entities = readAll();
}

@Override
protected List<Juego> readAll() {
    if (Files.notExists(path)) {
        return new ArrayList<>();
    }
    try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8);
         CSVParser parser = READ_FORMAT.parse(reader)) {
        List<Juego> juegos = new ArrayList<>();
        for (CSVRecord registro : parser) {
            juegos.add(JuegoCsvMapper.desdeRegistro(registro));
        }
        return juegos;
    } catch (IOException | RuntimeException e) {
        throw new RepositoryException("Error leyendo juegos desde CSV: " + path, e);
    }
}

@Override
protected void writeAll(List<Juego> juegos) {
    try {
        createParentDirectories();
        try (BufferedWriter writer = Files.newBufferedWriter(path, StandardCharsets.UTF_8);
             CSVPrinter printer = new CSVPrinter(writer, WRITE_FORMAT)) {
            for (Juego juego : juegos) {
                printer.printRecord(JuegoCsvMapper.aValores(juego));
            }
        }
    } catch (IOException e) {
        throw new RepositoryException("Error escribiendo juegos en CSV: " + path, e);
    }
}

@Override
protected Juego assignId(Juego juego, List<Juego> actuales) {
    return juego.conId(Identificadores.siguiente(actuales));
}
```

**…/juegos/persistencia/fichero/AbstractFileRepository.java**

```java
@Override
public synchronized T create(T entity) {
    T withId = assignId(entity, entities);   // NUEVO
    List<T> updated = new ArrayList<>(entities);
    updated.add(withId);
    persist(updated);
    return withId;
}
```

Completa los TODO 3 a 6, comprueba y arranca con el perfil `csv`:

```sh
mvn test -Dtest=ComprobarCsv
mvn spring-boot:run -Dspring-boot.run.profiles=csv
```

### Línea a línea

1. `setHeader(...)` + `setSkipHeaderRecord(true)`: commons CSV usa la primera línea como cabecera y no la devuelve como dato.
2. `registro.get("titulo")`: se lee por nombre de columna, no por posición: cambiar el orden del CSV no rompe nada.
3. `@Value("${repository.juegos.path}")`: la ruta sale de `application-csv.properties`, como `repository.productos.path` en la ruta de ficheros.
4. `entities = readAll()`: al crearse el repositorio, el fichero pasa a memoria.
5. `assignId(...)`: **Nuevo:** el siguiente id es el mayor + 1. Lo calcula `Identificadores.siguiente`.
6. `synchronized`: **Nuevo:** dos peticiones a la vez no pueden escribir el fichero al mismo tiempo.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: No arranca: «Error leyendo juegos desde CSV» y, debajo, un mensaje parecido a «Mapping for titulo not found»</strong><p>La cabecera del fichero no coincide con <code>CABECERA</code> (por ejemplo, <code>title</code> en lugar de <code>titulo</code>).</p><p><strong>Solución:</strong> Corrige la primera línea de <code>data/juegos.csv</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Los juegos nuevos no aparecen en el fichero</strong><p><code>writeAll()</code> no escribe, o escribe en otra carpeta.</p><p><strong>Solución:</strong> Arranca desde la carpeta del <code>pom.xml</code>: la ruta <code>data/juegos.csv</code> es relativa a ella.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>NumberFormatException</code> al arrancar</strong><p>Hay un precio con coma decimal (<code>14,99</code>).</p><p><strong>Solución:</strong> En el CSV el decimal va con punto: <code>14.99</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con los tres juegos de `data/juegos.csv`

</details>

**2.** `./peticiones.sh 3` y abre `data/juegos.csv`

<details markdown="1">
<summary>Ver respuesta</summary>

`201`, `Location: /api/juegos/4` y una línea nueva al final del fichero

</details>

**3.** Reinicia la aplicación y lanza `./peticiones.sh 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con **cuatro** juegos: ahora sí se guardan

</details>

**4.** `./peticiones.sh 6 4` y después `./peticiones.sh 3`

<details markdown="1">
<summary>Ver respuesta</summary>

`204` y luego `201` con `Location: /api/juegos/4`: el id 4 se reutiliza (mayor + 1)

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa el TODO 3: `desdeRegistro`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new Juego(
        Long.parseLong(registro.get("id")),
        registro.get("titulo"),
        registro.get("genero"),
        new BigDecimal(registro.get("precio")),
        registro.get("desarrolladora"));
```

</details>

**B2.** Completa el TODO 4: `aValores`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return new Object[] {
        juego.getId(), juego.getTitulo(), juego.getGenero(),
        juego.getPrecio().toPlainString(), juego.getDesarrolladora()
};
```

</details>

**B3.** Completa los TODO 5 y 6 copiando la estructura de `ProductoCsvRepository` de la ruta de ficheros.

<details markdown="1">
<summary>Ver solución</summary>

Mira la solución en el «Ejemplo guiado» de este nivel: es el mismo esquema con `Juego` y `JuegoCsvMapper`.

</details>

### Estándar

**E1.** Ejecuta `mvn test -Dtest=ComprobarCsv` y copia la última línea.

<details markdown="1">
<summary>Ver solución</summary>

PRUEBAS SUPERADAS: 11 / 11

</details>

### Reto (opcional)

Crea un juego con el título `Bits, Bytes y Dragones` (con comas). Abre el CSV: ¿cómo lo ha escrito Commons CSV para no romper las columnas?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-2-2-1" data-grupo="spring-09-2-2"><span>He completado los TODO 3 a 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-2-2" data-grupo="spring-09-2-2"><span>Sé qué hace <code>readAll</code>, <code>writeAll</code> y <code>assignId</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-2-3" data-grupo="spring-09-2-2"><span>He comprobado que los juegos sobreviven al reinicio.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-2-4" data-grupo="spring-09-2-2"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-2-2-5" data-grupo="spring-09-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/02-ficheros/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/02-ficheros/03-json-con-jackson-3/' | relative_url }}">09.2.3 · JSON con Jackson 3 →</a>
</div>
