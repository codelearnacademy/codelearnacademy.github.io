---
layout: lesson
route: java
lesson_id: leccion05
lesson_number: "05"
title: "Controladores de eventos"
search_title: "Lección 05 · Controladores de eventos"
search_description: "Un evento es algo que hace el usuario: pulsar un botón, escribir, mover el ratón. Un controlador de eventos es el método que se ejecuta cuando ocurre. En FXML, el controlador es una clase cuyos campos @FXML reciben los controles de la vista y cuyos métodos atienden sus eventos."
permalink: /java/leccion05/43-controladores-de-eventos/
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

# Controladores de eventos

<div class="cla-badges"><span class="cla-badge">Nivel 8 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Programar un controlador con campos `@FXML` y métodos para los eventos.
- Validar lo que escribe el usuario y mostrar el resultado en la ventana.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 7 y las excepciones de la lección 03.

<div class="cla-note"><strong>En una frase</strong><p>Un <a href="{{ '/java/glosario/' | relative_url }}#evento">evento</a> es algo que hace el usuario: pulsar un botón, escribir, mover el ratón. Un <a href="{{ '/java/glosario/' | relative_url }}#controlador-de-eventos">controlador de eventos</a> es el método que se ejecuta cuando ocurre. En FXML, el <strong>controlador</strong> es una clase cuyos campos <code>@FXML</code> reciben los controles de la vista y cuyos métodos atienden sus eventos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/43.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/43.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase HangarControlador. En el centro, el clic en el botón Crear nave viaja hasta el método crearNave, que lee los dos campos, pasa por las validaciones de nombre vacío, número y rango, y escribe el resultado en la etiqueta mensaje. A la derecha, cuatro intentos con su mensaje." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase HangarControlador. En el centro, el clic en el botón Crear nave viaja hasta el método crearNave, que lee los dos campos, pasa por las validaciones de nombre vacío, número y rango, y escribe el resultado en la etiqueta mensaje. A la derecha, cuatro intentos con su mensaje.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>La vista <code>hangar.fxml</code>, diseñada con Scene Builder, y su controlador, con campos <code>@FXML</code> y dos métodos para los botones.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Al pulsar Crear nave, JavaFX llama a <code>crearNave</code>, que lee los campos, valida los datos y escribe el resultado en la etiqueta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Según lo que escribas: «Nave Rayo lista con 3 vidas» o un mensaje que explica qué falta.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Un controlador de eventos es el método que se ejecuta cuando el usuario hace algo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/arcade/fx/HangarControlador.java**

```java
package arcade.fx;

import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.scene.control.Label;
import javafx.scene.control.TextField;

/**
 * Controlador de hangar.fxml: atiende los eventos de la vista.
 */
public class HangarControlador {

    private static final int MAX_VIDAS = 9;

    @FXML
    private TextField campoNombre;

    @FXML
    private TextField campoVidas;

    @FXML
    private Label mensaje;

    /**
     * Se ejecuta al pulsar el botón Crear nave.
     *
     * @param evento el clic en el botón
     */
    @FXML
    private void crearNave(ActionEvent evento) {
        String nombre = campoNombre.getText().strip();
        if (nombre.isEmpty()) {
            mensaje.setText("Escribe un nombre");
            return;
        }
        try {
            int vidas = Integer.parseInt(campoVidas.getText().strip());
            if (vidas < 1 || vidas > MAX_VIDAS) {
                mensaje.setText("Las vidas van de 1 a " + MAX_VIDAS);
            } else {
                mensaje.setText("Nave " + nombre + " lista con " + vidas + " vidas");
            }
        } catch (NumberFormatException e) {
            mensaje.setText("Las vidas deben ser un numero");
        }
    }

    /**
     * Se ejecuta al pulsar el botón Limpiar.
     */
    @FXML
    private void limpiar() {
        campoNombre.clear();
        campoVidas.clear();
        mensaje.setText("");
    }
}
```

Ejecuta `HangarApp` con `mvn javafx:run` (con `<mainClass>arcade.fx.HangarApp</mainClass>` en el `pom.xml`) y prueba distintos datos.

<div class="cla-note cla-note--warning"><strong>Pendiente de probar en el aula</strong><p>El código JavaFX no se ha podido ejecutar al preparar el material, porque no había conexión para descargar JavaFX. Se ha compilado con un sustituto mínimo de la API de JavaFX 21, y la lógica de los controladores se ha probado con él. Pruébalo en el aula con el proyecto Maven del nivel 7 (`mvn javafx:run`).</p></div>

