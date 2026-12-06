---
layout: lesson
route: java
lesson_id: leccion06
lesson_number: "06"
title: "Leer y modificar XML y JSON"
search_title: "Lección 06 · Leer y modificar XML y JSON"
search_description: "Los formatos de intercambio guardan datos en texto para que los entiendan programas distintos. XML usa etiquetas y forma un árbol; Java lo trata con DOM sin librerías externas. JSON usa llaves y corchetes, y se trata con librerías como Jackson."
permalink: /java/leccion06/51-leer-y-modificar-xml-y-json/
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

# Leer y modificar XML y JSON

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Reconocer los formatos de intercambio CSV, XML y JSON y las clases de Java que los tratan.
- Crear, leer, modificar y guardar un documento XML con DOM, y convertir objetos en JSON con Jackson.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los ficheros de la lección 05 y los niveles 2 y 5.

<div class="cla-note"><strong>En una frase</strong><p>Los <a href="{{ '/java/glosario/' | relative_url }}#formato-de-intercambio">formatos de intercambio</a> guardan datos en texto para que los entiendan programas distintos. <strong>XML</strong> usa etiquetas y forma un árbol; Java lo trata con <a href="{{ '/java/glosario/' | relative_url }}#dom">DOM</a> sin librerías externas. <strong>JSON</strong> usa llaves y corchetes, y se trata con librerías como <strong>Jackson</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/51.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/51.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código que crea y modifica hangar.xml. En el centro, un árbol con el elemento hangar y dos ramas nave, Rayo con 3 vidas y Nova con 5; una flecha setAttribute cambia las vidas de Rayo a 2; al lado, el mismo hangar en JSON con llaves y corchetes. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código que crea y modifica hangar.xml. En el centro, un árbol con el elemento hangar y dos ramas nave, Rayo con 3 vidas y Nova con 5; una flecha setAttribute cambia las vidas de Rayo a 2; al lado, el mismo hangar en JSON con llaves y corchetes. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Se crea <code>hangar.xml</code> con DOM, se lee, se cambia un atributo y se guarda. Aparte, Jackson convierte objetos en JSON y al revés.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El XML es un árbol: un elemento <code>hangar</code> con elementos <code>nave</code>. Se recorre con <code>getElementsByTagName</code> y se cambia con <code>setAttribute</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Las dos naves leídas del XML y Rayo actualizada a 2 vidas, también en el fichero.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> XML y JSON son formatos de texto para intercambiar datos; Java los lee, los modifica y los escribe.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

{% raw %}
```java
import java.nio.file.Path;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.stream.StreamResult;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

public class MisionMarte {
    public static void main(String[] args) throws Exception {
        DocumentBuilder constructor = DocumentBuilderFactory.newInstance().newDocumentBuilder();
        Path fichero = Path.of("hangar.xml");

        Document doc = constructor.newDocument();
        Element hangar = doc.createElement("hangar");
        doc.appendChild(hangar);
        String[][] naves = {{"Rayo", "3"}, {"Nova", "5"}};
        for (String[] datos : naves) {
            Element nave = doc.createElement("nave");
            nave.setAttribute("nombre", datos[0]);
            nave.setAttribute("vidas", datos[1]);
            hangar.appendChild(nave);
        }
        guardar(doc, fichero);

        Document leido = constructor.parse(fichero.toFile());
        NodeList lista = leido.getElementsByTagName("nave");
        for (int i = 0; i < lista.getLength(); i++) {
            Element nave = (Element) lista.item(i);
            System.out.println(nave.getAttribute("nombre") + ": " + nave.getAttribute("vidas") + " vidas");
        }
        Element primera = (Element) lista.item(0);
        primera.setAttribute("vidas", "2");
        guardar(leido, fichero);
        System.out.println("Rayo actualizada a " + primera.getAttribute("vidas") + " vidas");
    }

    static void guardar(Document doc, Path fichero) throws Exception {
        quitarEspacios(doc.getDocumentElement());
        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.INDENT, "yes");
        t.transform(new DOMSource(doc), new StreamResult(fichero.toFile()));
    }

    static void quitarEspacios(Node nodo) {
        NodeList hijos = nodo.getChildNodes();
        for (int i = hijos.getLength() - 1; i >= 0; i--) {
            Node hijo = hijos.item(i);
            if (hijo.getNodeType() == Node.TEXT_NODE && hijo.getTextContent().isBlank()) {
                nodo.removeChild(hijo);
            } else {
                quitarEspacios(hijo);
            }
        }
    }
}
```
{% endraw %}

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

Después de ejecutarlo, `hangar.xml` contiene:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<hangar>
    <nave nombre="Rayo" vidas="2"/>
    <nave nombre="Nova" vidas="5"/>
