---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Crear una ventana con JavaFX y Scene Builder"
search_title: "Lección 05 · Crear una ventana con JavaFX y Scene Builder"
search_description: "Una interfaz gráfica muestra ventanas, botones y campos de texto en lugar de la consola. Con JavaFX, la ventana es un Stage, su contenido una Scene y dentro van los controles (Label, TextField, Button) colocados en contenedores como VBox. Scene Builder te deja diseñar la vista arrastrando controles y la guarda en un fichero FXML."
permalink: /java/leccion05/42-crear-una-ventana-javafx/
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

# Crear una ventana con JavaFX y Scene Builder

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear un proyecto JavaFX con Maven y mostrar una ventana con controles.
- Diseñar una vista con Scene Builder y cargarla desde un fichero FXML.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Los proyectos Maven de la lección 01 y las clases de la lección 04.

<div class="cla-note"><strong>En una frase</strong><p>Una <a href="{{ '/java/glosario/' | relative_url }}#interfaz-grafica">interfaz gráfica</a> muestra ventanas, botones y campos de texto en lugar de la consola. Con <strong>JavaFX</strong>, la ventana es un <code>Stage</code>, su contenido una <code>Scene</code> y dentro van los <strong>controles</strong> (<code>Label</code>, <code>TextField</code>, <code>Button</code>) colocados en contenedores como <code>VBox</code>. <strong>Scene Builder</strong> te deja diseñar la vista arrastrando controles y la guarda en un fichero <a href="{{ '/java/glosario/' | relative_url }}#fxml">FXML</a>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/42.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/42.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase VentanaPiloto. En el centro, tres capas encajadas: Stage, la ventana; Scene, su contenido; y VBox, con una etiqueta, un campo de texto y un botón, uno debajo de otro. A la derecha, el dibujo de la ventana Registro de piloto con el campo y el botón Registrar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase VentanaPiloto. En el centro, tres capas encajadas: Stage, la ventana; Scene, su contenido; y VBox, con una etiqueta, un campo de texto y un botón, uno debajo de otro. A la derecha, el dibujo de la ventana Registro de piloto con el campo y el botón Registrar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Una clase que hereda de <code>Application</code> crea una etiqueta, un campo de texto y un botón dentro de un <code>VBox</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>La ventana (<code>Stage</code>) muestra una escena (<code>Scene</code>) con los controles colocados uno debajo de otro.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Una ventana con el título, el campo para el nombre y el botón Registrar.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Una interfaz JavaFX es una ventana con una escena, y la escena tiene controles.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**pom.xml**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>es.iespuerto.arcade</groupId>
  <artifactId>hangar-fx</artifactId>
  <version>1.0</version>

  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <javafx.version>21.0.5</javafx.version>
  </properties>

  <dependencies>
    <dependency>
      <groupId>org.openjfx</groupId>
      <artifactId>javafx-controls</artifactId>
      <version>${javafx.version}</version>
    </dependency>
    <dependency>
      <groupId>org.openjfx</groupId>
      <artifactId>javafx-fxml</artifactId>
      <version>${javafx.version}</version>
    </dependency>
  </dependencies>

  <build>
    <plugins>
      <plugin>
        <groupId>org.openjfx</groupId>
        <artifactId>javafx-maven-plugin</artifactId>
        <version>0.0.8</version>
        <configuration>
          <mainClass>arcade.fx.VentanaPiloto</mainClass>
        </configuration>
      </plugin>
    </plugins>
  </build>
</project>
```

**src/main/java/arcade/fx/VentanaPiloto.java**

```java
package arcade.fx;

import javafx.application.Application;
import javafx.geometry.Insets;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.control.TextField;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

/**
 * Ventana de registro de pilotos de ASTRO PIXEL, creada con código.
 */
public class VentanaPiloto extends Application {