**Resultado esperado**

```text
Nombre: Rayo   Vidas: 3     ->  Nave Rayo lista con 3 vidas
Nombre: (vacio) Vidas: 3    ->  Escribe un nombre
Nombre: Rayo   Vidas: 12    ->  Las vidas van de 1 a 9
Nombre: Rayo   Vidas: tres  ->  Las vidas deben ser un numero
```

Son los mensajes que muestra la etiqueta de la ventana para cada intento; se han comprobado llamando al controlador con esos datos.

### Línea a línea

1. `@FXML private TextField campoNombre;` recibe el control cuyo `fx:id` es `campoNombre`. Los campos son privados: `@FXML` permite a JavaFX rellenarlos igualmente.
2. `@FXML private void crearNave(ActionEvent evento)` es el controlador del evento: en el FXML, `onAction="#crearNave"`.
3. Primero se **valida**: nombre vacío, texto que no es un número y número fuera de rango. Cada caso da un mensaje claro.
4. `return` termina el método antes de tiempo si falta el nombre.
5. El controlador no muestra nada por consola: escribe en la etiqueta con `mensaje.setText(...)`.
6. `limpiar()` no recibe el evento porque no lo necesita: JavaFX acepta las dos formas.

### Dos formas de atender un evento

| Forma | Dónde | Ejemplo |
|---|---|---|
| Con código | En la clase de la ventana | `boton.setOnAction(evento -> guardar());` (nivel 7) |
| Con FXML | En el FXML y en el controlador | `onAction="#crearNave"` y `@FXML private void crearNave(ActionEvent evento)` |

`evento -> guardar()` es una **expresión lambda**: el código que se ejecutará cuando llegue el evento. Las lambdas se explican en la lección 06.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Un fx:id que no coincide con el campo</strong><pre><code>&lt;TextField fx:id="nombre"/&gt;   &lt;!-- y en el controlador: campoNombre --&gt;</code></pre><p>Resultado:</p><pre><code>java.lang.NullPointerException: Cannot invoke "javafx.scene.control.TextField.getText()" because "this.campoNombre" is null</code></pre><p><strong>Solución:</strong> JavaFX no ha encontrado ningún control con <code>fx:id="campoNombre"</code>, así que el campo se ha quedado a <code>null</code>. El <code>fx:id</code> y el nombre del campo deben ser idénticos.</p></div>

**Compruébalo.** ¿Qué atributo del FXML conecta un botón con el método `crearNave`?

<details markdown="1">
<summary>Ver respuesta</summary>

**`onAction="#crearNave"`**, con la almohadilla delante del nombre del método.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la anotación que conecta el campo con la vista.

```java
___
private Label mensaje;
```

<details markdown="1">
<summary>Ver solución</summary>

```java
@FXML
private Label mensaje;
```

</details>

**B2.** ¿Qué método cambia el texto de una etiqueta?

<details markdown="1">
<summary>Ver solución</summary>

`setText(...)`.

</details>

**B3.** Completa el botón del FXML para que llame a `limpiar`.

```xml
<Button text="Limpiar" onAction="___"/>
```

<details markdown="1">
<summary>Ver solución</summary>

```xml
<Button text="Limpiar" onAction="#limpiar"/>
```

</details>

### Estándar

**E1.** Añade a la vista un campo `campoPuntos` y haz que `crearNave` muestre también los puntos iniciales, que deben ser un número no negativo.

Resultado esperado:

```text
Nave Rayo lista con 3 vidas y 0 puntos
```

**E2.** Desactiva el botón Crear nave mientras el nombre esté vacío. Pista: investiga `textProperty().addListener` y `setDisable`.

Resultado esperado:

```text
(el botón aparece gris hasta que se escribe un nombre)
```

### Reto (opcional)

Une este nivel con el 3: al crear una nave válida, añade una línea `nombre;vidas` a `naves.txt` y muestra cuántas naves hay guardadas.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l05-n8-1" data-grupo="l05-n8"><span>Sé conectar controles con campos <code>@FXML</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n8-2" data-grupo="l05-n8"><span>Sé escribir el controlador de un evento.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n8-3" data-grupo="l05-n8"><span>Sé validar los datos y mostrar el resultado en la ventana.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l05-n8-4" data-grupo="l05-n8"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l05-n8" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion05/42-crear-una-ventana-javafx/' | relative_url }}">← Crear una ventana con JavaFX y Scene Builder</a>
  <a href="{{ '/java/leccion05/' | relative_url }}#practica-guiada">Práctica guiada →</a>
</div>