</hangar>
```

**Resultado esperado**

```text
Rayo: 3 vidas
Nova: 5 vidas
Rayo actualizada a 2 vidas
```

### Línea a línea

1. `DocumentBuilderFactory.newInstance().newDocumentBuilder()` crea el objeto que construye y lee documentos XML. Todo está en el JDK.
2. `createElement("nave")` crea un elemento, `setAttribute` le añade atributos y `appendChild` lo cuelga de su padre. Así se forma el **árbol**.
3. `guardar` usa un `Transformer` para escribir el árbol en el fichero, con sangría (`INDENT`).
4. `constructor.parse(...)` lee el fichero y devuelve el árbol. `getElementsByTagName("nave")` da todos los elementos `nave`.
5. `setAttribute("vidas", "2")` modifica el árbol en memoria; hay que volver a guardarlo para que el fichero cambie.
6. `quitarEspacios` borra los saltos de línea que el XML leído trae entre elementos, para que al guardar la sangría quede limpia.

### Tres formatos para los mismos datos

| CSV | XML | JSON |
|---|---|---|
| `nombre;vidas` <br> `Rayo;3` <br> `Nova;5` | `<hangar>` <br> `<nave nombre="Rayo" vidas="3"/>` <br> `</hangar>` | `{"naves": [` <br> `{"nombre": "Rayo", "vidas": 3}` <br> `]}` |
| Tablas sencillas; se lee con `split` (lección 05) | Documentos con estructura y atributos; DOM, SAX o StAX, en el JDK | Servicios web y configuración; Jackson o Gson |

### JSON con Jackson

Jackson convierte un objeto, o un record, en JSON y al revés:

```java
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.File;
import java.io.IOException;
import java.util.List;

public class HangarJson {

    record Nave(String nombre, int vidas) { }

    record Hangar(String zona, List<Nave> naves) { }

    public static void main(String[] args) throws IOException {
        ObjectMapper mapper = new ObjectMapper();
        Hangar hangar = new Hangar("Marte", List.of(new Nave("Rayo", 3), new Nave("Nova", 5)));

        File fichero = new File("hangar.json");
        mapper.writerWithDefaultPrettyPrinter().writeValue(fichero, hangar);

        Hangar leido = mapper.readValue(fichero, Hangar.class);
        System.out.println("Zona: " + leido.zona());
        for (Nave n : leido.naves()) {
            System.out.println(n.nombre() + ": " + n.vidas() + " vidas");
        }
    }
}
```

En un proyecto Maven, añade la dependencia `com.fasterxml.jackson.core:jackson-databind` 2.17.2. El fichero `hangar.json` queda así:

```json
{
  "zona" : "Marte",
  "naves" : [ {
    "nombre" : "Rayo",
    "vidas" : 3
  }, {
    "nombre" : "Nova",
    "vidas" : 5
  } ]
}
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El ejemplo de JSON con Jackson no se ha podido ejecutar al preparar el material, porque no había conexión para descargar la librería. Se ha compilado con un sustituto mínimo de la API de Jackson. El ejemplo de XML usa solo clases del JDK y sí está ejecutado.</p></div>

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un XML mal formado</strong><pre><code>&lt;nave nombre="Rayo" vidas="3"&gt;   &lt;!-- sin cerrar --&gt;</code></pre><p>Resultado:</p><pre><code>[Fatal Error] hangar.xml:4:3: The element type "nave" must be terminated by the matching end-tag "&lt;/nave&gt;".
Exception in thread "main" org.xml.sax.SAXParseException; systemId: ...; lineNumber: 4; columnNumber: 3; ...</code></pre><p><strong>Solución:</strong> Cada etiqueta que se abre se cierra: <code>&lt;nave ...&gt;&lt;/nave&gt;</code> o <code>&lt;nave .../&gt;</code>. El mensaje indica la línea y la columna.</p></div>

**Compruébalo.** ¿Qué método devuelve todos los elementos `nave` del documento?

<details markdown="1">
<summary>Ver respuesta</summary>

**`getElementsByTagName("nave")`**, que devuelve una `NodeList`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para leer el atributo `nombre` de un elemento.

```java
String nombre = nave.___("nombre");
```

<details markdown="1">
<summary>Ver solución</summary>

```java
String nombre = nave.getAttribute("nombre");
```

</details>

**B2.** ¿Qué formato usarías para enviar datos a un servicio web?

<details markdown="1">
<summary>Ver solución</summary>

**JSON**, el más usado por los servicios web.

</details>

**B3.** Añade al hangar una tercera nave, Cometa con 4 vidas, antes de guardarlo.

<details markdown="1">
<summary>Ver solución</summary>

```java
Element cometa = doc.createElement("nave");
cometa.setAttribute("nombre", "Cometa");
cometa.setAttribute("vidas", "4");
hangar.appendChild(cometa);
```

</details>

### Estándar

**E1.** Lee `hangar.xml` y muestra el total de vidas de todas las naves.

Resultado esperado:

```text
Total de vidas: 7
```

**E2.** Quita del documento la nave Nova con `getParentNode().removeChild(...)`, guarda el fichero y muestra cuántas naves quedan.

Resultado esperado:

```text
Naves: 1
```

> Los resultados son los del fichero tal como lo deja el ejemplo: Rayo con 2 vidas y Nova con 5.

### Reto (opcional)

Escribe el mismo hangar como JSON a mano con un bloque de texto (lección 02) y compáralo con la salida de Jackson. ¿Qué diferencias de formato ves?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l06-n8-1" data-grupo="l06-n8"><span>Sé reconocer CSV, XML y JSON.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n8-2" data-grupo="l06-n8"><span>Sé crear, leer y modificar un XML con DOM.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n8-3" data-grupo="l06-n8"><span>Sé qué hace Jackson con un objeto.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l06-n8-4" data-grupo="l06-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l06-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion06/50-expresiones-regulares/' | relative_url }}">← Expresiones regulares</a>
  <a href="{{ '/java/leccion06/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