    @Override
    public void start(Stage ventana) {
        Label titulo = new Label("Registro de piloto");
        TextField campoNombre = new TextField();
        campoNombre.setPromptText("Nombre del piloto");
        Button botonRegistrar = new Button("Registrar");
        Label mensaje = new Label();

        botonRegistrar.setOnAction(evento -> mensaje.setText("Bienvenido, " + campoNombre.getText()));

        VBox raiz = new VBox(10, titulo, campoNombre, botonRegistrar, mensaje);
        raiz.setPadding(new Insets(20));

        ventana.setTitle("ASTRO PIXEL");
        ventana.setScene(new Scene(raiz, 320, 200));
        ventana.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
```

**Ejecutar**, desde la carpeta del proyecto (la primera vez Maven descarga JavaFX):

```text
mvn javafx:run
```

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código JavaFX no se ha podido ejecutar al preparar el material, porque no había conexión para descargar JavaFX. Se ha compilado con un sustituto mínimo de la API de JavaFX 21, y la lógica de los controladores se ha probado con él. Pruébalo en el aula con el proyecto Maven del nivel 7 (`mvn javafx:run`).</p></div>

**Resultado esperado**

```text
(se abre una ventana titulada ASTRO PIXEL con:
  Registro de piloto
  [ Nombre del piloto ]
  [ Registrar ]
Al escribir Rayo y pulsar Registrar aparece: Bienvenido, Rayo)
```

### Línea a línea

1. Las dependencias `javafx-controls` y `javafx-fxml` traen JavaFX al proyecto. Desde Java 11, JavaFX no viene con el JDK: se añade como librería.
2. La clase hereda de `Application` (herencia, lección 04) y escribe el método `start`, que recibe la ventana principal, el `Stage`.
3. Cada control es un objeto: `new Label(...)`, `new TextField()`, `new Button(...)`.
4. `new VBox(10, ...)` coloca los controles en vertical con 10 píxeles de separación. `HBox` los colocaría en horizontal.
5. `setOnAction(evento -> ...)` indica qué hacer al pulsar el botón. Lo verás a fondo en el nivel 8.
6. `launch(args)` arranca JavaFX, que llama a `start`.

### La misma vista con Scene Builder

1. Instala **Scene Builder** (de Gluon) e indícale a tu IDE dónde está. En IntelliJ IDEA: *Settings → Languages & Frameworks → JavaFX*.
2. Crea `hangar.fxml` en `src/main/resources/arcade/fx/` y ábrelo con Scene Builder (*Open in SceneBuilder*).
3. Arrastra un `VBox` y, dentro, una `Label`, dos `TextField`, un `HBox` con dos `Button` y otra `Label`.
4. En el panel *Code*, da a cada campo un **fx:id** (`campoNombre`, `campoVidas`, `mensaje`) y a cada botón un **On Action** (`crearNave`, `limpiar`).
5. En *Controller*, escribe la clase del controlador: `arcade.fx.HangarControlador`.

Scene Builder guarda este FXML:

```xml
<?xml version="1.0" encoding="UTF-8"?>

<?import javafx.geometry.Insets?>
<?import javafx.scene.control.Button?>
<?import javafx.scene.control.Label?>
<?import javafx.scene.control.TextField?>
<?import javafx.scene.layout.HBox?>
<?import javafx.scene.layout.VBox?>

<VBox spacing="10" xmlns="http://javafx.com/javafx/21" xmlns:fx="http://javafx.com/fxml/1"
      fx:controller="arcade.fx.HangarControlador">
  <padding>
    <Insets top="20" right="20" bottom="20" left="20"/>
  </padding>
  <Label text="Hangar: crea tu nave"/>
  <TextField fx:id="campoNombre" promptText="Nombre de la nave"/>
  <TextField fx:id="campoVidas" promptText="Vidas (1-9)"/>
  <HBox spacing="10">
    <Button text="Crear nave" onAction="#crearNave"/>
    <Button text="Limpiar" onAction="#limpiar"/>
  </HBox>
  <Label fx:id="mensaje"/>
</VBox>
```

Y esta clase lo carga y lo muestra:

```java
package arcade.fx;

import java.io.IOException;
import javafx.application.Application;
import javafx.fxml.FXMLLoader;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.stage.Stage;

/**
 * Carga la vista hangar.fxml, diseñada con Scene Builder.
 */
public class HangarApp extends Application {

    @Override
    public void start(Stage ventana) throws IOException {
        Parent raiz = FXMLLoader.load(HangarApp.class.getResource("hangar.fxml"));
        ventana.setTitle("Hangar de ASTRO PIXEL");
        ventana.setScene(new Scene(raiz, 360, 240));
        ventana.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
```

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Ejecutar JavaFX sin las librerías</strong><pre><code>javac VentanaPiloto.java   # fuera del proyecto Maven</code></pre><p>Resultado:</p><pre><code>VentanaPiloto.java:3: error: package javafx.application does not exist
import javafx.application.Application;
                         ^</code></pre><p><strong>Solución:</strong> JavaFX no viene con el JDK. Ejecuta desde el proyecto con <code>mvn javafx:run</code>, que descarga las librerías y las añade al classpath.</p></div>

**Compruébalo.** ¿Qué contenedor usarías para poner dos botones uno al lado del otro?

<details markdown="1">
<summary>Ver respuesta</summary>

**`HBox`**. `VBox` los pondría uno debajo de otro.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa para mostrar los controles en vertical con 10 píxeles de separación.

```java
___ raiz = new ___(10, titulo, campoNombre, botonRegistrar);
```

<details markdown="1">
<summary>Ver solución</summary>

```java
VBox raiz = new VBox(10, titulo, campoNombre, botonRegistrar);
```

</details>

**B2.** ¿Qué método de `Application` hay que escribir para crear la ventana?

<details markdown="1">
<summary>Ver solución</summary>

`start(Stage ventana)`.

</details>

**B3.** Añade una segunda etiqueta con el texto `Version 1.0` al final de la ventana.

<details markdown="1">
<summary>Ver solución</summary>

```java
Label version = new Label("Version 1.0");
// y añádela al VBox: new VBox(10, titulo, campoNombre, botonRegistrar, mensaje, version)
```

</details>

### Estándar

**E1.** Cambia el título de la ventana por `Hangar` y su tamaño a 400 × 250. Ejecuta y comprueba el cambio.

Resultado esperado:

```text
(ventana titulada Hangar, de 400 x 250)
```

**E2.** Diseña con Scene Builder `hangar.fxml` siguiendo los 5 pasos y ejecuta `HangarApp` (pon `<mainClass>arcade.fx.HangarApp</mainClass>` en el `pom.xml`).

Resultado esperado:

```text
(ventana Hangar de ASTRO PIXEL con dos campos y dos botones)
```

> Hasta que escribas el controlador del nivel 8, los botones de `hangar.fxml` darán error al pulsarlos.

### Reto (opcional)

Añade un `ComboBox` con las zonas Orbita, Asteroides y Marte. Investiga en la documentación de JavaFX cómo rellenarlo con `getItems().addAll(...)`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n7-1" data-grupo="l05-n7"><span>Sé crear un proyecto JavaFX con Maven.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n7-2" data-grupo="l05-n7"><span>Sé qué son <code>Stage</code>, <code>Scene</code> y un contenedor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n7-3" data-grupo="l05-n7"><span>Sé diseñar una vista con Scene Builder.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n7-4" data-grupo="l05-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/41-serializar-objetos/' | relative_url }}">← Guardar objetos: serialización</a>
  <a href="{{ '/java/leccion05/43-controladores-de-eventos/' | relative_url }}">Controladores de eventos →</a>
</div>
